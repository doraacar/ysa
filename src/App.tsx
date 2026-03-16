import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import MenuPreview from './components/MenuPreview';
import CTA from './components/CTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="font-inter">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <MenuPreview />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
