import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "./Footer";

function Chair1Details() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/products/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  return (
    <div className="container mt-5">
      {user && (
        <div className="row">
          <div className="col-md-6 d-flex justify-content-center align-items-center">
            <img src={user.image} alt={user.name} width={400} height={400}/>
          </div>
          <div className="col-md-6 ">
            <div>
            <h2>{user.name}</h2>
            <h3>${user.price}</h3>
            <p>{user.description}</p>
            
            <p>Placerat tempor dolor eu leo ullamcorper et magnis habitant ultrices consectetur arcu nulla mattis fermentum adipiscing a et bibendum sed platea malesuada eget vestibulum.</p>
           
            
              <button type="button" class="btn btn-success">Add to Card</button>
           
          </div>
          </div>
         
        </div>
        
      )}
      <Footer/>
    </div>
  );
}

export default Chair1Details;
