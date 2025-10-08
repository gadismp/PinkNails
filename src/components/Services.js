import React from 'react';
import { Star, Scissors, ShoppingBag, Smartphone, Heart } from 'lucide-react';

const Services = ({ userStatus }) => {
  const premiumFeatures = [
    "Custom Design Sesuai Keinginan",
    "Koleksi Fake Nails Eksklusif",
    "Konsultasi Style & Warna",
    "Prioritas Layanan WhatsApp"
  ];

  const services = [
    {
      icon: <Scissors className="h-10 w-10 text-pink-500" />,
      title: 'Custom Nail Design',
      description: 'Bisa request desain kuku sesuai selera kamu, dari elegan, simple, sampai glamour.',
      isPremium: true,
      features: premiumFeatures
    },
    {
      icon: <ShoppingBag className="h-10 w-10 text-pink-500" />,
      title: 'Ready to Wear Nails',
      description: 'Langsung pilih koleksi fake nails cantik di toko kami dengan berbagai ukuran & style.',
      isPremium: false
    },
    {
      icon: <Smartphone className="h-10 w-10 text-pink-500" />,
      title: 'Order via WhatsApp',
      description: 'Pesan lebih mudah lewat WhatsApp, tanya stok atau konsultasi langsung.',
      isPremium: false
    },
    {
      icon: <Heart className="h-10 w-10 text-pink-500" />,
      title: 'Pink Nails Care',
      description: 'Tips merawat kuku palsu agar lebih awet & tetap cantik dipakai.',
      isPremium: false
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-pink-50 to-pink-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Layanan Pink Nails</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-pink-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Kami hadir untuk bikin kuku kamu lebih cantik, praktis, dan sesuai gaya kamu.
          </p>
          <p className="mt-4 text-lg">
            Status Member:{" "}
            <span
              className={`font-bold ${
                userStatus === "premium" ? "text-yellow-500" : "text-pink-500"
              }`}
            >
              {userStatus.toUpperCase()}
            </span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-slideUp group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>

              {service.isPremium ? (
                userStatus === "premium" ? (
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-600">
                        <Star className="h-4 w-4 text-pink-400 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 text-sm">
                    🔒 Upgrade ke premium untuk dapat fitur eksklusif
                  </p>
                )
              ) : (
                userStatus !== "premium" && null
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
