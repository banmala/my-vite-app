import { Link, useLocation } from "react-router-dom";


const Sidebar = () => {
    const location = useLocation().pathname;
    console.log("Location: ",location);
    return (
        <aside className="w-64 bg-gray-800 text-white min-h-screen p-5">
            <h2 className="text-lg font-bold mb-6">
                Dashboard Menu
            </h2>
            <div className="flex flex-col gap-4">
                <Link to="/" className={location=="/"?"text-blue-400":"hover:text-blue-400"}>Dashboard</Link>
                <Link to="/about" className={location=="/about"?"text-blue-400":"hover:text-blue-400"}>About</Link>
                <Link to="/contact" className={location=="/contact"?"text-blue-400":"hover:text-blue-400"}>Contact</Link>
                <Link to="/service" className={location=="/service"?"text-blue-400":"hover:text-blue-400"}>Service</Link>
            </div>
        </aside>
    );
};

export default Sidebar;