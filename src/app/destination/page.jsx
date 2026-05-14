import React from "react";
import Image from "next/image";

function Page() {
  const places = [
    {
      title: "Kathmandu Valley",
      desc: "Ancient temples, rich culture, and heritage sites.",
      img: "/images/kathmandu.jpg",
    },
    {
      title: "Pokhara",
      desc: "Lakeside beauty with mountain views and adventure sports.",
      img: "/images/pokhara.jpg",
    },
    {
      title: "Everest Region",
      desc: "World’s highest peaks and legendary trekking trails.",
      img: "/images/everest.jpg",
    },
    {
      title: "Chitwan",
      desc: "Wildlife safaris, jungles, and natural beauty.",
      img: "/images/chitwan.jpg",
    },
    {
      title: "Lumbini",
      desc: "Birthplace of Lord Buddha and peaceful monasteries.",
      img: "/images/lumbini.jpg",
    },
    {
      title: "Annapurna",
      desc: "Scenic trekking routes and Himalayan landscapes.",
      img: "/images/annapurna.jpg",
    },
  ];

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4 font-[family-name:var(--font-playfair)]">
          Top Destinations in Nepal
        </h2>

        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Explore Nepal’s most beautiful travel destinations, from Himalayas to heritage cities.
        </p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {places.map((place, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >

              {/* IMAGE */}
              <div className="relative w-full h-56">
                <Image
                  src={place.img}
                  alt={place.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-900">
                  {place.title}
                </h3>

                <p className="text-gray-600 text-sm mt-2">
                  {place.desc}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Page;