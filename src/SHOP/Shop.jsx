import React from "react";
import page from "../assets/page-title-shop.jpg";
import Shop1 from "./Shop1";
import Footer from "../Footer";
function Shop(){
    return(
        <div>
            <img src={page} alt="" className="img-fluid" />
            <Shop1/>
            <Footer/>

        </div>
    )

}
export default Shop