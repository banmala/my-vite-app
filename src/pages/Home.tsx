const Home = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800">
                Dashboard
            </h1>
            <p className="text-gray-600 mt-2">
                Welcome to your dashboard!
            </p>
            <div className="grid grid-cols-3 gap-5 mt-8">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-lg font-semibold">
                        Total Students
                    </h2>
                    <p className="text-3xl font-bold text-blue-600 mt-3">
                        120
                    </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-lg font-semibold">
                        Total Teachers
                    </h2>
                    <p className="text-3xl font-bold text-green-600 mt-3">
                        15
                    </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-lg font-semibold">
                        Total Courses
                    </h2>
                    <p className="text-3xl font-bold text-purple-600 mt-3">
                        8
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Home;