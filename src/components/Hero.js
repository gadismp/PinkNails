import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 flex items-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200 rounded-full opacity-50 -translate-x-1/4 -translate-y-1/4"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-200 rounded-full opacity-50 translate-x-1/4 translate-y-1/4"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 animate-slideUp">
          Kecantikan Sempurna,
          <br />
          <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
            Dalam Genggaman Anda
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto animate-slideUp" style={{ animationDelay: '300ms' }}>
          Temukan koleksi kuku palsu premium yang dirancang untuk membuatmu tampil percaya diri dan menawan di setiap saat.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slideUp" style={{ animationDelay: '600ms' }}>
          <button
            onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center group"
          >
            Lihat Katalog
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white border-2 border-pink-200 text-pink-500 rounded-full font-semibold hover:bg-pink-50 transition-all duration-300"
          >
            Hubungi Kami
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;