import React, { useEffect, useState } from "react";
function Furniture(){
    const[users,setUsers]=useState([])
    useEffect(()=>{
        fetch("http://localhost:3000/furniture")
        .then(res=>res.json())
        .then(data=>setUsers(data))
    },[])
    return(
        <div className="container">
            <div className="row">
                {users.map((item)=>{
                    return(
                        <div className="col-md-4 text-center">
                            <img src={item.image} alt="" height={300} width={300} />
                            <h4>{item.name}</h4>
                            <h4>{item.product}</h4>

                        </div>
                    )
                })}

            </div>

        </div>
    )
}
export default Furniture;