import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const UserRegister = () => {
  const [input, setInput] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleOnChange = (e) => {
    setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLoginUser = async (e) => {
    e.preventDefault();
    const { data } = await axios.post(
      "http://localhost:3000/api/v1/auth/register",
      input,
      {
        withCredentials: true,
      }
    );
    if(data?.user){
    navigate("/");
    setInput({
      fullName: "",
      email: "",
      password: "",
    });
  }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-purple-700 mb-6">
          Create Account
        </h2>
        <form className="space-y-5" onSubmit={handleLoginUser}>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Full Name
            </label>
            <input
              name="fullName"
              value={input.fullName}
              onChange={handleOnChange}
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              placeholder="Enter your full name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={input.email}
              onChange={handleOnChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={input.password}
              onChange={handleOnChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              placeholder="Create a password"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r cursor-pointer from-purple-500 to-pink-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition"
          >
            Register
          </button>
        </form>
        <p className="mt-6 text-center text-gray-500 text-sm">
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

export default UserRegister;
