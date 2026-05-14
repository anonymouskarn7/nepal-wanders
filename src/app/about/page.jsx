import React from "react";
import { Mountain, Globe, ShieldCheck, Users } from "lucide-react";
import Image from "next/image";

function Page() {
  return (
    <section className="bg-white py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT IMAGE */}
          <div>

            {/* ABOUT TEXT */}
            <p className="text-emerald-600 font-[family-name:var(--font-playfair)] font-semibold tracking-widest uppercase text-lg md:text-2xl mb-6 text-center lg:text-left lg:-translate-y-10">
              About Us
            </p>

            {/* IMAGE CONTAINER */}
            <div className="relative w-full aspect-square lg:h-[550px] overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/about.jpg"
                alt="About Himalayan Trails"
                fill
                className="object-cover"
              />
            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="text-center lg:text-left">

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6 font-[family-name:var(--font-playfair)]">
              Your Trusted Partner for Himalayan Journeys
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              At Himalayan Trails, we create meaningful travel experiences across
              Nepal’s breathtaking mountains, ancient heritage sites, and hidden valleys.
            </p>

            <p className="text-gray-600 leading-relaxed mb-10">
              From Everest Base Camp treks to peaceful village tours, our expert team ensures safe and unforgettable journeys.
            </p>

            {/* FEATURES */}
            <div className="grid sm:grid-cols-2 gap-6">

              <div className="flex gap-4 justify-center lg:justify-start">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <Mountain className="text-emerald-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    Expert Guides
                  </h4>
                  <p className="text-gray-600 text-sm mt-1">
                    Experienced local guides with deep Himalayan knowledge.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 justify-center lg:justify-start">
                <div className="bg-sky-100 p-3 rounded-xl">
                  <ShieldCheck className="text-sky-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    Safe Travel
                  </h4>
                  <p className="text-gray-600 text-sm mt-1">
                    Your comfort and safety remain our priority.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 justify-center lg:justify-start">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Globe className="text-orange-500" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    Custom Tours
                  </h4>
                  <p className="text-gray-600 text-sm mt-1">
                    Flexible itineraries crafted for your dream adventure.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 justify-center lg:justify-start">
                <div className="bg-purple-100 p-3 rounded-xl">
                  <Users className="text-purple-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    Happy Travelers
                  </h4>
                  <p className="text-gray-600 text-sm mt-1">
                    Thousands of travelers trust us every year.
                  </p>
                </div>
              </div>

            </div>

            {/* BUTTON */}
            <div className="flex justify-center lg:justify-start">
              <button className="mt-10 bg-emerald-600 hover:bg-emerald-700 transition-all text-white px-8 py-4 rounded-full font-medium shadow-lg">
                Discover More
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Page;