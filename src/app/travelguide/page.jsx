import React from "react";
import { Plane, CreditCard, Calendar, ShieldCheck, MapPin } from "lucide-react";

function Page() {
  const info = [
    {
      icon: Plane,
      title: "Arrival & Visa",
      desc: "Visa on arrival available at Kathmandu airport and border points.",
      bg: "bg-sky-50",
      iconBg: "bg-sky-100",
      text: "text-sky-700",
    },
    {
      icon: Calendar,
      title: "Best Time to Visit",
      desc: "March–May and Sept–Nov are ideal for clear skies and trekking.",
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-100",
      text: "text-emerald-700",
    },
    {
      icon: CreditCard,
      title: "Currency",
      desc: "Nepalese Rupee (NPR) is used. ATMs and exchange available easily.",
      bg: "bg-orange-50",
      iconBg: "bg-orange-100",
      text: "text-orange-700",
    },
    {
      icon: ShieldCheck,
      title: "Safety",
      desc: "Nepal is generally safe, but always follow local travel guidelines.",
      bg: "bg-purple-50",
      iconBg: "bg-purple-100",
      text: "text-purple-700",
    },
    {
      icon: MapPin,
      title: "Transport",
      desc: "Buses, taxis, and domestic flights connect major destinations.",
      bg: "bg-pink-50",
      iconBg: "bg-pink-100",
      text: "text-pink-700",
    },
  ];

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4 font-[family-name:var(--font-playfair)]">
          Traveller Information
        </h2>

        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto font-[family-name:var(--font-playfair)]">
          Everything you need to know before planning your Nepal journey.
        </p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {info.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className={`${item.bg} p-6 rounded-2xl shadow-sm hover:shadow-lg transition duration-300`}
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className={`${item.iconBg} p-4 rounded-full`}>
                    <Icon className={item.text} size={28} />
                  </div>
                </div>

                {/* Title */}
                <h3 className={`text-xl font-semibold text-center mb-2 ${item.text}`}>
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm text-center">
                  {item.desc}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Page;