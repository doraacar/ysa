import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: Award,
      title: 'Kalite Güvencesi',
      description: 'Tanju Gıda\'nın 20 yıllık tecrübesi',
    },
    {
      icon: Users,
      title: 'Profesyonel Ekip',
      description: 'Uzman aşçı ve servis kadrosu',
    },
    {
      icon: Clock,
      title: 'Zamanında Teslimat',
      description: 'Her zaman güvenilir ve dakik',
    },
    {
      icon: Heart,
      title: 'Özenli Sunum',
      description: 'Her detayda mükemmellik',
    },
  ];

  return (
    <section id="about" className="py-24 bg-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-6xl text-charcoal mb-6">
            YSA Catering Hakkında
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="font-inter text-lg text-charcoal/70 max-w-3xl mx-auto leading-relaxed">
            YSA Catering, Tanju Gıda'nın köklü geleneğini modern catering anlayışıyla buluşturuyor.
            Kurumsal etkinliklerden özel davetlere, her organizasyonda kusursuz lezzet deneyimi sunuyoruz.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 rounded-sm overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="YSA Catering"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <h3 className="font-playfair text-3xl text-charcoal mb-6">
              Tanju Gıda Güvencesiyle
            </h3>
            <p className="font-inter text-charcoal/70 mb-6 leading-relaxed">
              1995 yılından bu yana gıda sektöründe faaliyet gösteren Tanju Gıda'nın
              deneyimi ve kalite anlayışı, YSA Catering'in temelini oluşturuyor.
            </p>
            <p className="font-inter text-charcoal/70 leading-relaxed">
              Her bir lezzet, özenle seçilmiş malzemeler ve uzman ellerle hazırlanıyor.
              Kurumsal iş dünyasından özel kutlamalara kadar geniş yelpazede hizmet sunuyoruz.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="text-center p-8 bg-white rounded-sm shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <feature.icon className="w-12 h-12 text-gold mx-auto mb-4" strokeWidth={1.5} />
              <h4 className="font-playfair text-xl text-charcoal mb-3">
                {feature.title}
              </h4>
              <p className="font-inter text-charcoal/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
