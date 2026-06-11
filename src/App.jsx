import Nav from './components/Nav';
import Hero from './components/Hero';
import LeftRug from './components/LeftRug';
import RightRug from './components/RightRug';
import CartToast from './components/CartToast';
import CartDrawer from './components/CartDrawer';
import Heritage from './components/Heritage';
import Collections from './components/Collections';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Nav />
      <CartToast />
      <LeftRug />
      <RightRug />
      <Hero />
      <CartDrawer />
      <Heritage />
      <Collections />
      <WhyUs />
      <Process />
      <Contact />
      <Footer />
    </>
  );
}
