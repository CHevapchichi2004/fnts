import React, { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Route, Routes } from "react-router";
import { Cart } from '../pages/cart/ui/Cart';
import { MainLayout } from './layouts/main/main.layout';
import { HomePage } from '../pages/home/ui/HomePage';
import { CatalogPage } from '../pages/catalog/CatalogPage';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../shared/api/client/query-client';
import { ProductPage } from '../pages/product/ui/ProductPage';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<MainLayout children={<HomePage />} />} />
          <Route path='/cart' element={<MainLayout children={<Cart />} />} />
          <Route path='/catalog' element={<MainLayout children={<CatalogPage />} />} />
          <Route path='/product/:id' element={<MainLayout children={<ProductPage />} />} />
          <Route path='*' element={<div>not found</div>} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>

  );
}

export default App;
