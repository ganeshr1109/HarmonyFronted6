import React from 'react';
import VoltageSelector from '../Components/voltageSelector';
import Slide from '../Components/Slide';
import Product from './Product';
import Submail from '../Components/Submail';
import Registration from '../Components/Registration';
import Footer from '../Footer';
const Home = () => {
  return (
    <>
       
        <Slide />
   
       <VoltageSelector  />

      <div className="content-margins grey" style={{ marginTop: '-217px' }}>
        <Product source="home" />
        
      </div>
       
      <Submail/>
    <Footer/>
     
    </>
  );
};

export default Home;
