import { useState } from 'react';
import LayoutBuilder from './components/LayoutBuilder';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage'; 

import CardList from './components/CardList'; 
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import logo from './images/logo.png';
import './App.css';



function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

function App() {
  

  return (
    <>

      <Navbar />

      <HomePage />


    
      <LayoutBuilder />

      <CardList />

      <Newsletter />

      <Footer />


      


    </>
  )
}



export default App
