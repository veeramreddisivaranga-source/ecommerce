import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

function Chair1() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="container">
      <div className="row">
        {users.map((item) => (
          <div className="col-md-3" >
            <Link to={`/futureDetails/${item.id}`}  className="text-decoration-none text-dark">
              <img src={item.image} alt={item.name} className="img-fluid" />
              <div className="text-center p-3">
                <h4>{item.name}</h4>
                <h4>${item.price}</h4>
              </div>
            </Link>
          </div>
        ))}
      </div>
      
    </div>
  );
}

export default Chair1;
