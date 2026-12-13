import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Fleet from './components/Fleet';
import Clients from './components/Clients';
import WhyUs from './components/WhyUs';
import Documentation from './components/Documentation';
import About from './components/About';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />

      {/* Qué hacemos y con qué */}
      <Services />
      <Fleet />

      {/* Confianza */}
      <Clients />
      <WhyUs />
      <Documentation />
      <About />

      <Footer />
      <WhatsAppBtn />
    </div>
  );
}

export default App;
