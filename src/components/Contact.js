import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      alert('Terima kasih! Pesan kamu sudah terkirim ke Pink Nails 💅✨');
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Mohon lengkapi semua field!');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Hubungi Pink Nails</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-pink-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Punya pertanyaan, mau order custom, atau sekadar konsultasi desain kuku?
            Kami siap bantu ✨
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info Kontak */}
          <div className="animate-slideLeft">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Informasi Kontak</h3>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-pink-100 p-3 rounded-full">
                  <Phone className="h-6 w-6 text-pink-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">WhatsApp</h4>
                  <p className="text-gray-600">+62 812-3456-7890</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-pink-100 p-3 rounded-full">
                  <Mail className="h-6 w-6 text-pink-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Email</h4>
                  <p className="text-gray-600">hello@pinknails.id</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-pink-100 p-3 rounded-full">
                  <MapPin className="h-6 w-6 text-pink-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Toko Offline</h4>
                  <p className="text-gray-600">Jl. Mawar No. 123, Jakarta, Indonesia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Pesan */}
          <div className="animate-slideRight">
            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Nama Kamu"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-4 border-2 border-pink-200 rounded-lg focus:border-pink-400 focus:outline-none transition-colors duration-300"
                />
              </div>
              
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Kamu"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-4 border-2 border-pink-200 rounded-lg focus:border-pink-400 focus:outline-none transition-colors duration-300"
                />
              </div>
              
              <div>
                <textarea
                  name="message"
                  placeholder="Tulis pesanmu di sini..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full p-4 border-2 border-pink-200 rounded-lg focus:border-pink-400 focus:outline-none transition-colors duration-300"
                ></textarea>
              </div>
              
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-pink-400 to-pink-500 text-white py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Kirim Pesan 💌
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
