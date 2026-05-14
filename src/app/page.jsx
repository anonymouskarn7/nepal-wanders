import React from "react";
import Image from "next/image";
import Link from "next/link";

function Page() {
  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <section className="relative w-full h-[80vh]">
        <Image
          src="/images/everest.jpg"
          alt="Nepal Hero"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">

          <h1 className="text-white text-4xl md:text-6xl font-bold font-[family-name:var(--font-playfair)]">
            Explore Nepal with Nepal Wanders
          </h1>

          <p className="text-gray-200 mt-4 max-w-2xl">
            Discover Himalayas, culture, adventure, and unforgettable journeys.
          </p>

          <Link
            href="/destination"
            className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full transition"
          >
            Explore Destinations
          </Link>

        </div>
      </section>

      {/* DESTINATION GRID */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-gray-50">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Popular Destinations
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="relative h-72 rounded-2xl overflow-hidden">
            <Image src="/images/kathmandu.jpg" alt="Kathmandu" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/30 flex items-end p-4 text-white font-semibold">
              Kathmandu Valley
            </div>
          </div>

          <div className="relative h-72 rounded-2xl overflow-hidden">
            <Image src="/images/pokhara.jpg" alt="Pokhara" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/30 flex items-end p-4 text-white font-semibold">
              Pokhara
            </div>
          </div>

          <div className="relative h-72 rounded-2xl overflow-hidden">
            <Image src="/images/everest.jpg" alt="Everest" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/30 flex items-end p-4 text-white font-semibold">
              Everest Region
            </div>
          </div>

          <div className="relative h-72 rounded-2xl overflow-hidden">
            <Image src="/images/chitwan.jpg" alt="Chitwan" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/30 flex items-end p-4 text-white font-semibold">
              Chitwan
            </div>
          </div>

          <div className="relative h-72 rounded-2xl overflow-hidden">
            <Image src="/images/lumbini.jpg" alt="Lumbini" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/30 flex items-end p-4 text-white font-semibold">
              Lumbini
            </div>
          </div>

          <div className="relative h-72 rounded-2xl overflow-hidden">
            <Image src="/images/annapurna.jpg" alt="Annapurna" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/30 flex items-end p-4 text-white font-semibold">
              Annapurna
            </div>
          </div>

        </div>
      </section>

      {/* FULL WIDTH FEATURE IMAGE SECTION */}
      <section className="relative w-full h-[70vh]">

        <Image
          src="/images/destination.jpg"
          alt="Nepal Landscape"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">

          <h2 className="text-white text-3xl md:text-5xl font-bold">
            Experience the Beauty of Nepal
          </h2>

          <p className="text-gray-200 mt-4 max-w-xl">
            From mountains to heritage cities, every journey tells a story.
          </p>

          <Link
            href="/travelguide"
            className="mt-6 bg-white text-gray-900 px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition"
          >
            Travel Guide
          </Link>

        </div>
      </section>

    </div>
  );
}

export default Page;