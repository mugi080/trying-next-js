import React from "react";
import Link from "next/link";

export default function Landing() {
  return (
    <main className="w-full">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center md:text-left md:flex md:items-center md:justify-between">
          
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Build Something Amazing
            </h1>
            <p className="mt-6 text-lg md:text-xl text-blue-100">
              A modern, responsive landing page built with Next.js and Tailwind CSS.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/admin"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Get Started
              </Link>

              <Link
                href="#features"
                className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition"
              >
                Learn More
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Features
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Fast</h3>
              <p className="text-gray-600">
                Optimized for performance and speed using Next.js App Router.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Responsive</h3>
              <p className="text-gray-600">
                Looks perfect on mobile, tablet, and desktop devices.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Modern</h3>
              <p className="text-gray-600">
                Built with Tailwind CSS for a clean and modern UI.
              </p>
            </div>
          </div>
        </div>
      </section>

 

    </main>
  );
}
