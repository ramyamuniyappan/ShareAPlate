
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  Utensils,
  HeartHandshake,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Building2,
  User,
  Phone,
  MapPin,
} from "lucide-react";

const partnerFields = [
  { name: "businessName", label: "Business Name", placeholder: "Enter business name" },
  {
    name: "businessType",
    label: "Business Type",
    type: "select",
    options: ["Restaurant", "Hotel", "Bakery", "Catering Service", "Event Organizer", "Other"],
  },
  { name: "contactPerson", label: "Contact Person", placeholder: "Enter contact person" },
  { name: "phone", label: "Contact Number", placeholder: "Enter contact number", type: "tel" },
  { name: "address", label: "Business Address", placeholder: "Enter business address" },
  {
    name: "foodCategory",
    label: "Food Category",
    type: "select",
    options: ["Breakfast", "Lunch", "Dinner", "Snacks", "Bakery Items"],
  },
  {
    name: "foodType",
    label: "Food Type",
    type: "select",
    options: ["Vegetarian", "Non-Vegetarian", "Both"],
  },
  {
    name: "surplusFrequency",
    label: "Surplus Frequency",
    type: "select",
    options: ["Daily", "Weekly", "Occasionally"],
  },
  { name: "averageQuantity", label: "Average Surplus Quantity", placeholder: "Example: 20 meals per day" },
  { name: "fssaiNumber", label: "FSSAI Registration Number", placeholder: "Enter FSSAI number" },
];

const ngoFields = [
  { name: "organizationName", label: "Organization Name", placeholder: "Enter organization name" },
  {
    name: "organizationType",
    label: "Organization Type",
    type: "select",
    options: ["Registered NGO", "Charity", "Orphanage", "Old Age Home", "Community Kitchen", "Shelter Home"],
  },
  { name: "contactPerson", label: "Contact Person", placeholder: "Enter contact person" },
  { name: "phone", label: "Contact Number", placeholder: "Enter contact number", type: "tel" },
  { name: "address", label: "Organization Address", placeholder: "Enter organization address" },
  { name: "serves", label: "Whom Do You Serve?", placeholder: "Example: Children, elderly people" },
  { name: "dailyBeneficiaries", label: "People Served Daily", placeholder: "Enter number of people", type: "number" },
  {
    name: "transportation",
    label: "Transportation Availability",
    type: "select",
    options: ["Available", "Not Available", "Can Arrange"],
  },
  { name: "ngoNumber", label: "NGO Registration Number", placeholder: "Enter registration number" },
];

const Login = ({ onSubmit }) => {
  const [role, setRole] = useState("partner");
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const isRegister = mode === "register";
  const fields = role === "partner" ? partnerFields : ngoFields;

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setStatus("");
  };

  const changeRole = (newRole) => {
    setRole(newRole);
    setErrors({});
    setStatus("");
  };

  const changeMode = (newMode) => {
    setMode(newMode);
    setErrors({});
    setStatus("");
  };

  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (isRegister && form.password.length < 8) {
      newErrors.password = "Minimum 8 characters required";
    }

    if (isRegister) {
      fields.forEach((field) => {
        if (!String(form[field.name] || "").trim()) {
          newErrors[field.name] = `${field.label} is required`;
        }
      });

      if (form.phone && !/^\+?[\d\s-]{8,20}$/.test(form.phone.trim())) {
        newErrors.phone = "Enter a valid contact number";
      }

      if (!form.confirmPassword) {
        newErrors.confirmPassword = "Confirm your password";
      } else if (form.password !== form.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    if (!validate()) return;

    if (!onSubmit) {
      setStatus(
        "Your details are valid. Connect the Spring Boot API to complete registration or login."
      );
      return;
    }

    try {
      await onSubmit({
        role,
        mode,
        email: form.email.trim(),
        password: form.password,
        ...(isRegister
          ? {
              profile: Object.fromEntries(
                fields.map((field) => [field.name, form[field.name]])
              ),
            }
          : {}),
      });
    } catch (error) {
      setStatus(error?.message || "Something went wrong. Please try again.");
    }
  };

  const Field = ({ field }) => {
    const Icon = field.name === "phone"
      ? Phone
      : field.name === "address"
      ? MapPin
      : field.name === "contactPerson"
      ? User
      : Building2;

    return (
      <div className="min-w-0">
        <label
          htmlFor={field.name}
          className="mb-1.5 block text-sm font-medium text-[#354C3C]"
        >
          {field.label} <span className="text-red-500">*</span>
        </label>

        {field.type === "select" ? (
          <select
            id={field.name}
            value={form[field.name] || ""}
            onChange={(e) => updateField(field.name, e.target.value)}
            className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#66856B] focus:ring-2 focus:ring-[#66856B]/15 ${
              errors[field.name] ? "border-red-400" : "border-[#DCE5DC]"
            }`}
          >
            <option value="">Select {field.label}</option>
            {field.options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ) : (
          <div className="relative">
            <Icon
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B9C8D]"
            />
            <input
              id={field.name}
              type={field.type || "text"}
              min={field.type === "number" ? 1 : undefined}
              value={form[field.name] || ""}
              onChange={(e) => updateField(field.name, e.target.value)}
              placeholder={field.placeholder}
              className={`w-full rounded-xl border bg-white py-3 pl-10 pr-3.5 text-sm outline-none transition placeholder:text-[#A7B3A8] focus:border-[#66856B] focus:ring-2 focus:ring-[#66856B]/15 ${
                errors[field.name] ? "border-red-400" : "border-[#DCE5DC]"
              }`}
            />
          </div>
        )}

        {errors[field.name] && (
          <p className="mt-1 text-xs text-red-500">{errors[field.name]}</p>
        )}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F7F1] px-4 py-10">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-[560px] rounded-2xl border border-[#E5EBE2] bg-white px-6 py-8 shadow-[0_15px_50px_rgba(36,67,42,0.10)] sm:px-9"
      >

        {/* Header */}
        <div className="mb-7 text-center">

          <Link to="/">
          <h1 className="mt-5 text-2xl font-semibold text-[#294431]">
            {isRegister ? "Create Your Account" : "Welcome Back"}
          </h1>
          </Link>

          <p className="mt-2 text-sm text-[#89978B]">
            {isRegister
              ? "Register your organization and become part of our mission."
              : "Sign in to continue your journey with us."}
          </p>
        </div>

        {/* Role Selection */}
        <div className="mb-5">
          <p className="mb-2 text-sm font-medium text-[#354C3C]">
            Select Account Type
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => changeRole("partner")}
              className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${
                role === "partner"
                  ? "border-[#547A59] bg-[#EDF4EA] text-[#365B40]"
                  : "border-[#E1E8E0] text-[#819083]"
              }`}
            >
              <Utensils size={17} />
              Food Partner
            </button>

            <button
              type="button"
              onClick={() => changeRole("ngo")}
              className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${
                role === "ngo"
                  ? "border-[#547A59] bg-[#EDF4EA] text-[#365B40]"
                  : "border-[#E1E8E0] text-[#819083]"
              }`}
            >
              <HeartHandshake size={17} />
              NGO
            </button>
          </div>
        </div>

        {/* Login / Register Tabs */}
        <div className="mb-6 flex rounded-xl bg-[#F3F6F1] p-1">
          {["login", "register"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => changeMode(item)}
              className={`flex-1 rounded-lg py-2.5 text-sm font-semibold capitalize transition ${
                mode === item
                  ? "bg-white text-[#365B40] shadow-sm"
                  : "text-[#8A988A]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate>

          {/* Registration Questions */}
          <AnimatePresence mode="wait">
            {isRegister && (
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-5">
                  <h2 className="text-base font-semibold text-[#365B40]">
                    {role === "partner"
                      ? "Food Partner Details"
                      : "NGO Organization Details"}
                  </h2>
                  <p className="mt-1 text-xs text-[#89978B]">
                    Please provide the following information.
                  </p>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                  {fields.map((field) => (
                    <Field key={`${role}-${field.name}`} field={field} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Account Details */}
          <div className="mb-4">
            {isRegister && (
              <h2 className="mb-4 text-base font-semibold text-[#365B40]">
                Account Details
              </h2>
            )}

            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#354C3C]">
              Email Address <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B9C8D]" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="Enter your email"
                className={`w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:border-[#66856B] focus:ring-2 focus:ring-[#66856B]/15 ${
                  errors.email ? "border-red-400" : "border-[#DCE5DC]"
                }`}
              />
            </div>
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#354C3C]">
              Password <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B9C8D]" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isRegister ? "new-password" : "current-password"}
                value={form.password}
                onChange={(e) => updateField("password", e.target.value)}
                placeholder="Enter your password"
                className={`w-full rounded-xl border py-3 pl-10 pr-12 text-sm outline-none focus:border-[#66856B] focus:ring-2 focus:ring-[#66856B]/15 ${
                  errors.password ? "border-red-400" : "border-[#DCE5DC]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#89998B]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
          </div>

          {isRegister && (
            <div className="mb-4">
              <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-[#354C3C]">
                Confirm Password <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B9C8D]" />
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={(e) => updateField("confirmPassword", e.target.value)}
                  placeholder="Re-enter your password"
                  className={`w-full rounded-xl border py-3 pl-10 pr-12 text-sm outline-none focus:border-[#66856B] focus:ring-2 focus:ring-[#66856B]/15 ${
                    errors.confirmPassword ? "border-red-400" : "border-[#DCE5DC]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#89998B]"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          {!isRegister && (
            <div className="mb-5 flex justify-end">
              <Link to="/forgot-password" className="text-sm font-medium text-[#547A59] hover:underline">
                Forgot Password?
              </Link>
            </div>
          )}

          {status && (
            <p role="status" className="mb-4 rounded-lg bg-[#F1F7EE] p-3 text-sm text-[#456B49]">
              {status}
            </p>
          )}

          <button
            type="submit"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#456B4B] py-3.5 text-sm font-semibold text-white transition hover:bg-[#365B40] hover:shadow-lg"
          >
            {isRegister ? "Register Account" : "Sign In"}
            <ArrowRight size={17} />
          </button>
        </form>

        {/* Registration question */}
        <div className="mt-6 text-center text-sm text-[#89978B]">
          {isRegister ? (
            <>
              Already registered as a {role === "partner" ? "Food Partner" : "NGO"}?{" "}
              <button
                type="button"
                onClick={() => changeMode("login")}
                className="font-semibold text-[#456B4B] hover:underline"
              >
                Login here
              </button>
            </>
          ) : (
            <>
              Not registered yet as a {role === "partner" ? "Food Partner" : "NGO"}?{" "}
              <button
                type="button"
                onClick={() => changeMode("register")}
                className="font-semibold text-[#456B4B] hover:underline"
              >
                Register here
              </button>
            </>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-[#A2ADA3]">
          © {new Date().getFullYear()} ShareAPlate. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
