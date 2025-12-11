import React, { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const isPasswordValid = (password) => {
    const regex =
      /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email.trim()) newErrors.email = "Email is required";
    if (!password.trim()) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
    const response = await axios.post(`${API_BASE_URL}/api/signin`, {
  email,
  password,
});

Cookies.set("token", response.data.data.token, { expires: 7, path: "/" });
setErrors({});
setSuccessMessage("Sign-in successful!");
window.location.href = "/allproducts";

    } catch (err) {
      setErrors({
        api: err.response?.data?.message || "Invalid email or password",
      });
    }
  };

  const handleForgotPassword = async (e) => {
  e.preventDefault();
  const newErrors = {};

  if (!resetEmail.trim()) newErrors.resetEmail = "Email is required";
  if (!password.trim()) newErrors.password = "Password is required";

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  try {
    const response = await axios.post(`${API_BASE_URL}/api/forgot-password`, {
      email: resetEmail,
      password, 
    });

    setSuccessMessage(response.data.message || "Reset code sent to your email!");
    setIsCodeSent(true);
    setErrors({});
  } catch (err) {
    setErrors({
      api: err.response?.data?.message || "Error sending reset code",
    });
  }
};


  const handleResetPassword = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!verificationCode.trim())
      newErrors.verificationCode = "Verification code is required";
    if (!newPassword.trim()) newErrors.newPassword = "New password is required";
    else if (!isPasswordValid(newPassword))
      newErrors.newPassword =
        "Password must be at least 8 characters long, contain one uppercase letter, one number, and one special character";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/api/reset-password`, {
        email: resetEmail,
        code: verificationCode,
        password: newPassword,
      });

      setSuccessMessage(response.data.message || "Password reset successful!");
      setShowForgotPassword(false);
      setIsCodeSent(false);
      setErrors({});
      window.location.href = "/signin";
    } catch (err) {
      setErrors({
        api: err.response?.data?.message || "Invalid code or error resetting password",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-300 via-indigo-300 to-purple-400">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center mb-6">
          {showForgotPassword ? "Forgot Password" : "Sign In"}
        </h2>

        {errors.api && <p className="text-red-500 text-center mb-3">{errors.api}</p>}
        {successMessage && (
          <p className="text-green-600 text-center mb-3">{successMessage}</p>
        )}

        {!showForgotPassword ? (
          <>
            <form onSubmit={handleSubmit} className="space-y-4">
           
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

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all"
              >
                Sign In
              </button>
            </form>

            <p
              onClick={() => {
                setShowForgotPassword(true);
                setErrors({});
                setSuccessMessage("");
              }}
              className="text-center text-blue-600 mt-3 cursor-pointer hover:underline"
            >
              Forgot Password?
            </p>

            <p className="text-center text-sm text-gray-600 mt-4">
              Don't have an account?{" "}
              <a href="/signup" className="text-blue-600 hover:underline">
                Sign Up
              </a>
            </p>
          </>
        ) : (
          <>
            {!isCodeSent ? (
            <form onSubmit={handleForgotPassword} className="space-y-4">
  <div>
    <input
      type="email"
      placeholder="Enter your email"
      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
        errors.resetEmail ? "border-red-500" : "border-gray-300"
      }`}
      value={resetEmail}
      onChange={(e) => setResetEmail(e.target.value)}
    />
    {errors.resetEmail && (
      <p className="text-red-500 text-sm mt-1">{errors.resetEmail}</p>
    )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-all"
                >
                  Send Reset Code
                </button>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4">

                <div>
                  <input
                    type="text"
                    placeholder="Enter verification code"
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

                <div>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 ${
                      errors.newPassword ? "border-red-500" : "border-gray-300"
                    }`}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  {errors.newPassword && (
                    <p className="text-red-500 text-sm mt-1">{errors.newPassword}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-all"
                >
                  Reset Password
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default SignIn;
