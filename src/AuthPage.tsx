import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaLinkedinIn } from "react-icons/fa";

interface AuthPageProps {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({
  isAuthenticated,
  login,
  logout,
}) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [mobile, setMobile] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    username?: string;
    mobile?: string;
  }>({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors: {
      email?: string;
      password?: string;
      username?: string;
      mobile?: string;
    } = {};
    // Email validation
    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    // Password validation
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }
    // Username and mobile validation (only for register)
    if (!isLogin) {
      if (!username) {
        newErrors.username = "Username is required.";
      } else if (username.length < 3) {
        newErrors.username = "Username must be at least 3 characters.";
      }
      if (!mobile) {
        newErrors.mobile = "Mobile number is required.";
      } else if (!/^\d{10}$/.test(mobile)) {
        newErrors.mobile = "Mobile number must be 10 digits.";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // TODO: Replace with API request
    if (isLogin) {
      login();
    } else {
      console.log("Registering:", { username, mobile, email, password });
    }
    navigate("/");
  };

  // Placeholder social login handlers
  const handleGoogleLogin = () => {
    alert("Google login coming soon!");
  };
  const handleLinkedInLogin = () => {
    alert("LinkedIn login coming soon!");
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h1 className="text-3xl font-extrabold mb-2 text-center text-gray-800 tracking-tight">
          {isLogin ? "Welcome Back!" : "Create Your Account"}
        </h1>
        <p className="text-center text-gray-500 mb-6">
          {isLogin ? "Sign in to continue" : "Sign up to get started"}
        </p>

        {/* Social Login Buttons */}
        <div className="flex flex-rows gap-3 mb-6">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex items-center justify-center gap-2 w-full py-2 px-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 shadow-sm transition-all text-gray-700 font-semibold"
          >
            <FcGoogle size={22} /> Continue with Google
          </button>
          <button
            type="button"
            onClick={handleLinkedInLogin}
            className="flex items-center justify-center gap-2 w-full py-2 px-2 rounded-lg border border-gray-200 bg-blue-700 hover:bg-blue-800 shadow-sm transition-all text-white font-semibold"
          >
            <FaLinkedinIn size={20} /> Continue with LinkedIn
          </button>
        </div>

        <div className="flex items-center mb-6">
          <div className="flex-grow h-px bg-gray-200" />
          <span className="px-3 text-gray-400 text-sm">or</span>
          <div className="flex-grow h-px bg-gray-200" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300 ${
                    errors.username ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.username && (
                  <p className="text-xs text-red-500 mt-1">{errors.username}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300 ${
                    errors.mobile ? "border-red-400" : "border-gray-300"
                  }`}
                  maxLength={10}
                />
                {errors.mobile && (
                  <p className="text-xs text-red-500 mt-1">{errors.mobile}</p>
                )}
              </div>
            </>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 ${
                errors.email ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 ${
                errors.password ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-md hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            {isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>
        <p className="text-center text-sm mt-6 text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-purple-600 hover:underline font-semibold"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
