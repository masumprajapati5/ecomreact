import Home from "./Pages/Home"
import Product from "./Pages/Product"
import { Route, Routes } from "react-router-dom"
import Navbar from "./Layout/Navbar"
import Footer from "./Layout/Footer"
import Shop from "./Pages/Shop"
import Collections from "./Pages/Collections"
import AboutUs from "./Pages/AboutUs"
import Contact  from "./Pages/Contact"

const App = () => {
  return (
    <>
      <Navbar />
      {/* <Chatgpt/> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collections />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:collection" element={<Shop />} />
        {/* <Route path='/chatgpt' element={<Chatgpt />} /> */}
        <Route path="/product/:id" element={<Product />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App