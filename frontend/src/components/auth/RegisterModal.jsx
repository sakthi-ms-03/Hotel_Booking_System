import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  // ✅ CLOSE MODAL CORRECTLY
  const handleClose = () => {
    navigate("/");     // 🔑 THIS actually closes route-based modal
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      toast.success("Registration successful");
      navigate("/login"); // switch to login modal
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      {/* HEADER */}
      <div className="relative mb-4">
        <h2 className="text-xl font-semibold text-orange-500 text-center">
          Create Your Account
        </h2>

        {/* ❌ CLOSE BUTTON */}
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
              onChange={(e) =>
                setForm({ ...form, [key]: e.target.value })
              }
              className="w-full px-3 py-2 outline-none"
            />
          </div>
        ))}

        {/* REGISTER BUTTON */}
        <button className="w-full bg-orange-500 text-white py-2 rounded-xl">
          Register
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
            onClick={() => navigate("/login")}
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
