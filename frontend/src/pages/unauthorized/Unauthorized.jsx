import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="bg-white max-w-md w-full rounded-xl shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-red-600">403</h1>

        <h2 className="mt-2 text-xl font-semibold text-slate-800">
          Access Denied
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          You do not have permission to access this page.
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700"
          >
            Go Home
          </Link>

          <Link
            to="/login"
            className="px-4 py-2 rounded-lg border text-sm hover:bg-slate-50"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
