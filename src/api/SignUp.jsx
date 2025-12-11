import React, { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie"; 

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL; 

function SignUp() {
  const [fullname, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const isPasswordValid = (password) => {
    const regex =
      /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
    return regex.test(password);
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!fullname.trim()) newErrors.fullname = "Full name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    if (!password.trim()) newErrors.password = "Password is required";
    if (!confirmPassword.trim())
      newErrors.confirmPassword = "Confirm password is required";
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (password && !isPasswordValid(password))
      newErrors.password =
        "Password must be at least 8 characters long, contain one uppercase letter, one number, and one special character";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/api/signup`, {
        fullname,
        email,
        password,
      });

      setSuccessMessage(response.data.message || "Verification code sent!");
      setIsCodeSent(true);
      setErrors({});
    } catch (err) {
      setErrors({ api: err.response?.data?.message || "Error during signup" });
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const newErrors = {};

  if (!verificationCode.trim())
  newErrors.verificationCode = "Verification code is required";


    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/api/verify`, {
        email,
        code: verificationCode,
      });

      Cookies.set("authToken", response.data.token, { expires: 7, path: "/" });

      setSuccessMessage("Account verified successfully!");
      setErrors({});
      window.location.href = "/signin";
    } catch (err) {
      setErrors({
        api: err.response?.data?.message || "Invalid or expired code",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-300 via-indigo-300 to-purple-400">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center mb-6">Sign Up</h2>

        {errors.api && <p className="text-red-500 text-center mb-3">{errors.api}</p>}
        {successMessage && (
          <p className="text-green-600 text-center mb-3">{successMessage}</p>
        )}

        {!isCodeSent ? (
          <form onSubmit={handleSignUp} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Full Name"
                maxLength={30}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                  errors.fullname ? "border-red-500" : "border-gray-300"
                }`}
                value={fullname}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.fullname && (
                <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="Email"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <div>
              <input
                type="password"
                placeholder="Confirm Password"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                  errors.confirmPassword ? "border-red-500" : "border-gray-300"
                }`}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all hover:cursor-pointer"
            >
              Sign Up
            </button>
          </form>
        ) : (
         <form onSubmit={handleVerify} className="space-y-4">
  <div>
    <input
      type="text"
      placeholder="Enter Verification Code"
      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 ${
        errors.verificationCode ? "border-red-500" : "border-gray-300"
      }`}
      value={verificationCode}
      onChange={(e) => setVerificationCode(e.target.value)}
    />
    {errors.verificationCode && (
      <p className="text-red-500 text-sm mt-1">
        {errors.verificationCode}
      </p>
    )}
  </div>

  <button
    type="submit"
    className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-all hover:cursor-pointer"
  >
    Verify Account
  </button>
</form>

        )}

        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <a href="/signin" className="text-blue-600 hover:underline">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
