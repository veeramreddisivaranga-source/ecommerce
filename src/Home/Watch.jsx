import React, { useEffect, useState } from "react"
function Watch(){
    const[users,setUsers]=useState()
    useEffect(()=>{
        fetch("")
        .then(res=>res.json())
        .then(data=>setUsers(data))
    })
    return(
        <div>
           <div className="container-fluid">
            <div className="row">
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

        </div>
    )

}
export default Watch