import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import EditorialGrid from './components/EditorialGrid';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="w-full">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <EditorialGrid />
      <Contact />
      <Footer />
    </main>
  );
}