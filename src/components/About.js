import React from 'react';
import { Users, CheckCircle, Award, Palette, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '500+', label: 'Pelanggan Puas', icon: <Heart className="h-8 w-8 mx-auto text-pink-500" /> },
    { number: '1000+', label: 'Produk Terjual', icon: <Palette className="h-8 w-8 mx-auto text-pink-500" /> },
    { number: '3+', label: 'Tahun Berpengalaman', icon: <Award className="h-8 w-8 mx-auto text-pink-500" /> },
    { number: '24/7', label: 'Customer Support', icon: <Users className="h-8 w-8 mx-auto text-pink-500" /> }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Tentang PinkNails</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kami percaya setiap wanita berhak tampil cantik dengan mudah dan praktis.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="animate-slideLeft">
            <h3 className="text-3xl font-semibold text-gray-800 mb-6">
              Anggun & Percaya Diri Setiap Hari
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              PinkNails hadir untuk Anda yang ingin tampil menawan dengan cara yang praktis. Kami menyediakan berbagai pilihan <span className="font-semibold text-pink-600">kuku palsu premium</span> dengan desain unik, elegan, dan tentunya nyaman dipakai.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Setiap produk kami dibuat dengan detail dan kualitas terbaik, agar kuku Anda selalu terlihat sempurna di setiap kesempatan.
            </p>
            <div className="flex items-center space-x-4 bg-pink-50 p-4 rounded-lg">
              <CheckCircle className="h-8 w-8 text-pink-500 flex-shrink-0" />
              <span className="text-gray-700 font-medium">Kualitas Premium, Aman, dan Mudah Digunakan</span>
            </div>
          </div>
          
          <div className="animate-slideRight">
            <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-8 rounded-xl">
              <Users className="h-12 w-12 text-pink-500 mb-4" />
              <h4 className="text-2xl font-semibold text-gray-800 mb-4">Dibuat oleh Tim Kreatif</h4>
              <p className="text-gray-600 leading-relaxed">
                Didukung oleh tim desainer nail art yang selalu berinovasi untuk menciptakan koleksi kuku palsu yang trendy, cantik, dan up-to-date.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-6 bg-gray-50 rounded-xl border border-gray-100 hover:border-pink-200 hover:bg-white hover:-translate-y-2 transition-all duration-300"
            >
              {stat.icon}
              <div className="text-3xl font-bold text-pink-500 mt-3 mb-1">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;