import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar } from "lucide-react"; // for calendar icon
import myImg from "./7b63f1a45bc23337ff246ae8162bec8fa9d7190d.jpg";

const SignUp = () => {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, dob, email });
    navigate("/dashboard");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 px-4">
      <div className="flex w-full max-w-4xl bg-white shadow-lg rounded-lg overflow-hidden">
        
        {/* Left: Signup Form */}
        <div className="flex-1 p-8">
          <form onSubmit={handleSubmit} className="w-full">
            <h2 className="text-2xl font-bold mb-2 text-center">Sign up</h2>
            <p className="text-gray-500 mb-6 text-center">
              Sign up to enjoy the feature of HD
            </p>

            {/* Name Field */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Date of Birth */}
            <div className="mb-4 relative">
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Calendar className="absolute right-3 top-2.5 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>

            {/* Email */}
            <div className="mb-6">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Get OTP
            </button>

            <p className="mt-4 text-sm text-center text-gray-600">
              Already have an account??{" "}
              <a href="/signin" className="text-blue-600 font-medium">
                Sign in
              </a>
            </p>
          </form>
        </div>

        {/* Right: Image (hidden on mobile) */}
        <div className="hidden md:block flex-1">
          <img
            src={myImg}
            alt="Signup banner"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default SignUp;
