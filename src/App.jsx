import React from 'react';
import "./App.css";
import Navbar from './Layout/Navbar';
import Home from './Component/Home';
import About from './Component/About';
import Work from './Component/Work';
import Testimonial from './Component/Testomonial';
import Contact from './Component/Contact';
import Footer from './Layout/Footer';




const App = () => {
  return (
    <div className='w-[1728px] h-[5850px] bg-[#F6F6F6] mx-auto'>
     
     <main>
       <Home/>
       <About/>
       <Work/>
       <Testimonial/>
       <Contact/>
     </main>

     <Footer/>
    </div>
  );
};

export default App;