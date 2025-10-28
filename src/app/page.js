import Image from "next/image";
 
 
import Navbar from "./components/Navbar";
import Hero from "./components/hero"; 
import Cards from "./components/cards";
import Classic from "./components/Classic";
import CustomAIDesign from "./components/Cutome";
import ArtboardSellers from "./components/avatar";
import Footer from "./components/footer";
 
 

export default function Home() {
  return (
     <div>
     
      <Navbar />
     <Hero />
     <Cards />
     <Classic />
     <CustomAIDesign />
     <ArtboardSellers />
     <Footer />
    
     </div>
  );
}
