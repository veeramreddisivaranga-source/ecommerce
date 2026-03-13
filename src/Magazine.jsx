import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Magazine() {
    const [user, setUser] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/magazine")
            .then(res => res.json())
            .then(data => setUser(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="container mt-4">
            <div className="row">
                {user.map((item) => (
                    <div className="col-md-4 mb-4" key={item.id}>
                        
                        <div className="card h-100">
                            <Link to={`/Magazine/${item.id}`}>
                            <img
                                src={item.image}
                                alt={item.name || "magazine"}
                                className="card-img-top img-fluid"
                                style={{ height: "250px", objectFit: "cover" }}
                            />
                             </Link>
                        
                        <div className="p-2">
                            <h2>{item.name}</h2>
                            <h6>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aut veritatis fugit beatae natus error possimus!</h6>
                            <div className="text-center ">
                            <a href="" className="text-decoration-none">CONTINUE READING</a>
                            </div>
                        </div>
                       
                        </div>
                        


                    </div>
                ))}
            </div>
        </div>
    );
}

export default Magazine;



//  <div class="card" style="width: 18rem;">
//     <img src={item.image} class="card-img-top" alt="..."/>
//     <div class="card-body">
//         <h5 class="card-title">Card title</h5>
//         <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
//         <a href="#" class="btn btn-primary">Go somewhere</a>
//     </div>
//     </div>
