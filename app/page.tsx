"use client";

import {
  Globe,
  Users,
  Brain,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

const features = [
  {
    icon: Globe,
    title: "54 Countries",
    text: "Every African Union member has its own community room.",
  },
  {
    icon: Users,
    title: "Communities",
    text: "Meet citizens, diaspora, students, and professionals.",
  },
  {
    icon: MessageCircle,
    title: "Debates",
    text: "Discuss education, technology, business, culture, and current affairs.",
  },
  {
    icon: Brain,
    title: "AfriBot AI",
    text: "Your AI assistant for learning everything about Africa.",
  },
];

const upcomingFeatures = [
  "Country Rooms",
  "Education Hub",
  "Tech & Innovation",
  "Scholarships",
  "Events",
  "Languages",
  "Debate Arena",
  "Diaspora Network",
];

const stats = [
  ["54", "African Countries"],
  ["5", "African Union Regions"],
  ["100+", "Learning Categories"],
  ["∞", "Connections Across Africa"],
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-gradient-to-br from-orange-50 via-yellow-50 to-green-100 text-gray-900">
        {/* Background Glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-orange-300/30 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-green-300/30 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-200/20 blur-3xl" />
        </div>

        {/* HERO SECTION */}
        <section className="mx-auto flex max-w-7xl flex-col items-center justify-between px-6 py-20 lg:flex-row lg:px-12">
          {/* Left Content */}
          <div className="max-w-xl space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/80 px-4 py-2 shadow-md backdrop-blur">
              <Globe className="text-green-700" size={22} />
              <span className="font-semibold text-green-700">
                Welcome to Afriverse
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-tight lg:text-7xl">
              Connect.
              <br />
              Learn.
              <br />
              Build Africa.
            </h1>

            <p className="text-lg leading-8 text-gray-700">
              Afriverse is the digital home for Africa's 54 countries — bringing
              together students, innovators, creators, professionals, and
              communities through education, AI-powered learning, debates,
              culture, technology, and collaboration.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
  <Link href="/signup">
    <button className="rounded-full bg-green-700 px-7 py-4 font-semibold text-white transition hover:bg-green-800">
      Join Afriverse
    </button>
  </Link>

  <Link href="/login">
    <button className="rounded-full border-2 border-green-700 bg-white px-7 py-4 font-semibold text-green-700 transition hover:bg-green-50">
      Log In
    </button>
  </Link>

  <button className="rounded-full bg-yellow-400 px-7 py-4 font-semibold text-black transition hover:bg-yellow-300">
    Continue as Guest
  </button>
</div>
          {/* Hero Graphic */}
          <div className="mt-16 lg:mt-0">
            <div className="relative flex h-[380px] w-[380px] items-center justify-center rounded-full bg-gradient-to-br from-orange-500 via-yellow-400 to-green-600 shadow-2xl">
              <div className="absolute h-[330px] w-[330px] rounded-full bg-white/20 backdrop-blur-lg" />

              <div className="z-10 text-center text-white">
                <div className="text-7xl">🌍</div>

                <h2 className="mt-4 text-4xl font-bold">Afriverse</h2>

                <p className="mt-2 text-sm opacity-90">
                  One Continent • 54 Nations • One Community
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-3xl bg-white/80 p-6 shadow-lg backdrop-blur transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <Icon size={34} className="mb-4 text-green-700" />

                  <h3 className="text-xl font-bold">{feature.title}</h3>

                  <p className="mt-3 text-gray-600">{feature.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* EVERYTHING AFRICA */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="rounded-[2rem] bg-gradient-to-r from-green-700 via-green-600 to-orange-500 p-10 text-white shadow-xl">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="font-semibold uppercase tracking-widest text-yellow-300">
                  Coming Soon
                </p>

                <h2 className="mt-3 text-4xl font-bold">
                  Everything Africa. One Platform.
                </h2>

                <p className="mt-5 text-lg text-green-50">
                  Join discussions, attend events, discover scholarships, learn
                  African history, collaborate on projects, and chat with AfriBot
                  in one place.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {upcomingFeatures.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-white/10 p-4 backdrop-blur"
                  >
                    <div className="mb-2 text-xl">✨</div>
                    <p className="font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl font-bold">
              Afriverse in Numbers
            </h2>

            <div className="mt-10 grid gap-8 text-center md:grid-cols-4">
              {stats.map(([number, label]) => (
                <div key={label}>
                  <h3 className="text-5xl font-extrabold text-green-700">
                    {number}
                  </h3>

                  <p className="mt-3 text-gray-600">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-r from-orange-500 to-green-700 p-10 text-center text-white shadow-2xl">
            <h2 className="text-4xl font-bold">
              Africa's Future Starts With Connection.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-lg text-orange-50">
              Connect with students, creators, entrepreneurs, researchers,
              professionals, and communities across every African Union member
              state.
            </p>

            <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-green-700 transition hover:scale-105">
              Join Afriverse Today
              <ArrowRight size={20} />
            </button>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t bg-gradient-to-r from-orange-100 to-green-100 py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-sm text-gray-700 md:flex-row">
            <div>
              <h3 className="text-xl font-bold text-green-700">Afriverse</h3>
              <p>The Digital Community of Africa.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 font-medium">
              <span>Community Guidelines</span>
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>

            <button className="flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-white transition hover:bg-green-800">
              Join the Community
              <ArrowRight size={18} />
            </button>
          </div>
        </footer>
      </main>
    </>
  );
}