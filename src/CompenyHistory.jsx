import { useEffect, useState } from "react";
import h1 from "./assets/h1.png"
import h2 from "./assets/h2.png"
import h3 from "./assets/h3.png"
import Footer from "./Footer";

function CompenyHistory(){
    //  const[users,setUsers]=useState([])
    //  useEffect(()=>{
    //     fetch("http://localhost:3000/history")
    //     .then(res=>res.json())
    //     .then(data=>setUsers(data))
    //  })
    return(
       <div className="p-5" >
      <div className="container-fluid">
        <div className="row">
            <div className="col-md-6">
                <div className="row">
                    <div className="col-md-6">
                        <img src={h1} alt=""  className="img-fluid"/>

                    </div>
                    <div className="col-md-6">
                        <img src={h2} alt="" className="img-fluid"/>
                        <img src={h3} alt="" className="img-fluid"/>

                    </div>

                </div>

            </div>
            
            <div className="col-md-6 bg-black text-white p-5">
                <div>
                <p>ULLAMCORPER PARTURIENT</p>
                <h1>ABOUT OUR FACTORY</h1>
                <h4>COMPANY HISTORY & FACTS</h4>
                </div>
                <div className="row mt-5">
                    <div className="col-md-6">
                        <h5>SAGITTIS RIDILUS VESULUM</h5>
                        <p>Praesent a nostra lacus aliquet torquent molestie class ullamcorper leo vulputate ut nascetur sociis mus a mi sem conubia.</p>
                        <h5>EUISMOD PORTA LIGULA</h5>
                        <p>Praesent a nostra lacus aliquet torquent molestie class ullamcorper leo vulputate ut nascetur sociis mus a mi sem conubia.</p>
                    <div className="gap-3">
                   <button type="button" class="btn btn-success me-3">Contact Us</button>
                   <button type="button" class="btn btn-warning">Read More</button>
                  </div>
                </div>
                <div className="col-md-6">
                    <h5>FUSCE RIDICULUS SCELERIS</h5>
                    <p>Praesent a nostra lacus aliquet torquent molestie class ullamcorper leo vulputate ut nascetur sociis mus a mi sem conubia.</p>
                    <h5>ELEIFEND MAURIS VOLUTPAT</h5>
                    <p>Praesent a nostra lacus aliquet torquent molestie class ullamcorper leo vulputate ut nascetur sociis mus a mi sem conubia.</p>

                </div>

            </div>

        </div>

      </div>
      </div>
     
      </div>

    )
}
export default CompenyHistory; 