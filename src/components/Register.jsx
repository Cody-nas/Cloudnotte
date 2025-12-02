import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  Lock,
  Check,
  X,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import image from "../assets/Whisk_07.jpg";

export default function AccountCreationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case "firstName":
      case "lastName":
        return value.trim().length < 2 ? "Must be at least 2 characters" : "";
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value)
          ? "Please enter a valid email address"
          : "";
      case "phoneNumber":
        const phoneRegex = /^\+?[1-9]\d{1,14}$/;
        return !phoneRegex.test(value.replace(/\s/g, ""))
          ? "Please enter a valid phone number (e.g. +2348000000000)"
          : "";
      case "password":
        if (value.length < 8) return "Password must be at least 8 characters";
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value))
          return "Must contain uppercase, lowercase, and number";
        return "";
      case "confirmPassword":
        return value !== formData.password ? "Passwords do not match" : "";
      default:
        return "";
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors({
        ...errors,
        [name]: error,
      });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({
      ...touched,
      [name]: true,
    });

    const error = validateField(name, value);
    setErrors({
      ...errors,
      [name]: error,
    });
  };

  const handleSubmit = async () => {
    console.log("handleSubmit called");
    setIsSubmitting(true);

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      if (key !== "referralCode") {
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });

    console.log("Validation errors:", newErrors);
    setErrors(newErrors);
    setTouched(
      Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {})
    );

    if (Object.keys(newErrors).length === 0) {
      const inputData = {
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
        referralCode: formData.referralCode || null,
      };
      console.log("Input data being sent:", inputData);
      try {
        console.log("No validation errors, sending request...");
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
              mutation CreateUser($input: CreateUserInput!) {
                createUser(input: $input) {
                  token
                }
              }
            `,
              variables: { input: inputData },
            }),
          }
        );

        console.log("Request sent, awaiting response...");
        const result = await response.json();
        console.log("Response received:", result);

        if (result.errors) {
          const errorMessage =
            result.errors[0]?.message ||
            "Failed to create account. Please try again.";
          console.error("GraphQL Errors:", result.errors);
          setErrors({
            ...errors,
            form: errorMessage,
          });
        } else {
          console.log("Form submitted successfully:", result.data.createUser);
          setErrors({});
        }
      } catch (error) {
        console.error("Network Error:", error);
        setErrors({
          ...errors,
          form: "Network error occurred. Please check your connection and try again.",
        });
      }
    } else {
      console.log("Request not sent due to validation errors");
    }

    setIsSubmitting(false);
  };

  const getInputClasses = (fieldName) => {
    const hasError = errors[fieldName] && touched[fieldName];
    const isValid =
      touched[fieldName] && !errors[fieldName] && formData[fieldName];

    return `w-full pl-10 pr-4 py-2 border rounded-lg transition-all duration-200 outline-none ${
      hasError
        ? "border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200 focus:border-red-400"
        : isValid
        ? "border-green-400 bg-green-50 focus:ring-2 focus:ring-green-200 focus:border-green-400"
        : "border-gray-300 bg-white hover:border-gray-400 focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
    }`;
  };

  const getPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthColors = [
    "bg-gray-200",
    "bg-red-400",
    "bg-orange-400",
    "bg-yellow-400",
    "bg-green-400",
    "bg-green-500",
  ];
  const strengthLabels = ["", "Very Weak", "Weak", "Fair", "Good", "Strong"];

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-gray-50 overflow-hidden">
      {/* Left side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 lg:p-8">
        <div className="w-full max-w-md">
          <div className="mb-4 text-center lg:text-left">
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-1">
              Create Your Account
            </h1>
            <p className="text-xs text-gray-600">
              Join thousands of learners and educators
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 space-y-3 border border-gray-100">
            {/* Form-level error */}
            {errors.form && (
              <div className="bg-red-50 border-l-4 border-red-500 p-2 rounded">
                <p className="text-xs text-red-700 flex items-center">
                  <AlertCircle className="h-3 w-3 mr-1 flex-shrink-0" />
                  {errors.form}
                </p>
              </div>
            )}

            {/* Name Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-gray-700">
                  First Name *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-3 w-3 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={getInputClasses("firstName")}
                  />
                  {touched.firstName && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      {errors.firstName ? (
                        <X className="h-3 w-3 text-red-500" />
                      ) : formData.firstName ? (
                        <Check className="h-3 w-3 text-green-500" />
                      ) : null}
                    </div>
                  )}
                </div>
                {errors.firstName && touched.firstName && (
                  <p className="mt-1 text-xs text-red-600 flex items-start">
                    <AlertCircle className="h-2.5 w-2.5 mr-1 mt-0.5 flex-shrink-0" />
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-gray-700">
                  Last Name *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-3 w-3 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={getInputClasses("lastName")}
                  />
                  {touched.lastName && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      {errors.lastName ? (
                        <X className="h-3 w-3 text-red-500" />
                      ) : formData.lastName ? (
                        <Check className="h-3 w-3 text-green-500" />
                      ) : null}
                    </div>
                  )}
                </div>
                {errors.lastName && touched.lastName && (
                  <p className="mt-1 text-xs text-red-600 flex items-start">
                    <AlertCircle className="h-2.5 w-2.5 mr-1 mt-0.5 flex-shrink-0" />
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">
                Email Address *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-3 w-3 text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={getInputClasses("email")}
                />
                {touched.email && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    {errors.email ? (
                      <X className="h-3 w-3 text-red-500" />
                    ) : formData.email ? (
                      <Check className="h-3 w-3 text-green-500" />
                    ) : null}
                  </div>
                )}
              </div>
              {errors.email && touched.email && (
                <p className="mt-1 text-xs text-red-600 flex items-start">
                  <AlertCircle className="h-2.5 w-2.5 mr-1 mt-0.5 flex-shrink-0" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">
                Phone Number *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-3 w-3 text-gray-400" />
                </div>
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="+2348000000000"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={getInputClasses("phoneNumber")}
                />
                {touched.phoneNumber && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    {errors.phoneNumber ? (
                      <X className="h-3 w-3 text-red-500" />
                    ) : formData.phoneNumber ? (
                      <Check className="h-3 w-3 text-green-500" />
                    ) : null}
                  </div>
                )}
              </div>
              {errors.phoneNumber && touched.phoneNumber && (
                <p className="mt-1 text-xs text-red-600 flex items-start">
                  <AlertCircle className="h-2.5 w-2.5 mr-1 mt-0.5 flex-shrink-0" />
                  {errors.phoneNumber}
                </p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                Include country code (e.g. +234 for Nigeria)
              </p>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">
                Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-3 w-3 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`${getInputClasses("password")} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center hover:bg-gray-50 rounded-r-lg transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-3 w-3 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-3 w-3 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
              {formData.password && (
                <div className="mt-1">
                  <div className="flex space-x-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full ${
                          i < passwordStrength
                            ? strengthColors[passwordStrength]
                            : "bg-gray-200"
                        } transition-all duration-300`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <p
                      className={`text-xs font-medium ${
                        passwordStrength >= 4
                          ? "text-green-600"
                          : passwordStrength >= 3
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >
                      {strengthLabels[passwordStrength]}
                    </p>
                    {passwordStrength >= 3 && (
                      <p className="text-xs text-green-600 flex items-center">
                        <Check className="h-2.5 w-2.5 mr-1" />
                        Meets requirements
                      </p>
                    )}
                  </div>
                </div>
              )}
              {errors.password && touched.password && (
                <p className="mt-1 text-xs text-red-600 flex items-start">
                  <AlertCircle className="h-2.5 w-2.5 mr-1 mt-0.5 flex-shrink-0" />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">
                Confirm Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-3 w-3 text-gray-400" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`${getInputClasses("confirmPassword")} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center hover:bg-gray-50 rounded-r-lg transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-3 w-3 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-3 w-3 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && touched.confirmPassword && (
                <p className="mt-1 text-xs text-red-600 flex items-start">
                  <AlertCircle className="h-2.5 w-2.5 mr-1 mt-0.5 flex-shrink-0" />
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Referral Code */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">
                Referral Code (Optional)
              </label>
              <p className="text-xs text-gray-500 mb-1">
                Enter the username of the person who referred you
              </p>
              <div className="relative">
                <input
                  type="text"
                  name="referralCode"
                  placeholder="Enter referral code"
                  value={formData.referralCode}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg hover:border-gray-400 focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition-all duration-200"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 shadow hover:shadow-md disabled:shadow text-xs"
            >
              <span className="relative z-10 flex items-center justify-center">
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-2"></div>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Your Account
                    <ArrowRight className="ml-2 h-2.5 w-2.5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>

            {/* Login Link */}
            <p className="text-center text-xs text-gray-600 mt-3">
              Already have an account?{" "}
              <a
                href="/"
                className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors"
              >
                Sign in here
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Hero Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src={image}
          alt="Learning platform illustration"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/50 flex items-end pb-8 justify-center">
          <div className="text-center text-white p-4 max-w-md">
            <h2 className="text-2xl font-bold mb-2 leading-tight">
              Transform Your Learning
            </h2>
            <p className="text-xs text-gray-200 leading-relaxed mb-3">
              Access digital assignments, manage your timetable, and collaborate
              with classmates.
            </p>
            <div className="flex items-center justify-center space-x-2">
              <div className="flex -space-x-1.5">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-6 w-6 rounded-full bg-white/20 border border-white flex items-center justify-center text-xs font-medium"
                  >
                    {i === 1 ? "A" : i === 2 ? "B" : "C"}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-200">
                Join <span className="font-bold">10,000+</span> learners
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
