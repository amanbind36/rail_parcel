import { NavLink } from 'react-router-dom';
import { Train, PackagePlus, Search, ClipboardCheck, PlusCircle } from 'lucide-react';

export default function Navbar() {
    const linkClass = ({ isActive }) =>
        `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${isActive
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-slate-600 hover:bg-slate-100'
        }`;

    return (
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
            <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-lg text-slate-800">
                    <Train className="w-6 h-6 text-blue-600" />
                    <span>RailParcel</span>
                </div>

                <nav className="flex items-center gap-2">
                    <NavLink to="/" className={linkClass}>
                        <Search className="w-4 h-4" />
                        <span>Search Trains</span>
                    </NavLink>
                    <NavLink to="/book" className={linkClass}>
                        <PackagePlus className="w-4 h-4" />
                        <span>Book Parcel</span>
                    </NavLink>
                    <NavLink to="/track" className={linkClass}>
                        <Train className="w-4 h-4" />
                        <span>Track</span>
                    </NavLink>
                    <NavLink to="/update-status" className={linkClass}>
                        <ClipboardCheck className="w-4 h-4" />
                        <span>Clerk Update</span>
                    </NavLink>
                    <NavLink to="/admin/add-train" className={linkClass}>
                        <PlusCircle className="w-4 h-4" />
                        <span>Add Train</span>
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}