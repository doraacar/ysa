import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon',
      detail: '+90 (XXX) XXX XX XX',
      link: 'tel:+90XXXXXXXXXX',
    },
    {
      icon: Mail,
      title: 'E-posta',
      detail: 'info@ysacatering.com',
      link: 'mailto:info@ysacatering.com',
    },
    {
      icon: MapPin,
      title: 'Adres',
      detail: 'İstanbul, Türkiye',
      link: '#',
    },
    {
      icon: Clock,
      title: 'Çalışma Saatleri',
      detail: 'Pazartesi - Cumartesi: 08:00 - 20:00',
      link: '#',
    },
  ];

  return (
    <section id="cta" className="py-24 bg-cream relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gold rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gold rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-6xl text-charcoal mb-6">
            Bizimle İletişime Geçin
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="font-inter text-lg text-charcoal/70 max-w-3xl mx-auto leading-relaxed">
            Özel etkinliğiniz veya kurumsal ihtiyaçlarınız için ücretsiz teklif alın.
            Uzman ekibimiz size en uygun çözümü sunmak için hazır.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-sm shadow-xl p-10"
          >
            <h3 className="font-playfair text-3xl text-charcoal mb-8">
              Teklif Formu
            </h3>
            <form className="space-y-6">
              <div>
                <label className="block font-inter text-sm font-medium text-charcoal/70 mb-2">
                  Ad Soyad
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-charcoal/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-inter"
                  placeholder="Adınızı girin"
                />
              </div>
              <div>
                <label className="block font-inter text-sm font-medium text-charcoal/70 mb-2">
                  E-posta
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-charcoal/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-inter"
                  placeholder="ornek@email.com"
                />
              </div>
              <div>
                <label className="block font-inter text-sm font-medium text-charcoal/70 mb-2">
                  Telefon
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-charcoal/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-inter"
                  placeholder="+90 (XXX) XXX XX XX"
                />
              </div>
              <div>
                <label className="block font-inter text-sm font-medium text-charcoal/70 mb-2">
                  Hizmet Türü
                </label>
                <select className="w-full px-4 py-3 border border-charcoal/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-inter">
                  <option>Kurumsal Tabldot</option>
                  <option>Özel Davetler</option>
                  <option>Düğün & Organizasyon</option>
                  <option>Paket Yemek</option>
                </select>
              </div>
              <div>
                <label className="block font-inter text-sm font-medium text-charcoal/70 mb-2">
                  Mesajınız
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-charcoal/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-inter resize-none"
                  placeholder="Detayları bizimle paylaşın..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gold text-charcoal font-inter font-semibold rounded-sm hover:bg-gold/90 transition-all duration-300 hover:shadow-xl"
              >
                Teklif İsteyin
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="font-playfair text-3xl text-charcoal mb-8">
              İletişim Bilgileri
            </h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="flex items-start p-6 bg-white rounded-sm shadow-lg hover:shadow-xl transition-shadow duration-300 group"
                >
                  <info.icon className="w-10 h-10 text-gold mr-4 flex-shrink-0 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                  <div>
                    <h4 className="font-inter font-semibold text-charcoal mb-1">
                      {info.title}
                    </h4>
                    <p className="font-inter text-charcoal/70 text-sm">
                      {info.detail}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="bg-white rounded-sm shadow-xl p-8 mt-8">
              <h4 className="font-playfair text-2xl text-charcoal mb-4">
                Neden YSA Catering?
              </h4>
              <ul className="space-y-3">
                {[
                  'Tanju Gıda kalite garantisi',
                  'Profesyonel ve deneyimli ekip',
                  'Kişiye özel menü tasarımı',
                  'Zamanında ve kusursuz servis',
                  'Hijyen ve kalite sertifikaları',
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="font-inter text-charcoal/70 text-sm flex items-center before:content-['✓'] before:text-gold before:mr-3 before:font-bold"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
