import { Routes, Route, BrowserRouter } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home/Home";
import About from "./About";
import Furniture from "./Furniture";
import Products from "./Products";
import Futures from "./Chair1";
import Chair from "./Chair2";
import CompenyHistory from "./CompenyHistory";
import FutureDetails from "./Chair1Details";
import ChairDetails from "./Chair2Details";
import Loginform from "./Loginform";
import Magazine from "./Magazine";
import Video from "./Video";
import MagazineDetails from "./MagazineDetails";
import Footer from "./Footer";

import Shop1 from "./SHOP/Shop1";
import Shop from "./SHOP/Shop";


function App() {
  return (
    <>
     
      <BrowserRouter>
       <Navbar />
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Home />
                <About />
                <Furniture />
                <Products />
                <Futures />
                <Chair />
                <CompenyHistory />
                <Magazine/>
                <Video/>
                <Footer/>
                

              </>
            }
          />
          <Route path = "/loginform" element={<Loginform/>}/>
          {/* Details Page */}
          <Route path="/futureDetails/:id" element={<FutureDetails />} />
          <Route path="/chair" element={<Chair/>}/>
          <Route path="/chair/:id" element={<ChairDetails/>}/>
           <Route path="/magazine/" element={<Magazine/>}/>
           <Route path="/magazine/:id" element={<MagazineDetails/>}/>


           <Route path="/shop" element={<Shop/>}/>
           
           
        </Routes>
        
      </BrowserRouter>
    </>
  );
}

export default App;
