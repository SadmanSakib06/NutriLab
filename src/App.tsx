import Header from './components/Header';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;