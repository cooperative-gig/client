
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserRound,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import AuthLayout from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
];

export default function RegisterPage() {
  const [otpSent, setOtpSent] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  function handleSendOtp() {
    // Connect the send OTP API here.
    setOtpSent(true);
  }

  function handleSubmit(event) {
    event.preventDefault();
    // Connect registration and OTP verification APIs here.
  }

  return (
    <AuthLayout type="register">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-extrabold">
          Register as a Customer
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Create your account to get started.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>

          <div className="relative">
            <UserRound className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              className="pl-10"
              autoComplete="name"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>

          <div className="relative">
            <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              className="pl-10"
              maxLength={10}
              inputMode="numeric"
              autoComplete="tel-national"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address (Optional)</Label>

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              className="pl-10"
              autoComplete="email"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">Select State</Label>

          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select
              id="state"
              name="state"
              defaultValue=""
              required
              className="h-10 w-full appearance-none rounded-md border border-input bg-background pl-10 pr-4 text-sm text-foreground outline-none transition focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
            >
              <option value="" disabled>
                Select your state
              </option>

              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(event) => setAcceptedTerms(event.target.checked)}
            className="mt-1 size-4 shrink-0 accent-primary"
            required
          />

          <span className="text-muted-foreground">
            I agree to the{" "}
            <Link
              href="/terms"
              className="font-medium text-primary hover:underline"
            >
              Terms & Conditions
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        {otpSent && (
          <div className="space-y-2">
            <Label htmlFor="otp">Enter OTP</Label>
            <Input
              id="otp"
              name="otp"
              type="text"
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              inputMode="numeric"
              autoComplete="one-time-code"
              required
            />
            <p className="text-xs text-muted-foreground">
              Enter the OTP sent to your mobile number.
            </p>
          </div>
        )}

        {!otpSent ? (
          <Button
            type="button"
            className="w-full"
            disabled={!acceptedTerms}
            onClick={handleSendOtp}
          >
            <ShieldCheck className="mr-2 size-4" />
            Send OTP
          </Button>
        ) : (
          <Button type="submit" className="w-full">
            Verify OTP & Create Account
          </Button>
        )}
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline"
        >
          Login here
        </Link>
      </p>
    </AuthLayout>
  );
}
