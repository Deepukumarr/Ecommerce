// import React, { useEffect, useState } from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import Home from './pages/Home'
// import Products from './pages/Products'
// import About from './pages/About'
// import Contact from './pages/Contact'
// import Cart from './pages/Cart'
// import Navbar from './components/Navbar'
// import axios from 'axios'
// import Footer from './components/Footer'
// import SingleProduct from './pages/SingleProduct'
// import CategoryProduct from './pages/CategoryProduct'
// import { useCart } from './context/CartContext'
// import ProtectedRoute from './components/ProtectedRoute'

// const App = () => {
//   const [location, setLocation] = useState()
//   const [openDropdown, setOpenDropdown] = useState(false)
//   const { cartItem } = useCart() // ✅ ONLY THIS

//   const getLocation = async () => {
//     navigator.geolocation.getCurrentPosition(async pos => {
//       const { latitude, longitude } = pos.coords
//       const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`

//       try {
//         const res = await axios.get(url)
//         setLocation(res.data.address)
//         setOpenDropdown(false)
//       } catch (error) {
//         console.log(error)
//       }
//     })
//   }

//   useEffect(() => {
//     getLocation()
//   }, [])

//   return (
//     <BrowserRouter>
//       <Navbar
//         location={location}
//         getLocation={getLocation}
//         openDropdown={openDropdown}
//         setOpenDropdown={setOpenDropdown}
//       />

//       <Routes>
//         <Route path='/' element={<Home />} />
//         <Route path='/products' element={<Products />} />
//         <Route path='/products/:id' element={<SingleProduct />} />
//         <Route path='/category/:category' element={<CategoryProduct />} />
//         <Route path='/about' element={<About />} />
//         <Route path='/contact' element={<Contact />} />
//         <Route
//           path='/cart'
//           element={
//             <ProtectedRoute>
//               <Cart location={location} getLocation={getLocation} />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>

//       <Footer />
//     </BrowserRouter>
//   )
// }

// export default App
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import axios from "axios";
import Footer from "./components/Footer";
import SingleProduct from "./pages/SingleProduct";
import CategoryProduct from "./pages/CategoryProduct";
import { useCart } from "./context/CartContext";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  const [location, setLocation] = useState();
  const [openDropdown, setOpenDropdown] = useState(false);
  const { cartItem } = useCart();

  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

      try {
        const res = await axios.get(url);
        setLocation(res.data.address);
        setOpenDropdown(false);
      } catch (error) {
        console.log(error);
      }
    });
  };

  //dummy command

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <BrowserRouter>
      <Navbar
        location={location}
        getLocation={getLocation}
        openDropdown={openDropdown}
        setOpenDropdown={setOpenDropdown}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />

        {/* ✅ SINGLE PRODUCT ROUTE */}
        <Route path="/products/:id" element={<SingleProduct />} />

        <Route path="/category/:category" element={<CategoryProduct />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart location={location} getLocation={getLocation} />
            </ProtectedRoute>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
