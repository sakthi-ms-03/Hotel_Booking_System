import { useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/auth.service";
import { AuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLock,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";

const LoginModal = ({ switchToRegister, closeModal }) => {
  console.log("LoginModal mounted");

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submitLock = useRef(false); // 🔒 prevents double submit

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleClose = () => closeModal();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ BLOCK DOUBLE EXECUTION (React 18 StrictMode)
    if (submitLock.current || loading) return;

    submitLock.current = true;
    setLoading(true);

    try {
      const res = await loginUser(form);

      const { user, token } = res.data;

      // ✅ CORRECT AUTH STORAGE
      login({
        user,
        token,
      });

      toast.success("Login successful");

      // ✅ ROLE-BASED REDIRECT
      if (user.role === "admin") {
        navigate("/admin", { replace: true });
      } else if (user.role === "host") {
        navigate("/host", { replace: true });
      } else {
        navigate("/", { replace: true });
      }

      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
      submitLock.current = false; // 🔓 allow next attempt
    }
  };

  return (
    <>
      {/* HEADER */}
      <div className="relative mb-4">
        <h2 className="text-xl font-semibold text-orange-500 text-center">
          Login to Your Account
        </h2>

        {/* CLOSE BUTTON */}
        <button
          onClick={handleClose}
          className="absolute right-0 top-1 text-gray-400 hover:text-gray-600"
        >
          <FontAwesomeIcon icon={faXmark} size="sm" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* EMAIL */}
        <div className="flex items-center border rounded-xl px-3">
          <FontAwesomeIcon icon={faEnvelope} className="text-gray-400" />
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full px-3 py-2 outline-none"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        {/* PASSWORD */}
        <div className="flex items-center border rounded-xl px-3">
          <FontAwesomeIcon icon={faLock} className="text-gray-400" />
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full px-3 py-2 outline-none"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        </div>

        {/* FORGOT PASSWORD */}
        <div className="text-right">
          <button
            type="button"
            onClick={() => toast("Forgot password coming soon 🔐")}
            className="text-sm text-orange-500 hover:underline"
          >
            Forgot password?
          </button>
        </div>

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-xl text-white transition
            ${
              loading
                ? "bg-orange-300 cursor-not-allowed"
                : "bg-orange-500 hover:bg-orange-600"
            }
          `}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* DIVIDER */}
        <div className="flex items-center gap-2">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-xs text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* GOOGLE */}
        <button
          type="button"
          className="w-full border py-2 rounded-xl flex justify-center gap-2 hover:bg-gray-50"
          onClick={() => toast("Google login coming soon")}
        >
          <FontAwesomeIcon icon={faGoogle} className="text-red-500" />
          Continue with Google
        </button>

        {/* SWITCH */}
        <p className="text-sm text-center">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={switchToRegister}
            className="text-orange-500 font-medium hover:underline"
          >
            Register
          </button>
        </p>
      </form>
    </>
  );
};

export default LoginModal;
