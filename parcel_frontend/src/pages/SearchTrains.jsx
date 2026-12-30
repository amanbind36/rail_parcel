import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchTrains, getAllTrains } from '../api/parcelApi';
import { ArrowRight, Package, Search } from 'lucide-react';

export default function SearchTrains() {
  const navigate = useNavigate();
  const [origin, setOrigin] = useState('PUNE');
  const [destination, setDestination] = useState('JBP');
  const [weight, setWeight] = useState(25);
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchInitialTrains();
  }, []);

  const fetchInitialTrains = async () => {
    try {
      setLoading(true);
      const { data } = await getAllTrains();
      setTrains(data.trains || []);
    } catch (err) {
      setError('Could not load trains. Ensure backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await searchTrains(origin, destination, weight);
      setTrains(data.trains || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error searching trains');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTrain = (train) => {
    navigate('/book', {
      state: {
        train,
        origin: origin.toUpperCase(),
        destination: destination.toUpperCase(),
        weightKg: Number(weight),
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h1 className="text-xl font-bold text-slate-800 mb-4">
          Search Parcel Trains
        </h1>
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Origin Code
            </label>
            <input
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="e.g. PUNE"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Destination Code
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. JBP"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Parcel Weight (kg)
            </label>
            <input
              type="number"
              min="1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Find Trains</span>
            </button>
          </div>
        </form>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-slate-500 text-sm">Loading trains...</p>
      ) : trains.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-500">
          No trains found matching this route and weight capacity.
        </div>
      ) : (
        <div className="space-y-4">
          {trains.map((train) => (
            <div
              key={train._id}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 font-mono text-xs font-bold rounded">
                    #{train.trainNumber}
                  </span>
                  <h2 className="font-bold text-slate-800">{train.trainName}</h2>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                  {train.route.map((stop, idx) => (
                    <span key={stop.stationCode} className="flex items-center gap-1.5">
                      <span className="font-medium bg-slate-100 px-2 py-0.5 rounded">
                        {stop.stationCode} ({stop.distanceFromOriginKm} km)
                      </span>
                      {idx < train.route.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-slate-400" />
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-xs text-slate-500 flex items-center gap-1 justify-end">
                    <Package className="w-3.5 h-3.5" />
                    <span>Available Space</span>
                  </div>
                  <p className="font-bold text-emerald-600">
                    {train.availableWeightKg} / {train.maxParcelWeightKg} kg
                  </p>
                </div>

                <button
                  onClick={() => handleSelectTrain(train)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
                >
                  Book Here
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}