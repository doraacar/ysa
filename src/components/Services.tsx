import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, PartyPopper, Heart, Package } from 'lucide-react';

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    {
      icon: Building2,
      title: 'Kurumsal Tabldot',
      description: 'Ofisler ve iş yerleriniz için günlük öğle yemeği servisi. Dengeli, hijyenik ve lezzetli menülerle çalışanlarınızın verimliliğini artırın.',
      image: 'https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: PartyPopper,
      title: 'Özel Davetler',
      description: 'Kokteyl partileri, açılış organizasyonları ve özel etkinlikler için sofistike catering hizmetleri. Her detay sizin için özenle hazırlanır.',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Heart,
      title: 'Düğün & Organizasyon',
      description: 'Hayatınızın en özel anında yanınızdayız. Düğün, nişan ve özel günlerinizi unutulmaz kılacak menü seçenekleri ve kusursuz servis.',
      image: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Package,
      title: 'Paket Yemek',
      description: 'Toplantılar, seminerler ve eğitimler için pratik paket menü çözümleri. Hijyenik ambalaj ile taze ve lezzetli yemekler.',
      image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-6xl text-charcoal mb-6">
            Hizmetlerimiz
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="font-inter text-lg text-charcoal/70 max-w-3xl mx-auto leading-relaxed">
            İş dünyasından özel kutlamalara, her ihtiyaca uygun profesyonel catering çözümleri sunuyoruz.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-sm shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent opacity-90"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <service.icon className="w-12 h-12 text-gold mb-4" strokeWidth={1.5} />
                <h3 className="font-playfair text-3xl text-cream mb-4">
                  {service.title}
                </h3>
                <p className="font-inter text-cream/90 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="absolute top-6 right-6 w-16 h-16 border-2 border-gold/40 rounded-full flex items-center justify-center group-hover:border-gold group-hover:scale-110 transition-all duration-300">
                <span className="font-inter text-cream text-sm">0{index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
