// App.js
import { Header } from "./sections/Header";
import { About } from "./sections/About";
import { Hero } from "./sections/Hero";
import { Portfolio } from "./sections/Portfolio";
import { Clients } from "./sections/Clients";
import { Reviews } from "./sections/Reviews";
import { Offer } from "./sections/Offer";
import { Cta } from "./sections/Cta";
import { Footer } from "./sections/Footer";
export default function App() {
  return (
    <>
      <Hero />  
      <About />  
      <Clients />  
      <Header />  
      <Offer />  
      <Portfolio />  
      <Reviews />  
      <Cta />  
      <Footer />  
    </>
  );  
}
