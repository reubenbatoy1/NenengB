import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BestSellers from './components/BestSellers';
import CollapsibleMenu from './components/CollapsibleMenu';
import AboutUs from './components/AboutUs';
import MapSection from './components/MapSection';
import OrderCTA from './components/OrderCTA';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BestSellers />
      <CollapsibleMenu />
      <AboutUs />

      {/* Gallery section placeholder so anchor works */}
      <section id="gallery" style={{ minHeight: '120px', background: '#f3ebe0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ fontFamily: 'Playfair Display, serif', color: '#5a3d24', fontSize: '1.2rem' }}>Gallery section coming soon</p>
      </section>

      <MapSection />
      <OrderCTA />
    </main>
  );
}
