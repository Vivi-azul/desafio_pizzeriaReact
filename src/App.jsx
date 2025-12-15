import { useState } from 'react'
import { Routes, Route, Link } from "react-router-dom";
import Home from './components/pages/Home';
// import Header from './components/Header';
import Login from './components/pages/Login';
import Register from './components/pages/Register';
import NotFound from './components/pages/NotFound';
import Profile from './components/pages/Profile';
import Navbar from './components/Navbar';
import Cart from './components/pages/Cart';
import CardPizza from './components/CardPizza';
import Pizza from './components/pages/Pizzas';
import { pizzaCart } from './components/PizzaCart';
import Gallery from "./components/Gallery";
import Footer from './components/Footer';
import './App.css'

function App() {

  //  const userToken = null;
  //  const carritoTotal = 25000;

  return (
    <>
      <Home/>
      {/* <Header/> */}
     
      <Home pizzas={pizzaCart} />
       <Pizza/>

      <Routes>

        <Route path="/" element={<Home/>} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/pizza/p001" element={<Pizza />} />
        <Route path="/Profile" element={<profile />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
        
      </Routes>

      <Footer/>
    </>
  );
}

export default App
