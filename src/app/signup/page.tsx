"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import AuthShell from "@/components/AuthShell";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  EyeIcon,
  EyeOffIcon,
} from "@/components/Icons";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");

  // B2B or B2C fields
  const [customerType, setCustomerType] = useState<"individual" | "business">(
    "individual"
  );
  const [companyName, setCompanyName] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const supabase = createClient();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // 1. Sign up user via Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone: phone,
        },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    // 2. Update customer_profiles table with B2B/B2C data
    if (authData.user) {
      const { error: profileError } = await supabase
        .from("customer_profiles")
        .update({
          customer_type: customerType,
          company_name: customerType === "business" ? companyName : null,
          business_address: customerType === "business" ? businessAddress : null,
        })
        .eq("user_id", authData.user.id);

      if (profileError) {
        console.error("Error updating customer profile:", profileError);
      }
    }

    setSuccess(true);
    setLoading(false);
  };

  if (success) {
    return (
      <AuthShell
        title="Account Created"
        subtitle="Your KYZ Client Portal profile is ready."
      >
        <div className="py-4 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
            <CheckCircleIcon className="h-7 w-7" />
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Please check your inbox (<span className="font-semibold text-slate-900">{email}</span>) to confirm your account, or proceed directly to sign in.
          </p>
          <Link
            href="/login"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
          >
            <span>Proceed to Sign In</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Create Client Account"
      subtitle="Register as an individual buyer or a B2B corporate procurement account."
    >
      <form className="space-y-5" onSubmit={handleSignup}>
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        {/* Customer Type Segmented Toggle */}
        <div>
          <span className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Account Classification
          </span>
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setCustomerType("individual")}
              className={`rounded-lg py-2 px-3 text-sm font-semibold transition cursor-pointer ${
                customerType === "individual"
                  ? "bg-white text-slate-950 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Individual (B2C)
            </button>
            <button
              type="button"
              onClick={() => setCustomerType("business")}
              className={`rounded-lg py-2 px-3 text-sm font-semibold transition cursor-pointer ${
                customerType === "business"
                  ? "bg-white text-slate-950 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Business (B2B)
            </button>
          </div>
        </div>

        {/* Basic Info */}
        <div>
          <label
            htmlFor="signup-name"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Full Name
          </label>
          <input
            id="signup-name"
            type="text"
            required
            placeholder="Juan Dela Cruz"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="signup-email"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              required
              placeholder="name@company.com"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="signup-phone"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Phone Number
            </label>
            <input
              id="signup-phone"
              type="tel"
              required
              placeholder="+63 917 000 0000"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        {/* Business Info (Conditional) */}
        {customerType === "business" && (
          <div className="space-y-4 pt-1 border-t border-slate-100">
            <div>
              <label
                htmlFor="signup-company"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Company Name
              </label>
              <input
                id="signup-company"
                type="text"
                required
                placeholder="Acme Manufacturing Corp."
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="signup-address"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Business Address
              </label>
              <input
                id="signup-address"
                type="text"
                required
                placeholder="Industrial Park, Building 4, Cavite"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
                value={businessAddress}
                onChange={(e) => setBusinessAddress(e.target.value)}
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="signup-password"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              placeholder="Minimum 6 characters"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400 hover:text-slate-700 transition cursor-pointer"
            >
              {showPassword ? (
                <EyeOffIcon className="h-4 w-4" />
              ) : (
                <EyeIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition cursor-pointer"
        >
          <span>{loading ? "Creating account..." : "Create Portal Account"}</span>
          {!loading && <ArrowRightIcon className="h-4 w-4" />}
        </button>
      </form>

      <p className="mt-6 pt-5 border-t border-slate-100 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-blue-600 hover:text-blue-700 transition"
        >
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
