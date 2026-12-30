import mongoose from 'mongoose';

const historySchema = new mongoose.Schema({
  status: { type: String, required: true },
  stationCode: { type: String, required: true, uppercase: true },
  remarks: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now }
});

const parcelSchema = new mongoose.Schema(
  {
    trackingId: { type: String, required: true, unique: true, uppercase: true },
    sender: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true }
    },
    receiver: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true }
    },
    originStation: { type: String, required: true, uppercase: true, trim: true },
    destinationStation: { type: String, required: true, uppercase: true, trim: true },
    assignedTrain: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Train',
      required: true
    },
    weightKg: { type: Number, required: true, min: 1 },
    category: {
      type: String,
      enum: ['Standard', 'Fragile', 'Perishable', 'Express'],
      default: 'Standard'
    },
    fare: { type: Number, required: true },
    currentStatus: {
      type: String,
      enum: ['Booked', 'Loaded', 'In Transit', 'Unloaded', 'Delivered'],
      default: 'Booked'
    },
    trackingHistory: [historySchema]
  },
  { timestamps: true }
);

export default mongoose.model('Parcel', parcelSchema);