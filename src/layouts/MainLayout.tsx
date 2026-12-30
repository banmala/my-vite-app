import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">

            {/* Navbar */}
            <Navbar />

            <div className="flex flex-1">

                {/* Sidebar */}
                <Sidebar />

                {/* Main Content */}
                <main className="flex-1 bg-gray-100 p-6">
                    <Outlet />
                </main>

            </div>

            {/* Footer */}
            <Footer />

        </div>
    );
};

export default MainLayout;