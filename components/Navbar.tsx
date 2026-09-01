
"use client";

import AfriverseLogo from "./AfriverseLogo";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <AfriverseLogo size={42} />

          <div>
            <h1 className="text-xl font-bold text-green-700">Afriverse</h1>
            <p className="text-xs text-gray-500">
              Africa's Digital Community
            </p>
          </div>
        </div>

        <nav className="hidden gap-8 font-medium text-gray-700 lg:flex">
          <a href="#">Home</a>
          <a href="#">Explore</a>
          <a href="#">Countries</a>
          <a href="#">Debates</a>
          <a href="#">Learn</a>
          <a href="#">Events</a>
        </nav>

        <button className="rounded-full bg-green-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-green-800">
          Join Afriverse
        </button>
      </div>
    </header>
  );
}