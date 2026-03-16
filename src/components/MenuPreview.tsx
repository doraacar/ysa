import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function MenuPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const menuItems = [
    {
      title: 'Ana Yemekler',
      items: ['Izgara Somon', 'Kuzu Tandır', 'Mantarlı Risotto'],
      image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Mezeler',
      items: ['Özel Karışık Meze', 'Deniz Mahsülleri', 'Izgara Sebzeler'],
      image: 'https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Salatalar',
      items: ['Mevsim Salatası', 'Akdeniz Salatası', 'Quinoa Salata'],
      image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Tatlılar',
      items: ['Tiramisu', 'Cheesecake', 'Baklava Çeşitleri'],
      image: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Kahvaltı',
      items: ['Serpme Kahvaltı', 'Açık Büfe', 'Organik Seçenekler'],
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Kokteyl',
      items: ['Canapé', 'Mini Burger', 'Sushi Çeşitleri'],
      image: 'https://images.pexels.com/photos/1055270/pexels-photo-1055270.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section id="menu" className="py-24 bg-charcoal" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-6xl text-cream mb-6">
            Menü Örnekleri
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="font-inter text-lg text-cream/70 max-w-3xl mx-auto leading-relaxed">
            Zengin menü seçeneklerimizden sadece birkaç örnek. Her organizasyon için özel menüler hazırlayabiliriz.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-sm bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent"></div>
              </div>

              <div className="relative p-6 border-t border-gold/20">
                <h3 className="font-playfair text-2xl text-cream mb-4 group-hover:text-gold transition-colors duration-300">
                  {item.title}
                </h3>
                <ul className="space-y-2">
                  {item.items.map((menuItem, idx) => (
                    <li
                      key={idx}
                      className="font-inter text-cream/70 text-sm flex items-center before:content-['•'] before:text-gold before:mr-2"
                    >
                      {menuItem}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gold/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-gold group-hover:scale-110 transition-all duration-300">
                <span className="font-inter text-cream text-xs font-semibold">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="font-inter text-cream/60 mb-6">
            İhtiyacınıza özel menü seçenekleri için bizimle iletişime geçin
          </p>
          <a
            href="#cta"
            className="inline-block px-8 py-3 border-2 border-gold text-gold font-inter font-semibold rounded-sm hover:bg-gold hover:text-charcoal transition-all duration-300"
          >
            Detaylı Menü İsteyin
          </a>
        </motion.div>
      </div>
    </section>
  );
}
