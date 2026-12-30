import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SearchTrains from './pages/SearchTrains';
import BookParcel from './pages/BookParcel';
import TrackParcel from './pages/TrackParcel';
import UpdateStatus from './pages/UpdateStatus';
import AddTrain from './pages/AddTrain';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<SearchTrains />} />
            <Route path="/book" element={<BookParcel />} />
            <Route path="/track" element={<TrackParcel />} />
            <Route path="/update-status" element={<UpdateStatus />} />
            <Route path="/admin/add-train" element={<AddTrain />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}