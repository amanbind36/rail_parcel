import mongoose from 'mongoose';

const stopSchema = new mongoose.Schema({
  stationCode: { type: String, required: true, uppercase: true, trim: true },
  stationName: { type: String, required: true, trim: true },
  distanceFromOriginKm: { type: Number, required: true, min: 0 }
});

const trainSchema = new mongoose.Schema(
  {
    trainNumber: { type: String, required: true, unique: true, trim: true },
    trainName: { type: String, required: true, trim: true },
    route: {
      type: [stopSchema],
      validate: [(arr) => arr.length >= 2, 'A train route must have at least 2 stations']
    },
    maxParcelWeightKg: { type: Number, required: true, default: 4000 },
    availableWeightKg: { type: Number, required: true, default: 4000 },
    status: {
      type: String,
      enum: ['Scheduled', 'Running', 'Completed'],
      default: 'Scheduled'
    }
  },
  { timestamps: true }
);

export default mongoose.model('Train', trainSchema);