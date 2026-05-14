import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

function Page() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4 font-[family-name:var(--font-playfair)]">
          Contact Us
        </h2>

        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We’re here to help you plan your perfect Nepal journey. Reach out anytime.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* LEFT - CONTACT INFO */}

          <div className="space-y-6">

            {/* ADDRESS */}
            <div className="bg-sky-50 p-6 rounded-2xl flex gap-4 items-start shadow-sm hover:shadow-md transition">
              <MapPin className="text-sky-600" />
              <div>
                <h3 className="font-semibold text-sky-800">Address</h3>
                <p className="text-sky-700 text-sm">
                  Thamel, Kathmandu, Nepal
                </p>
              </div>
            </div>

            {/* PHONE */}
            <div className="bg-emerald-50 p-6 rounded-2xl flex gap-4 items-start shadow-sm hover:shadow-md transition">
              <Phone className="text-emerald-600" />
              <div>
                <h3 className="font-semibold text-emerald-800">Phone</h3>
                <p className="text-emerald-700 text-sm">
                  +977-9821212101<br />
                  +977-9810121212
                </p>
              </div>
            </div>

            {/* EMAIL */}
            <div className="bg-orange-50 p-6 rounded-2xl flex gap-4 items-start shadow-sm hover:shadow-md transition">
              <Mail className="text-orange-500" />
              <div>
                <h3 className="font-semibold text-orange-800">Email</h3>
                <p className="text-orange-700 text-sm">
                  info@nepalwanders.com
                </p>
              </div>
            </div>

            {/* HOURS */}
            <div className="bg-purple-50 p-6 rounded-2xl flex gap-4 items-start shadow-sm hover:shadow-md transition">
              <Clock className="text-purple-600" />
              <div>
                <h3 className="font-semibold text-purple-800">Working Hours</h3>
                <p className="text-purple-700 text-sm">
                  24/7 Support Available
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT - FORM */}

          <div className="bg-emerald-50 p-8 rounded-2xl shadow-md">

            <h3 className="text-2xl font-semibold mb-6 text-emerald-900">
              Send Message
            </h3>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 bg-white border border-emerald-100 rounded-xl outline-none focus:ring-2 focus:ring-emerald-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 bg-white border border-emerald-100 rounded-xl outline-none focus:ring-2 focus:ring-emerald-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-3 bg-white border border-emerald-100 rounded-xl outline-none focus:ring-2 focus:ring-emerald-400"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-3 bg-white border border-emerald-100 rounded-xl outline-none focus:ring-2 focus:ring-emerald-400"
              ></textarea>

              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-medium transition">
                Send Message
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Page;