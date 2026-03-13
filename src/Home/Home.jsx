import React from "react";
import sofa4 from "../assets/sofa4.png";
import sofa2 from "../assets/sofa2.png";
import sofa3 from "../assets/sofa3.png";


function Home() {
  return (
    <div className="container-fluid mt-4">
      <div id="carouselExample" class="carousel slide">
        <div class="carousel-inner">
          <div className="parent">
          <div class="carousel-item active ">
            <img src={sofa4} class="d-block w-100" alt="..." height={800} width={1500}/>
          </div>
          <div className="child ">
            <div className="c1">
            <h2>FURNITURE COLLECTIONS</h2>
            <h1>The Design Experience</h1>
            <div>
              <h4>Keeping The Good Parts And Taking<br></br> Out The Trash</h4>
            </div>
            <div>
              <button type="button" class="btn btn-success">BUY NOW</button>
              <button type="button" class="btn btn-light m-3">READ MORE</button>
            </div>
            </div>

          </div>
          </div>
          <div className="parent">
          <div class="carousel-item active ">
            <img src={sofa2} class="d-block w-100" alt="..." height={800} width={1500}/>
          </div>
          <div className="child ">
            <div className="c1">
            <h2>FURNITURE COLLECTIONS</h2>
            <h1>The Design Experience</h1>
            <div>
              <h4>Keeping The Good Parts And Taking<br></br> Out The Trash</h4>
            </div>
            <div>
              <button type="button" class="btn btn-success">BUY NOW</button>
              <button type="button" class="btn btn-light m-3">READ MORE</button>
            </div>
            </div>

          </div>
          </div>
          <div className="parent">
          <div class="carousel-item active ">
            <img src={sofa3} class="d-block w-100" alt="..." height={800} width={1500}/>
          </div>
          <div className="child ">
            <div className="c1">
            <h2>FURNITURE COLLECTIONS</h2>
            <h1>The Design Experience</h1>
            <div>
              <h4>Keeping The Good Parts And Taking<br></br> Out The Trash</h4>
            </div>
            <div>
              <button type="button" class="btn btn-success">BUY NOW</button>
              <button type="button" class="btn btn-light m-3">READ MORE</button>
            </div>
            </div>

          </div>
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default Home;
