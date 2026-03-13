import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "./Footer";

function Chair2Details() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/items/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error(err));
  }, [id]);

  // Loading state
  if (!user) {
    return <div className="container mt-5">Loading...</div>;
  }

  return (
    <div className="container mt-5">
      <div className="row ">
        <div className="col-md-6  d-flex justify-content-center align-items-centers">
          <img src={user.image} alt={user.name} width={400} height={400}/>
        </div>

        <div className="col-md-6  d-flex justify-content-center align-items-center ">
          <div className="">
          <h4>{user.name}</h4>
          <h4>${user.price}</h4>
          <p className="">Placerat tempor dolor eu leo ullamcorper et magnis habitant ultrices consectetur arcu nulla mattis fermentum adipiscing a et bibendum sed platea malesuada eget vestibulum.</p>
          <button type="button" class="btn btn-success">Add to Card</button>
          </div>
          
          
          
        </div>
      </div>
      <Footer/>
    </div>
  );
}

export default Chair2Details;
