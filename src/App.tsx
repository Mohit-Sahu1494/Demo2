import { About } from './components/About';
import { BookingBand } from './components/BookingBand';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Looks } from './components/Looks';
import { Navbar } from './components/Navbar';
import { ServicesStrip } from './components/ServicesStrip';
import { Stories } from './components/Stories';

export function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-cream text-ink">
      <Navbar />
      <main>
        <Hero />
        <ServicesStrip />
        <About />
        <Looks />
        <Stories />
        <BookingBand />
      </main>
      <Footer />
    </div>
  );
}

export default App;
