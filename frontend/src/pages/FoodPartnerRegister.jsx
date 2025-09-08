import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const FoodPartnerRegister = () => {
  const [input, setInput] = useState({
    name: "",
    contactName: "",
    phone: "",
    address: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleOnChange = (e) => {
    setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    // Use a random API endpoint for demonstration
    const { data } = await axios.post(
      "http://localhost:3000/api/v1/auth/foodpartner/register",
      input,
      {
        withCredentials: true,
      }
    );
    // Simulate successful registration
    if (data) {
      setInput({
        name: "",
        contactName: "",
        phone: "",
        address: "",
        email: "",
        password: "",
      });
      navigate("/create-food-item");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200">
      <div className="bg-white shadow-xl rounded-xl p-6 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center text-purple-700 mb-4">
          Food Partner Signup
        </h2>
        <form className="space-y-3" onSubmit={handleRegister}>
          <input
            type="text"
            name="name"
            value={input.name}
            onChange={handleOnChange}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
            placeholder="Business Name"
          />
          <input
            type="text"
            name="contactName"
            value={input.contactName}
            onChange={handleOnChange}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
            placeholder="Contact Name"
          />
          <input
            type="tel"
            name="phone"
            value={input.phone}
            onChange={handleOnChange}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
            placeholder="Phone"
          />
          <input
            type="text"
            name="address"
            value={input.address}
            onChange={handleOnChange}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
            placeholder="Address"
          />
          <input
            type="email"
            name="email"
            value={input.email}
            onChange={handleOnChange}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
            placeholder="Email"
          />
          <input
            type="password"
            name="password"
            value={input.password}
            onChange={handleOnChange}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
            placeholder="Password"
          />
          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r cursor-pointer from-purple-500 to-pink-500 text-white font-bold rounded shadow hover:scale-105 transition text-sm"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-gray-500 text-xs">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-purple-600 font-semibold hover:underline"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;
