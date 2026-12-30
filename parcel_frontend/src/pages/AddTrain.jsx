import { useState } from 'react';
import { createTrain } from '../api/parcelApi';
import { Plus, Trash2, Train, CheckCircle2 } from 'lucide-react';

const EMPTY_STOP = { stationCode: '', stationName: '', distanceFromOriginKm: '' };

export default function AddTrain() {
  const [trainNumber, setTrainNumber] = useState('');
  const [trainName, setTrainName] = useState('');
  const [maxParcelWeightKg, setMaxParcelWeightKg] = useState(4000);
  const [route, setRoute] = useState([
    { stationCode: '', stationName: '', distanceFromOriginKm: 0 },
    { ...EMPTY_STOP },
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdTrain, setCreatedTrain] = useState(null);

  const handleStopChange = (index, field, value) => {
    setRoute((prev) =>
      prev.map((stop, idx) =>
        idx === index ? { ...stop, [field]: value } : stop
      )
    );
  };

  const addStop = () => {
    setRoute((prev) => [...prev, { ...EMPTY_STOP }]);
  };

  const removeStop = (index) => {
    if (route.length <= 2) return;
    setRoute((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCreatedTrain(null);

    const formattedRoute = route.map((stop) => ({
      stationCode: stop.stationCode.trim().toUpperCase(),
      stationName: stop.stationName.trim(),
      distanceFromOriginKm: Number(stop.distanceFromOriginKm),
    }));

    // Basic validation: ensure distances strictly increase along the route
    for (let i = 1; i < formattedRoute.length; i++) {
      if (
        formattedRoute[i].distanceFromOriginKm <=
        formattedRoute[i - 1].distanceFromOriginKm
      ) {
        setError(
          `Distance for ${formattedRoute[i].stationCode || `Stop ${i + 1}`} must be greater than the previous stop.`
        );
        return;
      }
    }

    setSubmitting(true);
    try {
      const { data } = await createTrain({
        trainNumber: trainNumber.trim(),
        trainName: trainName.trim(),
        maxParcelWeightKg: Number(maxParcelWeightKg),
        route: formattedRoute,
      });

      setCreatedTrain(data.train);
      setTrainNumber('');
      setTrainName('');
      setMaxParcelWeightKg(4000);
      setRoute([
        { stationCode: '', stationName: '', distanceFromOriginKm: 0 },
        { ...EMPTY_STOP },
      ]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add train');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
      <div className="flex items-center gap-2">
        <Train className="w-6 h-6 text-blue-600" />
        <h1 className="text-xl font-bold text-slate-800">Add New Parcel Train</h1>
      </div>

      {createdTrain && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-3 text-emerald-800 text-sm">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
          <span>
            Added <strong>#{createdTrain.trainNumber} — {createdTrain.trainName}</strong> ({createdTrain.route.length} stops, {createdTrain.maxParcelWeightKg} kg capacity).
          </span>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Train Number
            </label>
            <input
              type="text"
              value={trainNumber}
              onChange={(e) => setTrainNumber(e.target.value)}
              placeholder="e.g. 12149"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Train Name
            </label>
            <input
              type="text"
              value={trainName}
              onChange={(e) => setTrainName(e.target.value)}
              placeholder="e.g. Pune - Danapur Express"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Max Parcel Weight (kg)
            </label>
            <input
              type="number"
              min="100"
              value={maxParcelWeightKg}
              onChange={(e) => setMaxParcelWeightKg(e.target.value)}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-700">
              Route Stops ({route.length})
            </h2>
            <button
              type="button"
              onClick={addStop}
              className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Stop</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {route.map((stop, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center bg-slate-50 p-3 rounded-lg border border-slate-200"
              >
                <div className="md:col-span-3">
                  <input
                    type="text"
                    value={stop.stationCode}
                    onChange={(e) =>
                      handleStopChange(idx, 'stationCode', e.target.value)
                    }
                    placeholder="Code (e.g. PUNE)"
                    required
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg uppercase text-sm"
                  />
                </div>
                <div className="md:col-span-5">
                  <input
                    type="text"
                    value={stop.stationName}
                    onChange={(e) =>
                      handleStopChange(idx, 'stationName', e.target.value)
                    }
                    placeholder="Station Name (e.g. Pune Junction)"
                    required
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm"
                  />
                </div>
                <div className="md:col-span-3">
                  <input
                    type="number"
                    min="0"
                    value={stop.distanceFromOriginKm}
                    onChange={(e) =>
                      handleStopChange(idx, 'distanceFromOriginKm', e.target.value)
                    }
                    placeholder="Distance (km)"
                    required
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm"
                  />
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeStop(idx)}
                    disabled={route.length <= 2}
                    title="Remove stop"
                    className="p-1.5 text-slate-400 hover:text-red-600 disabled:opacity-30 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition cursor-pointer"
        >
          {submitting ? 'Saving Train...' : 'Save Train & Route'}
        </button>
      </form>
    </div>
  );
}