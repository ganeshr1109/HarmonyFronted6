import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from './Header';


import './App.css';
import './css/bootstrap.min.css';
import './css/bootstrap.extension.css';
import './css/style.css';
import './css/swiper.css';
import './css/sumoselect.css';
import './css/font-awesome.min.css';

import About from './pages/About';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Description from './Components/Description';
import Registration from './Components/Registration';
import Cart from './Cart'; // ✅ make sure this import exists
import Login from './Components/Login';
import Register from './Components/Registration';
import Profile from './Components/Profile';
import ForgetPassword from './Components/ForgetPassword';
import ResetPassword from './Components/ResetPassword';
import Privacy from './Components/Privacy';
import RefundPolicy from './Components/RefundPolicy';
import TandP from './Components/TandP';
import OrderConfirmationModal from './Components/OrderConfirmationModal';
import OrderSuccess from './Components/OrderSuccess';

function App() {
  
  return (
    <div className="container-fluid" style={{ paddingLeft: "0px", paddingRight: "0px" }}>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/description/:id" element={<Description />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} /> 
        <Route path="/login" element={<Login />} />
         <Route path="/registration" element={<Register />} />
         <Route path="/forget-password" element={<ForgetPassword />} />
         <Route path="/reset-password" element={<ResetPassword />} />
         
         <Route path="/profile" element={<Profile />} />
         <Route path="/Privacy" element={<Privacy/>}/>
         <Route path="/RefundPolicy" element={<RefundPolicy/>}/>
        <Route path="/TandP" element={<TandP/>}/>
        <Route path="/order-confirmation" element={<OrderConfirmationModal/>}/>
        <Route path="/order-success" element={<OrderSuccess />} />

        {/*  <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/profile" element={<Profile />} />*/}
    </Routes>
       {/*<Footer /> */}
      
    </div>
  );
}

export default App;
