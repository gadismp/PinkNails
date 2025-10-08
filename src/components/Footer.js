import React from "react";
import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const hour = new Date().getHours();
  const isOpen = hour >= 9 && hour < 17;

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo & Deskripsi */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-pink-400 animate-pulse" />
              <span className="text-2xl font-bold">PinkNails</span>
            </div>
            <p className="text-gray-400">
              Menghadirkan solusi untuk masalah perkukuanmu tsayyyy
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Jam Operasional</h4>
            <div className="space-y-2 text-gray-400">
              <p>Status: {isOpen ? "🟢 Open" : "🔴 Closed"}</p>
              <p>Jam Buka: 9 AM - 5 PM</p>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Kontak</h4>
            <div className="space-y-2 text-gray-400">
              <p>📍 Jember, Indonesia</p>
              <p>📞 +62 812-3456-7890</p>
              <p>✉️ hello@pinknails.com</p>
            </div>
          </div>
        </div>

        {/* Footer bawah */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} PinkNails. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
