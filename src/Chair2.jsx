import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function Chair2(){
    const[users,setUsers]=useState([])
    useEffect(()=>{
        fetch("http://localhost:3000/items")
            .then(res=>res.json())
            .then(data=>setUsers(data))
        
    },[])
    return(
        <div className="container">
        <div className="row ">
            {users.map((item)=>{
                return(
                    <div className="col-md-3 ">
                        <Link to={`/chair/${item.id}`}  className="text-decoration-none text-dark">
                        <img src={item.image} alt="" className="img-fluid"/>
                        <div className="text-center ">

                        <h4>{item.name}</h4>
                        <h4>${item.price}</h4>
                        </div>
                        </Link>

                    </div>
                )
            })}
       
        </div>
        </div>
    )
}
export default Chair2;