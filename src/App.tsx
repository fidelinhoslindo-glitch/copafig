/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ToastProvider } from './components/Toast';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { useAuthStore } from './store/auth';
import { ProductDetails } from './pages/ProductDetails';
import { About } from './pages/About';
import { Profile } from './pages/Profile';
import { Checkout } from './pages/Checkout';
import { BuildKit } from './pages/BuildKit';
import { Admin } from './pages/Admin';
import { NotFound } from './pages/NotFound';
import { FAQ } from './pages/FAQ';
import { doc, getDocFromServer } from 'firebase/firestore';
import { db } from './firebase';

function App() {
  const { initAuth } = useAuthStore();

  useEffect(() => {
    initAuth();
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error('Please check your Firebase configuration.');
        }
      }
    }
    testConnection();
  }, [initAuth]);

  return (
    <Router>
      <ToastProvider>
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 font-sans text-gray-900 dark:text-white transition-colors duration-300">
          <Routes>
            {/* Auth Routes (No Header/Footer) */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<Admin />} />

            {/* Main Routes */}
            <Route path="*" element={
              <>
                <Header />
                <CartDrawer />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/build-kit" element={<BuildKit />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </ToastProvider>
    </Router>
  );
}

export default App;
