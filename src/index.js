import React from 'react';
import ReactDOM from 'react-dom/client';
import { Navbar, Footer } from './Pages/Layout';
import { Home } from './Pages/home';
import { Products } from './Pages/products';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
        </Routes>

        <Footer />
      </BrowserRouter>



    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


