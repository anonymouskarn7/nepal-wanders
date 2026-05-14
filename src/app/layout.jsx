import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";

import "./globals.css";
import Image from "next/image";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nepal Wanders",
  description: "Travel Nepal with Nepal Wanders",
};

export default function RootLayout({ children }) {
  return (
    <html
  lang="en"
  className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
>
      <body className="min-h-full flex flex-col">

        {/* HEADER */}
        <header className="bg-green-800 py-5">
          <div className="flex items-center justify-center gap-4 px-4">

            <Image
              src="/images/logo.png"
              alt="Nepal Wanders Logo"
              width={60}
              height={60}
              className="object-contain shrink-0"
            />

            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white font-[family-name:var(--font-playfair)]">
              Nepal Wanders
            </h1>

          </div>
        </header>

        {/* NAV */}
        <nav className="bg-amber-50 text-green-600 py-4 px-4 flex flex-wrap items-center justify-center gap-6 md:gap-12 lg:gap-20">
          <Link href="/" className="hover:text-green-800 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-green-800 transition-colors">About</Link>
          <Link href="/destination" className="hover:text-green-800 transition-colors">Destination</Link>
          <Link href="/travelguide" className="hover:text-green-800 transition-colors">Travel Guide</Link>
          <Link href="/contact" className="hover:text-green-800 transition-colors">Contact</Link>
        </nav>

        {/* PAGE CONTENT */}
        {children}

        {/* FOOTER */}
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 px-6 md:px-12 lg:px-20">

          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

            {/* BRAND */}
            <div>

              {/* LOGO + NAME */}
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/images/logo.png"
                  alt="Nepal Wanders Logo"
                  width={45}
                  height={45}
                  className="object-contain"
                />

                <h2 className="text-xl font-bold text-white">
                  Nepal Wanders
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-gray-400">
                Discover Nepal’s beauty with unforgettable journeys across Himalayas,
                heritage cities, and hidden valleys.
              </p>

              <div className="flex items-center gap-2 mt-4 text-emerald-400">
                <span className="text-sm">Explore • Experience • Wander</span>
              </div>

            </div>

           <div>
  <h3 className="text-white font-semibold mb-4">Quick Links</h3>

  <ul className="space-y-2 text-sm">

    <li>
      <Link href="/" className="hover:text-white transition">
        Home
      </Link>
    </li>

    <li>
      <Link href="/about" className="hover:text-white transition">
        About
      </Link>
    </li>

    <li>
      <Link href="/destination" className="hover:text-white transition">
        Destinations
      </Link>
    </li>

    <li>
      <Link href="/travelguide" className="hover:text-white transition">
        Travel Guide
      </Link>
    </li>

    <li>
      <Link href="/contact" className="hover:text-white transition">
        Contact
      </Link>
    </li>

  </ul>
</div>

            {/* CONTACT */}
            <div>
              <h3 className="text-white font-semibold mb-4">Contact</h3>

              <div className="space-y-3 text-sm">

                <div>📍 Kathmandu, Nepal</div>
                <div>📞 +977 9800000000</div>
                <div>✉️ info@nepalwanders.com</div>

              </div>
            </div>

          </div>

          {/* BOTTOM BAR */}
          <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Nepal Wanders. All rights reserved.
          </div>

        </footer>

      </body>
    </html>
  );
}