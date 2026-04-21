import { useEffect, useState } from 'react';
import Preloader from './components/Preloader/Preloader';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Problem from './components/Problem/Problem';
import About from './components/About/About';
import Services from './components/Services/Services';
//import Portfolio from './components/Portfolio/Portfolio';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading && <Preloader />}
      
      <div className={`app ${isLoading ? 'loading' : ''}`}>
        <Navbar />
        <main>
          <Hero />
          <Problem />
          <About />
          <Services />
          {/* <Portfolio /> */}
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;