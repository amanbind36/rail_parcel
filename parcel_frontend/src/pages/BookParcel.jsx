import { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { bookParcel, getAllTrains } from '../api/parcelApi';
import { CheckCircle2, Copy, Calculator } from 'lucide-react';

const CATEGORY_MULTIPLIERS = {
  Standard: 1.0,
  Fragile: 1.25,
  Perishable: 1.3,
  Express: 1.5,
};

export default function BookParcel() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [trains, setTrains] = useState([]);
  const [form, setForm] = useState({
    trainId: state?.train?._id || '',
    originStation: state?.origin || '',
    destinationStation: state?.destination || '',
    weightKg: state?.weightKg || 10,
    category: 'Standard',
    senderName: '',
    senderPhone: '',
    receiverName: '',
    receiverPhone: '',
  });

  const [bookedParcel, setBookedParcel] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getAllTrains().then(({ data }) => {
      const list = data.trains || [];
      setTrains(list);
      if (!form.trainId && list.length > 0) {
        setForm((prev) => ({ ...prev, trainId: list[0]._id }));
      }
    });
  }, []);

  const selectedTrain = useMemo(
    () => trains.find((t) => t._id === form.trainId) || null,
    [trains, form.trainId]
  );

  // Live fare estimate matching backend parcelController.js formula
  const fareEstimate = useMemo(() => {
    if (!selectedTrain) return null;
    const originCode = form.originStation.trim().toUpperCase();
    const destCode = form.destinationStation.trim().toUpperCase();
    const weight = Number(form.weightKg);

    if (!originCode || !destCode || !weight || weight <= 0) return null;

    const originStop = selectedTrain.route.find(
      (s) => s.stationCode === originCode
    );
    const destStop = selectedTrain.route.find(
      (s) => s.stationCode === destCode
    );

    if (
      !originStop ||
      !destStop ||
      destStop.distanceFromOriginKm <= originStop.distanceFromOriginKm
    ) {
      return { invalidRoute: true };
    }

    const distanceKm =
      destStop.distanceFromOriginKm - originStop.distanceFromOriginKm;
    const multiplier = CATEGORY_MULTIPLIERS[form.category] || 1.0;
    const total = Math.round((50 + weight * (distanceKm / 100) * 15) * multiplier);

    return {
      invalidRoute: false,
      distanceKm,
      multiplier,
      total,
    };
  }, [selectedTrain, form.originStation, form.destinationStation, form.weightKg, form.category]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payload = {
        trainId: form.trainId,
        originStation: form.originStation.toUpperCase(),
        destinationStation: form.destinationStation.toUpperCase(),
        weightKg: Number(form.weightKg),
        category: form.category,
        sender: { name: form.senderName, phone: form.senderPhone },
        receiver: { name: form.receiverName, phone: form.receiverPhone },
      };

      const { data } = await bookParcel(payload);
      setBookedParcel(data.parcel);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (bookedParcel) {
    return (
      <div className="max-w-lg mx-auto bg-white p-6 rounded-xl border border-emerald-200 shadow-sm space-y-4">
        <div className="flex items-center gap-3 text-emerald-600">
          <CheckCircle2 className="w-8 h-8" />
          <div>
            <h2 className="text-lg font-bold text-slate-800">Parcel Booked!</h2>
            <p className="text-xs text-slate-500">Save your Railway Tracking ID</p>
          </div>
        </div>

        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 block">Tracking ID</span>
            <span className="font-mono text-xl font-bold text-blue-600">
              {bookedParcel.trackingId}
            </span>
          </div>
          <button
            onClick={() => navigator.clipboard.writeText(bookedParcel.trackingId)}
            className="p-2 text-slate-600 hover:bg-slate-200 rounded-lg cursor-pointer"
            title="Copy Tracking ID"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm border-t border-slate-100 pt-4">
          <div>
            <span className="text-slate-400 block text-xs">Route</span>
            <span className="font-semibold">
              {bookedParcel.originStation} → {bookedParcel.destinationStation}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-xs">Total Fare</span>
            <span className="font-semibold text-emerald-600">₹{bookedParcel.fare}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-xs">Weight & Type</span>
            <span className="font-semibold">
              {bookedParcel.weightKg} kg ({bookedParcel.category})
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-xs">Status</span>
            <span className="font-semibold">{bookedParcel.currentStatus}</span>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={() => navigate('/track', { state: { trackingId: bookedParcel.trackingId } })}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium cursor-pointer"
          >
            Track This Parcel
          </button>
          <button
            onClick={() => setBookedParcel(null)}
            className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded-lg text-sm font-medium cursor-pointer"
          >
            Book Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <h1 className="text-xl font-bold text-slate-800 mb-4">Book a Railway Parcel</h1>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
            Select Train
          </label>
          <select
            name="trainId"
            value={form.trainId}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
          >
            {trains.map((t) => (
              <option key={t._id} value={t._id}>
                #{t.trainNumber} - {t.trainName} (Avail: {t.availableWeightKg} kg)
              </option>
            ))}
          </select>
          {selectedTrain && (
            <p className="text-xs text-slate-500 mt-1">
              Stops: {selectedTrain.route.map((s) => s.stationCode).join(' → ')}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Origin Station Code
            </label>
            <input
              name="originStation"
              value={form.originStation}
              onChange={handleChange}
              placeholder="e.g. PUNE"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg uppercase"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Destination Station Code
            </label>
            <input
              name="destinationStation"
              value={form.destinationStation}
              onChange={handleChange}
              placeholder="e.g. JBP"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg uppercase"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Weight (kg)
            </label>
            <input
              type="number"
              min="1"
              name="weightKg"
              value={form.weightKg}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Parcel Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
            >
              <option value="Standard">Standard (1.0x)</option>
              <option value="Fragile">Fragile (1.25x)</option>
              <option value="Perishable">Perishable (1.3x)</option>
              <option value="Express">Express (1.5x)</option>
            </select>
          </div>
        </div>

        {/* Live Fare Preview Box */}
        <div className="p-4 rounded-lg border border-blue-100 bg-blue-50/70">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-blue-800">
              <Calculator className="w-4 h-4" />
              <span className="text-sm font-semibold">Estimated Fare</span>
            </div>
            {fareEstimate && !fareEstimate.invalidRoute ? (
              <span className="text-xl font-bold text-blue-700">
                ₹{fareEstimate.total}
              </span>
            ) : (
              <span className="text-xs text-slate-500">
                {fareEstimate?.invalidRoute
                  ? 'Invalid station order for this train'
                  : 'Enter origin, destination & weight'}
              </span>
            )}
          </div>
          {fareEstimate && !fareEstimate.invalidRoute && (
            <p className="text-xs text-blue-700/80 mt-1">
              Distance: <strong>{fareEstimate.distanceKm} km</strong> • Weight:{' '}
              <strong>{form.weightKg} kg</strong> • Multiplier:{' '}
              <strong>{fareEstimate.multiplier}x</strong> (Base ₹50 + ₹15/kg per 100 km)
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-700">Sender Details</h3>
            <input
              name="senderName"
              value={form.senderName}
              onChange={handleChange}
              placeholder="Sender Full Name"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
            <input
              name="senderPhone"
              value={form.senderPhone}
              onChange={handleChange}
              placeholder="Sender Phone"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-700">Receiver Details</h3>
            <input
              name="receiverName"
              value={form.receiverName}
              onChange={handleChange}
              placeholder="Receiver Full Name"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
            <input
              name="receiverPhone"
              value={form.receiverPhone}
              onChange={handleChange}
              placeholder="Receiver Phone"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || fareEstimate?.invalidRoute}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-medium py-2.5 rounded-lg transition cursor-pointer"
        >
          {submitting ? 'Booking Parcel...' : 'Confirm & Generate Tracking ID'}
        </button>
      </form>
    </div>
  );
}