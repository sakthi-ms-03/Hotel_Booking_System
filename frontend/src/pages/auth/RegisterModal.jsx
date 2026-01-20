import { useState, useRef } from "react";
import { registerUser } from "../../services/auth.service";
import toast from "react-hot-toast";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faLock,
  faPhone,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";

const RegisterModal = ({ switchToLogin, closeModal }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const submitLock = useRef(false); // 🔒 prevent double submit

  // ✅ CLOSE MODAL (STATE ONLY)
  const handleClose = () => {
    closeModal();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔒 prevent double execution
    if (submitLock.current || loading) return;

    submitLock.current = true;
    setLoading(true);

    try {
      await registerUser(form);

      toast.success("Registration successful");

      // ✅ switch modal ONLY (NO NAVIGATION)
      switchToLogin();
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
      submitLock.current = false;
    }
  };

  return (
    <>
      {/* HEADER */}
      <div className="relative mb-4">
        <h2 className="text-xl font-semibold text-orange-500 text-center">
          Create Your Account
        </h2>

        {/* CLOSE BUTTON */}
        <button
          onClick={handleClose}
          className="absolute right-0 top-1 text-gray-400 hover:text-gray-600"
          aria-label="Close"
        >
          <FontAwesomeIcon icon={faXmark} size="sm" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* INPUTS */}
        {[
          { icon: faUser, placeholder: "Full Name", key: "name" },
          { icon: faEnvelope, placeholder: "Email", key: "email" },
          { icon: faPhone, placeholder: "Phone", key: "phone" },
          { icon: faLock, placeholder: "Password", key: "password" },
        ].map(({ icon, placeholder, key }) => (
          <div
            key={key}
            className="flex items-center border rounded-xl px-3"
          >
            <FontAwesomeIcon icon={icon} className="text-gray-400" />
            <input
              required
              type={key === "password" ? "password" : "text"}
              placeholder={placeholder}
              value={form[key]}
              onChange={(e) =>
                setForm({ ...form, [key]: e.target.value })
              }
              className="w-full px-3 py-2 outline-none"
            />
          </div>
        ))}

        {/* REGISTER BUTTON */}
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
          {loading ? "Registering..." : "Register"}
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
        >
          <FontAwesomeIcon icon={faGoogle} className="text-red-500" />
          Continue with Google
        </button>

        {/* LOGIN LINK */}
        <p className="text-sm text-center">
          Already have an account?{" "}
          <button
            type="button"
            onClick={switchToLogin}
            className="text-orange-500 font-medium hover:underline"
          >
            Login
          </button>
        </p>
      </form>
    </>
  );
};

export default RegisterModal;
