import React from 'react';
import Hero from './Hero';
import Promises from './Promises';
import SocialWork from './SocialWork';
import Profile from './Profile';
import Footer from './Footer';
import ContactUs from './ContactUs';


const Home = () => {
  return (
    
    <div className=' bg-stone-800'>
      <Hero />
      <Profile />
      <Promises />
      <SocialWork />
      <ContactUs />
      <Footer />
      

    </div>
    
  );
}

export default Home;