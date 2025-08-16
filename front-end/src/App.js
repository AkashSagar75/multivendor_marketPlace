import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ProductProvider } from './Context/ProductContext';
import { CartProvider } from './Context/CartContext';

import { AuthProvider, useAuth } from './Context/authContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Shop from './components/Shop';
import UserLogin from './components/UserLogin';
import Footer from './components/Footer';
import Cartpage from './page/Cartpage';
import Timetable from './components/Timetable';
import SellerDashboard from './Seller/SellerDashboard';
import PrivateRoute from './PrivateRoute'; // Import PrivateRoute
import Viewproduct from './components/Viewproduct';
import Sellernavbar from './Seller/Sellernavber';
import SellerHome from './Seller/SellerHome';
import Addproduct from './Seller/Addproduct';
import ForgotPassword from './components/ForgotPassword';
import Product from './Seller/Product';
import Orders from './Seller/Orders'
import Return from './Seller/Return'
import Refund from './Seller/Refund'
import Profile from './Seller/Profile'
import Invoice from './Seller/Invoice';
import InvoiceList from './Seller/InvoiceList';
import Payments from './Seller/Payments'
import OutStandingPayment from './Seller/OutStandingPayment';
import Adminhome from './Admid/Adminhome';

function AppContent() {
  const { authState } = useAuth();
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const hindOnRoute = ['/ForgotPassword', '/UserLogin']


  const route = hindOnRoute.includes(location.pathname)
  console.log("route", route)

  return (
    <>
      {/* Navbar only for non-seller */}
      {!route && (authState.user?.role !== 'seller' && authState.user?.role !== 'admin' && <Navbar />)}



      <Routes>
        {/* Non-seller routes */}
        {authState.user?.role !== 'seller' && (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/Shop" element={<Shop />} />
            <Route path="/Cartpage" element={<Cartpage />} />
            <Route path="/Viewproduct/:id" element={<Viewproduct />} />
            <Route path="/UserLogin" element={<UserLogin />} />
            <Route path="/timetable" element={<Timetable />} />
            <Route path='/ForgotPassword' element={<ForgotPassword />} />

          </>
        )}

      </Routes>

      {/* Seller-only routes */}
      {authState.user?.role === 'seller' && (
        <>



          <div style={{ display: 'flex' }}>
            <SellerDashboard isOpen={isDrawerOpen} setIsOpen={setIsDrawerOpen} />

            <div style={{
              marginLeft: isDrawerOpen ? '200px' : '60px',
              transition: 'margin-left 0.3s ease',
              padding: '20px',
              width: '100%',
            }}>
              <Sellernavbar />


              <Routes>

                <Route path="/SellerHome" element={<SellerHome />} />
                <Route path='/Addproduct' element={<Addproduct />} />
                <Route path='/product' element={<Product />} />
                <Route path='/Orders' element={<Orders />} />
                <Route path="/Return" element={<Return />} />
                <Route path='/Refund' element={<Refund />} />
                <Route path='/Profile' element={<Profile />} />
                <Route path='/InvoiceList' element={<InvoiceList />} />
                <Route path='/Invoice' element={<Invoice />} />
                <Route path='/Payment' element={<Payments />} />
                <Route path='/OutStandingPayment' element={<OutStandingPayment />} />
              </Routes>

            </div>
          </div>
          </>

      )}
   {/*Admin*/ }
   {authState.user?.role=== 'admin' && (

    <>
     <div style={{ display: 'flex' }} >
   <h1>Admin</h1>

      <div style={{
              marginLeft: isDrawerOpen ? '200px' : '60px',
              transition: 'margin-left 0.3s ease',
              padding: '20px',
              width: '100%',
            }}>
                <Routes>

                  <Route path='/Adminhome' element={<Adminhome/>}/>
                </Routes>

            </div>
     </div>
    </>
   )}

{/* Footer only for non-sellers */}
      {!route && authState.user?.role !== 'seller' && authState.user?.role !== 'admin' && <Footer />}
    </>
  )
}
export default function App() {
  return (
<>
    <AuthProvider>
        <CartProvider>
          <ProductProvider>
            <Router>
              <AppContent />
            </Router>
          </ProductProvider>
        </CartProvider>
      </AuthProvider>
    </>
  );
}
