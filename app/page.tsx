import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Presentation from "./components/Presentation";
import Services from "./components/Services";
import Evolution from "./components/Evolution";
import Transition from "./components/Transition";
import AfricaStrategy from "./components/AfricaStrategy";
import SWOT from "./components/SWOT";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Presentation />
      <Services />
      <Evolution />
      <Transition />
      <AfricaStrategy />
      <SWOT />
      <Contact />

      {/* Footer Section */}
      <footer className="py-12 border-t border-white/10 bg-black">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img src="/logo.jpg" alt="KARIBO Logo" className="w-8 h-8 rounded-lg object-cover" />
            <span className="text-lg font-bold tracking-tighter">KARIBO <span className="text-primary">Services</span></span>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} KARIBO Services. Tous droits réservés.
            <br />
            Antananarivo, Madagascar.
          </p>
        </div>
      </footer>
    </main>
  );
}
