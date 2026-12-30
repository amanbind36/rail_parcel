import { useState, useEffect } from 'react';
import { updateParcelStatus, getAllParcels } from '../api/parcelApi';

export default function UpdateStatus() {
  const [trackingId, setTrackingId] = useState('');
  const [status, setStatus] = useState('Loaded');
  const [stationCode, setStationCode] = useState('');
  const [remarks, setRemarks] = useState('');
  const [parcels, setParcels] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadParcels();
  }, []);

  const loadParcels = async () => {
    try {
      const { data } = await getAllParcels();
      setParcels(data.parcels || []);
    } catch {
      // ignore initial load failure
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const { data } = await updateParcelStatus(trackingId, {
        status,
        stationCode: stationCode.toUpperCase(),
        remarks,
      });
      setMessage(
        `Updated ${data.parcel.trackingId} to "${data.parcel.currentStatus}" at ${stationCode.toUpperCase()}`
      );
      setRemarks('');
      loadParcels();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit">
        <h1 className="text-xl font-bold text-slate-800 mb-4">
          Station Clerk Status Scan
        </h1>

        {message && (
          <div className="mb-4 p-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-sm">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Tracking ID
            </label>
            <input
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="e.g. RLY-8F3A9C"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono uppercase"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                New Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
              >
                <option value="Loaded">Loaded</option>
                <option value="In Transit">In Transit</option>
                <option value="Unloaded">Unloaded (Frees Capacity)</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Current Station Code
              </label>
              <input
                value={stationCode}
                onChange={(e) => setStationCode(e.target.value)}
                placeholder="e.g. PUNE"
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg uppercase"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Remarks (Optional)
            </label>
            <input
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g. Loaded into SLR parcel van"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 rounded-lg transition cursor-pointer"
          >
            Update Parcel Status
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 mb-3">
          Recent Consignments ({parcels.length})
        </h2>
        <div className="space-y-2.5 max-h-[420px] overflow-y-auto">
          {parcels.map((p) => (
            <div
              key={p._id}
              onClick={() => {
                setTrackingId(p.trackingId);
                setStationCode(p.originStation);
              }}
              className="p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center justify-between"
            >
              <div>
                <span className="font-mono font-bold text-sm text-blue-600">
                  {p.trackingId}
                </span>
                <p className="text-xs text-slate-500">
                  {p.originStation} → {p.destinationStation} • {p.weightKg} kg
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                {p.currentStatus}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}