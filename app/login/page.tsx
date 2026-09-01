"use client";

import Link from "next/link";
import { ArrowLeft, Globe } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-100 via-white to-orange-100 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white/90 p-8 shadow-2xl backdrop-blur-md">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-green-700 hover:text-green-900 mb-6"
        >
          <ArrowLeft size={18} />
          Back Home
        </Link>

        <div className="text-center mb-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-white">
            <Globe size={34} />
          </div>

          <h1 className="mt-4 text-3xl font-bold text-green-700">
            Welcome Back
          </h1>

          <p className="mt-2 text-gray-600">
            Log into your Afriverse account.
          </p>
        </div>

        <form className="space-y-5">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-xl border p-4 outline-none focus:border-green-600"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-xl border p-4 outline-none focus:border-green-600"
          />

          <button
            type="button"
            className="w-full rounded-xl bg-green-700 py-4 font-semibold text-white hover:bg-green-800 transition"
          >
            Log In
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          New to Afriverse?{" "}
          <Link href="/signup" className="font-semibold text-green-700">
            Create an Account
          </Link>
        </p>
      </div>
    </main>
  );
}