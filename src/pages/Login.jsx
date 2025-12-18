import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Login() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: เรียก backend ตรวจสอบ username/password
    alert("Login (demo)");
  };

  return (
    <>
      <Navbar /> {/* guest navbar: Login / Register */}
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-500 flex flex-col">
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="bg-white rounded-xl shadow-md px-8 py-10 w-full max-w-sm">
            <h1 className="text-xl font-bold text-center mb-6">Login</h1>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Username
                </label>
                <input
                  type="text"
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter username"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter password"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-md text-sm"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
