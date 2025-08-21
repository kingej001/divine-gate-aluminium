import logo from './logo.svg';
import './App.css';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import AboutSection from './components/AboutSection/AboutSection';
import IndustriesSection from './components/IndustriesSection/IndustriesSection';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="App">
      <header className="App-header">
       <Header />
       <HeroSection/>
       <AboutSection />
       <IndustriesSection />
       <WhyChooseUs/>
       <Footer />
      </header>
    </div>
  );
}

export default App;
