import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "./Footer";
function MagazineDetails(){
    const[user,setUser]=useState([])
    const {id}=useParams()
    useEffect(()=>{
        fetch(`http://localhost:3000/magazine/${id}`)
        .then(res=>res.json())
        .then(data=>setUser(data))
    },[id])
    return(
        <div className="container">
        <div className="row">
            <div className="col-md-6 d-flex justify-content-center align-items-center">
        <img src={user.image} alt=""  height={500} width={500}/>
        </div>
        <div className="col-md-6 align-items-center justify-content-center mt-5">
            <h3>Home Made</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum voluptatum possimus odio non numquam nulla! Veritatis architecto fugiat dolore reprehenderit rerum eaque labore quibusdam itaque in nobis ad, at temporibus.</p>
            <button type="button" class="btn btn-success">Success</button>


        </div>

        </div>
        <Footer/>
        </div>
    )
}
export default MagazineDetails;