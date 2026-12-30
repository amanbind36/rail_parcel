import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackParcel } from '../api/parcelApi';
import { Search, MapPin, Clock } from 'lucide-react';

export default function TrackParcel() {
  const { state } = useLocation();
  const [trackingId, setTrackingId] = useState(state?.trackingId || '');
  const [parcel, setParcel] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (state?.trackingId) {
      fetchParcel(state.trackingId);
    }
  }, [state]);

  const fetchParcel = async (id) => {
    if (!id.trim()) return;
    setError('');
    setLoading(true);
    try {
      const { data } = await trackParcel(id);
      setParcel(data.parcel);
    } catch (err) {
      setParcel(null);
      setError(err.response?.data?.message || 'Parcel not found');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchParcel(trackingId);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h1 className="text-xl font-bold text-slate-800 mb-4">Track Consignment</h1>
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder="Enter Tracking ID (e.g. RLY-8F3A9C)"
            required
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg font-mono uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium flex items-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Track</span>
          </button>
        </form>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
          {error}
        </div>
      )}

      {loading && <p className="text-slate-500 text-sm">Fetching tracking details...</p>}

      {parcel && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-start justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs text-slate-400 block">Consignment ID</span>
              <h2 className="text-xl font-mono font-bold text-slate-800">
                {parcel.trackingId}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Train: #{parcel.assignedTrain?.trainNumber} — {parcel.assignedTrain?.trainName}
              </p>
            </div>
            <span className="px-3 py-1 bg-blue-50 text-blue-700 font-semibold text-sm rounded-full">
              {parcel.currentStatus}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-xs text-slate-400 block">Origin</span>
              <span className="font-bold">{parcel.originStation}</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Destination</span>
              <span className="font-bold">{parcel.destinationStation}</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Weight</span>
              <span className="font-bold">{parcel.weightKg} kg</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Paid Fare</span>
              <span className="font-bold text-emerald-600">₹{parcel.fare}</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-700 mb-3">Transit Timeline</h3>
            <div className="space-y-4 border-l-2 border-blue-200 ml-2 pl-4">
              {parcel.trackingHistory.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="w-3 h-3 bg-blue-600 rounded-full absolute -left-[23px] top-1.5 ring-4 ring-white" />
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800 text-sm">
                      {item.status}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(item.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    Station: <strong className="uppercase">{item.stationCode}</strong>
                    {item.remarks && ` — ${item.remarks}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}