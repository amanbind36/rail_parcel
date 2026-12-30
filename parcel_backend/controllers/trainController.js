import Train from '../models/Train.js';

// Helper to parse page & limit safely
const getPagination = (query, defaultLimit = 5) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || defaultLimit, 1), 50);
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

// @desc    Add a new train with route stops
// @route   POST /api/trains
export const createTrain = async (req, res) => {
  try {
    const { trainNumber, trainName, route, maxParcelWeightKg } = req.body;

    const existingTrain = await Train.findOne({ trainNumber });
    if (existingTrain) {
      return res.status(400).json({ message: 'Train with this number already exists' });
    }

    const capacity = maxParcelWeightKg || 4000;
    const train = await Train.create({
      trainNumber,
      trainName,
      route,
      maxParcelWeightKg: capacity,
      availableWeightKg: capacity,
    });

    res.status(201).json({ success: true, train });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Import a train route from IndianRailAPI once & save to MongoDB
// @route   POST /api/trains/import/:trainNumber
export const importTrainFromApi = async (req, res) => {
  try {
    const { trainNumber } = req.params;
    const apiKey = process.env.INDIAN_RAIL_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ message: 'INDIAN_RAIL_API_KEY is missing in .env' });
    }

    // Check MongoDB cache first to save API quota
    const existing = await Train.findOne({ trainNumber });
    if (existing) {
      return res.json({ success: true, source: 'mongodb-cache', train: existing });
    }

    const url = `https://indianrailapi.com/api/v2/TrainSchedule/apikey/${apiKey}/TrainNumber/${trainNumber}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok || !Array.isArray(data.Route) || data.Route.length < 2) {
      return res.status(404).json({ message: 'Train schedule not found from IndianRailAPI' });
    }

    const route = data.Route.map((stop) => ({
      stationCode: String(stop.StationCode || '').trim().toUpperCase(),
      stationName: String(stop.StationName || '').trim(),
      distanceFromOriginKm: Number(stop.Distance) || 0,
    }));

    const train = await Train.create({
      trainNumber,
      trainName: data.TrainName || `Train ${trainNumber}`,
      route,
      maxParcelWeightKg: Number(req.body?.maxParcelWeightKg) || 4000,
      availableWeightKg: Number(req.body?.maxParcelWeightKg) || 4000,
    });

    res.status(201).json({ success: true, source: 'indianrailapi', train });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all trains (Paginated)
// @route   GET /api/trains?page=1&limit=5
export const getAllTrains = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query, 5);

    const [trains, totalItems] = await Promise.all([
      Train.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Train.countDocuments(),
    ]);

    res.json({
      success: true,
      count: trains.length,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages: Math.ceil(totalItems / limit) || 1,
        hasNextPage: page * limit < totalItems,
        hasPrevPage: page > 1,
      },
      trains,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search trains between origin & destination (Paginated)
// @route   GET /api/trains/search?origin=PUNE&destination=JBP&weight=25&page=1&limit=5
export const searchTrains = async (req, res) => {
  try {
    const { origin, destination, weight } = req.query;
    const { page, limit, skip } = getPagination(req.query, 5);

    if (!origin || !destination) {
      return res.status(400).json({ message: 'Origin and destination station codes are required' });
    }

    const originCode = origin.toUpperCase();
    const destCode = destination.toUpperCase();
    const requiredWeight = Number(weight) || 1;

    const candidateTrains = await Train.find({
      'route.stationCode': { $all: [originCode, destCode] },
      availableWeightKg: { $gte: requiredWeight },
    }).sort({ createdAt: -1 });

    // Ensure origin comes before destination along the route
    const allMatching = candidateTrains.filter((train) => {
      const originStop = train.route.find((s) => s.stationCode === originCode);
      const destStop = train.route.find((s) => s.stationCode === destCode);
      return originStop && destStop && destStop.distanceFromOriginKm > originStop.distanceFromOriginKm;
    });

    const totalItems = allMatching.length;
    const paginatedTrains = allMatching.slice(skip, skip + limit);

    res.json({
      success: true,
      count: paginatedTrains.length,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages: Math.ceil(totalItems / limit) || 1,
        hasNextPage: page * limit < totalItems,
        hasPrevPage: page > 1,
      },
      trains: paginatedTrains,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};