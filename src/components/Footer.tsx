import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = {
    company: [
      { name: 'Hakkımızda', href: '#about' },
      { name: 'Hizmetlerimiz', href: '#services' },
      { name: 'Menüler', href: '#menu' },
      { name: 'İletişim', href: '#cta' },
    ],
    services: [
      { name: 'Kurumsal Tabldot', href: '#services' },
      { name: 'Özel Davetler', href: '#services' },
      { name: 'Düğün & Organizasyon', href: '#services' },
      { name: 'Paket Yemek', href: '#services' },
    ],
    legal: [
      { name: 'Gizlilik Politikası', href: '#' },
      { name: 'Kullanım Koşulları', href: '#' },
      { name: 'KVKK', href: '#' },
      { name: 'Çerez Politikası', href: '#' },
    ],
  };

  const socialMedia = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-playfair text-3xl text-gold mb-6">
              YSA CATERING
            </h3>
            <p className="font-inter text-sm text-cream/70 mb-6 leading-relaxed">
              Tanju Gıda güvencesiyle profesyonel catering çözümleri.
              Lezzeti kurumsallıkla harmanlıyoruz.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:info@ysacatering.com"
                className="flex items-center text-sm text-cream/70 hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4 mr-2" />
                info@ysacatering.com
              </a>
              <a
                href="tel:+90XXXXXXXXXX"
                className="flex items-center text-sm text-cream/70 hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                +90 (XXX) XXX XX XX
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-inter font-semibold text-cream mb-6">
              Kurumsal
            </h4>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="font-inter text-sm text-cream/70 hover:text-gold transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-inter font-semibold text-cream mb-6">
              Hizmetler
            </h4>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="font-inter text-sm text-cream/70 hover:text-gold transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-inter font-semibold text-cream mb-6">
              Yasal
            </h4>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="font-inter text-sm text-cream/70 hover:text-gold transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="font-inter text-sm text-cream/60 mb-1">
                © {currentYear} <span className="text-gold font-semibold">TANJU GIDA</span>. Tüm hakları saklıdır.
              </p>
              <p className="font-inter text-xs text-cream/40">
                YSA Catering, Tanju Gıda bünyesinde faaliyet göstermektedir.
              </p>
            </div>

            <div className="flex space-x-4">
              {socialMedia.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-cream/5 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
