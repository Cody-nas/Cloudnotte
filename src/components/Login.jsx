import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  User,
  Lock,
  Sparkles,
  BookOpen,
  Users,
  Award,
} from "lucide-react";

export default function CloudnotteLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = "Email/Username is required";
    if (!password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("handleSubmit called");
    if (validateForm()) {
      setIsLoading(true);
      console.log("Validation passed, sending request...");
      const inputData = {
        identifier: email,
        password: password,
      };
      console.log("Input data being sent:", inputData);
      try {
        const response = await fetch(
          "https://staging-api-v3.cloudnotte.com/graphql",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              query: `
              mutation LoginUser($input: LoginUserInput!) {
                loginUser(input: $input) {
                  token
                  isVerified
                }
              }
            `,
              variables: {
                input: inputData,
              },
            }),
          }
        );

        console.log("Request sent, awaiting response...");
        const result = await response.json();
        console.log("Response received:", result);

        if (result.errors) {
          console.error("GraphQL Errors:", result.errors);
          setErrors({
            ...errors,
            form:
              result.errors[0]?.message ||
              "Failed to log in. Please try again.",
          });
        } else {
          console.log("Login successful:", result.data.loginUser);
          setErrors({});
        }
      } catch (error) {
        console.error("Network Error:", error);
        setErrors({
          ...errors,
          form: "Network error occurred. Please check your connection and try again.",
        });
      } finally {
        setIsLoading(false);
      }
    } else {
      console.log("Request not sent due to validation errors");
    }
  };

  return (
    <div className="h-screen flex flex-col lg:flex-row relative overflow-hidden">
      {/* Animated background gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 animate-pulse"
        style={{ animationDuration: "4s" }}
      ></div>

      {/* Floating elements */}
      <div
        className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-bounce"
        style={{ animationDelay: "0s" }}
      ></div>
      <div
        className="absolute top-32 right-20 w-3 h-3 bg-purple-400 rounded-full opacity-60 animate-bounce"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute bottom-40 left-1/4 w-2 h-2 bg-yellow-400 rounded-full opacity-60 animate-bounce"
        style={{ animationDelay: "2s" }}
      ></div>

      {/* Left Side - Login Form */}
      <div className="relative z-10 w-full lg:w-1/2 flex items-center justify-center p-4 h-full">
        <div className="w-full max-w-md">
          {/* Glassmorphism container */}
          <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-8 transform hover:scale-[1.01] transition-all duration-300">
            {/* Enhanced Logo */}
            <div className="mb-6 flex justify-center lg:justify-start">
              <div className="flex items-center gap-4 group">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                    <span className="text-white text-xl font-bold">C</span>
                    <div className="absolute -inset-1 bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl opacity-30 group-hover:opacity-50 blur-sm transition-all duration-300"></div>
                  </div>
                  <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-400 animate-pulse" />
                </div>
                <div>
                  <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">
                    Cloudnotte
                  </span>
                  <div className="text-xs text-gray-500 font-medium tracking-wider">
                    EDUCATION PLATFORM
                  </div>
                </div>
              </div>
            </div>

            {/* Welcome Header */}
            <div className="mb-6 text-center lg:text-left">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2">
                Welcome Back
              </h1>
              <p className="text-gray-600">
                Sign in to continue your learning journey
              </p>
            </div>

            {/* Form-level error */}
            {errors.form && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm text-red-600 flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-2 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {errors.form}
                </p>
              </div>
            )}

            {/* Enhanced Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="group">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email/Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User
                      className={`h-5 w-5 transition-colors duration-200 ${
                        errors.email
                          ? "text-red-400"
                          : "text-gray-400 group-focus-within:text-blue-500"
                      }`}
                    />
                  </div>
                  <input
                    id="email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email or username"
                    className={`w-full pl-10 pr-4 py-3 border-2 ${
                      errors.email
                        ? "border-red-300 focus:border-red-500"
                        : "border-gray-200 focus:border-blue-500"
                    } rounded-xl bg-white/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all duration-200 text-gray-900 placeholder-gray-500`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500 flex items-center animate-fadeIn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 mr-1"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="group">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock
                      className={`h-5 w-5 transition-colors duration-200 ${
                        errors.password
                          ? "text-red-400"
                          : "text-gray-400 group-focus-within:text-blue-500"
                      }`}
                    />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={`w-full pl-10 pr-10 py-3 border-2 ${
                      errors.password
                        ? "border-red-300 focus:border-red-500"
                        : "border-gray-200 focus:border-blue-500"
                    } rounded-xl bg-white/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all duration-200 text-gray-900 placeholder-gray-500`}
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500 flex items-center animate-fadeIn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 mr-1"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember me & Forgot Password */}
              <div className="flex items-center justify-between py-1">
                <label className="flex items-center space-x-2 group cursor-pointer">
                  <input
                    type="checkbox"
                    checked={keepLoggedIn}
                    onChange={(e) => setKeepLoggedIn(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-2 border-gray-300 rounded transition-all duration-200 cursor-pointer"
                  />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                    Remember me
                  </span>
                </label>
                <button
                  type="button"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-200 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {/* Enhanced Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:via-blue-800 hover:to-purple-800 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <div className="flex items-center justify-center">
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </div>
              </button>

              {/* Sign Up Link */}
              <div className="text-center pt-4">
                <p className="text-gray-600 text-sm">
                  Don't have an account?{" "}
                  <Link to="/register">
                    <button
                      type="button"
                      className="font-bold text-blue-600 hover:text-blue-700 transition-colors duration-200 hover:underline"
                    >
                      Sign up here
                    </button>
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Right Side - Enhanced Promotional Content */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden h-full">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900"></div>

        {/* Main content */}
        <div className="relative z-10 text-center px-8 max-w-md">
          <div className="mb-6">
            <h2 className="text-4xl font-bold mb-4 leading-tight text-white">
              Teaching Made Easy With{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                Cloudnotte
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Digitalized lesson notes, timetables, and CBT exams with
              comprehensive reporting - all in one powerful platform.
            </p>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 gap-3 mb-6">
            <div className="flex items-center justify-center space-x-2 text-gray-300">
              <BookOpen className="w-5 h-5 text-yellow-400" />
              <span>Digital Lesson Notes</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-300">
              <Users className="w-5 h-5 text-blue-400" />
              <span>Smart Timetables</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-300">
              <Award className="w-5 h-5 text-purple-400" />
              <span>CBT Assessments</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
