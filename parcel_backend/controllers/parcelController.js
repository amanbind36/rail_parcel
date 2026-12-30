import crypto from 'crypto';
import Parcel from '../models/Parcel.js';
import Train from '../models/Train.js';

const generateTrackingId = () => {
  return `RLY-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
};

// @desc    Book a new parcel
// @route   POST /api/parcels/book
export const bookParcel = async (req, res) => {
  try {
    const {
      sender,
      receiver,
      originStation,
      destinationStation,
      trainId,
      weightKg,
      category = 'Standard'
    } = req.body;

    const train = await Train.findById(trainId);
    if (!train) {
      return res.status(404).json({ message: 'Assigned train not found' });
    }

    const originCode = originStation.toUpperCase();
    const destCode = destinationStation.toUpperCase();

    const originStop = train.route.find((s) => s.stationCode === originCode);
    const destStop = train.route.find((s) => s.stationCode === destCode);

    if (!originStop || !destStop || destStop.distanceFromOriginKm <= originStop.distanceFromOriginKm) {
      return res.status(400).json({ message: 'Invalid origin/destination pair for this train route' });
    }

    if (train.availableWeightKg < weightKg) {
      return res.status(400).json({
        message: `Insufficient train capacity. Available: ${train.availableWeightKg} kg`
      });
    }

    // Fare calculation: Base Rs. 50 + Rs. 15 per kg per 100 km * category multiplier
    const distanceKm = destStop.distanceFromOriginKm - originStop.distanceFromOriginKm;
    const multipliers = {
      Standard: 1.0,
      Fragile: 1.25,
      Perishable: 1.3,
      Express: 1.5
    };
    const multiplier = multipliers[category] || 1.0;
    const fare = Math.round((50 + weightKg * (distanceKm / 100) * 15) * multiplier);

    const parcel = await Parcel.create({
      trackingId: generateTrackingId(),
      sender,
      receiver,
      originStation: originCode,
      destinationStation: destCode,
      assignedTrain: train._id,
      weightKg,
      category,
      fare,
      currentStatus: 'Booked',
      trackingHistory: [
        {
          status: 'Booked',
          stationCode: originCode,
          remarks: `Parcel booked at ${originStop.stationName} (${originCode})`
        }
      ]
    });

    // Deduct parcel weight from train capacity
    train.availableWeightKg -= weightKg;
    await train.save();

    res.status(201).json({ success: true, parcel });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all parcels
// @route   GET /api/parcels
export const getAllParcels = async (req, res) => {
  try {
    const parcels = await Parcel.find()
      .populate('assignedTrain', 'trainNumber trainName')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: parcels.length, parcels });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Track a parcel by trackingId
// @route   GET /api/parcels/track/:trackingId
export const trackParcel = async (req, res) => {
  try {
    const parcel = await Parcel.findOne({
      trackingId: req.params.trackingId.toUpperCase()
    }).populate('assignedTrain', 'trainNumber trainName route');

    if (!parcel) {
      return res.status(404).json({ message: 'Parcel not found with this Tracking ID' });
    }

    res.json({ success: true, parcel });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update parcel transit status (Loaded, In Transit, Unloaded, Delivered)
// @route   PATCH /api/parcels/:trackingId/status
export const updateParcelStatus = async (req, res) => {
  try {
    const { status, stationCode, remarks } = req.body;
    const parcel = await Parcel.findOne({
      trackingId: req.params.trackingId.toUpperCase()
    });

    if (!parcel) {
      return res.status(404).json({ message: 'Parcel not found' });
    }

    const previousStatus = parcel.currentStatus;
    parcel.currentStatus = status;
    parcel.trackingHistory.push({
      status,
      stationCode: stationCode.toUpperCase(),
      remarks: remarks || `Status updated to ${status}`
    });

    // Restore train capacity once parcel is unloaded (only once)
    if (status === 'Unloaded' && previousStatus !== 'Unloaded' && previousStatus !== 'Delivered') {
      await Train.findByIdAndUpdate(parcel.assignedTrain, {
        $inc: { availableWeightKg: parcel.weightKg }
      });
    }

    await parcel.save();
    res.json({ success: true, parcel });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};