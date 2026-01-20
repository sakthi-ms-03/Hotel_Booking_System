import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="bg-white max-w-md w-full rounded-xl shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-indigo-600">404</h1>

        <h2 className="mt-2 text-xl font-semibold text-slate-800">
          Page Not Found
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          The page you are looking for does not exist or has been moved.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
