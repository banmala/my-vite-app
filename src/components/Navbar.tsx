import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">
                MyWebsite
            </h1>
            <div className="flex gap-6">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/service">Service</Link>
            </div>
        </nav>
    );
};
export default Navbar;