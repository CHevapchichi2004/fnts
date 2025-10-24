import React, { useState, useEffect } from 'react';
import logo from './logo.svg';
import './App.css';
import Header from './components/Header/Header';
import Intro from './components/Intro/Intro';
import Model from './components/Model/Model';
import AboutUse from './components/AboutUse/AboutUse';
import Catalog from './components/Catalog/Catalog';
import Cart from './components/Cart/Cart';
import ProductPage from './components/ProductPage/ProductPage';
import Footer from './components/Footer/Footer';
import Burger from './components/burger/Burger';

function App() {
  const [show, setShow] = useState<boolean>(false);
  

  const getCurrentPageFromUrl = () => {
    const path = window.location.pathname;
    if (path === '/cart') return 'cart';
    if (path === '/product') return 'product';
    return 'home';
  };
  
  const [currentPage, setCurrentPage] = useState<string>(getCurrentPageFromUrl());


  const changePage = (page: string) => {
    setCurrentPage(page);
    if (page === 'cart') {
      window.history.pushState({}, '', '/cart');
    } else if (page === 'product') {
      window.history.pushState({}, '', '/product');
    } else {
      window.history.pushState({}, '', '/');
    }
  };


  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getCurrentPageFromUrl());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);


  useEffect(() => {
    if (currentPage === 'cart') {
      document.body.classList.add('cart-page-active');
    } else {
      document.body.classList.remove('cart-page-active');
    }
    
    return () => {
      document.body.classList.remove('cart-page-active');
    };
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'cart':
        return <Cart onBack={() => changePage('home')} />;
      case 'product':
        return <ProductPage onBack={() => changePage('home')} />;
      case 'home':
      default:
        return (
          <>
            <Intro />
            <Model />
            <AboutUse />
            <Catalog setCurrentPage={changePage} />
          </>
        );
    }
  };

  return (
    <>
      <div className="App">
        <Header show={show} setShow={setShow} currentPage={currentPage} setCurrentPage={changePage} />
        <main>
          {renderPage()}
        </main>
        <Footer />
      </div>

      <Burger show={show} setShow={setShow} />
    </>
  );
}

export default App;
