import React from "react";
import logo from "./assets/Logo.png"
import footer1 from "./assets/footer1.png"
import footer2 from "./assets/footer2.png"
import '@fortawesome/fontawesome-free/css/all.min.css';
function Footer() {
    return (
        <div className="container p-4">
            <div className="row">
                <div className="col-md-3">
                    <div>
                        <img src={logo} alt=""className="img-fluid" />
                    </div>
                    <div className="mt-3">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni error culpa hic? Neque, harum dolor.
                    </div>
                    <div className="d-flex gap-2 mt-3">
                        <i
              className="fa-brands fa-telegram"
              style={{ color: "#63E6BE", fontSize: "24px" }}
            ></i> 
            <div><p>451 Wall Street, UK, London</p></div>
            </div>
            <div className="d-flex gap-2">
                <div>
                <i class="fa-solid fa-mobile"></i>
                </div>
                <div>
                    <p >phone:7569244558</p>
                </div>
            </div>
            <div className="d-flex gap-2">
                <div>
                <i class="fa-regular fa-message"></i>
                </div>
                <div>
                    <p>Fax: (099) 453-1357</p>
                </div>

            </div>
            

                </div>
                <div className="col-md-3">
                    <h3>Recent Posts</h3>
                    <div className="d-flex gap-3 mt-4">
                    <div >
                        <img src={footer1} alt="" />
                    </div>
                    <div>
                        <p>A Completion for extra sleeping</p>
                    </div>
                    </div>
                    <div className="d-flex gap-3 mt-4">
                        <div>
                            <img src={footer2} alt="" />
                        </div>
                        <div>
                            <p>Out door seeting collection inspiration</p>
                        </div>
                    </div>

                </div>
                <div className="col-md-2">
                    <div className="">
                        <h3>Our Stores</h3>
                    </div>
                    <div className="mt-3">
                    <p>NewYork</p>
                    <p>London</p>
                    <p>Edinbrugh</p>
                    <p>Los Angles</p>
                    <p>Chicago</p>
                    <p>Las Vegas</p>

                </div>
                </div>
                <div className="col-md-2">
                    <div>
                        <h3>Useful Links</h3>
                    </div>
                    <div className="mt-3">
                        <p>Privacy Policy</p>
                        <p>Return</p>
                        <p>Terms & Conditions</p>
                        <p>Contact Us</p>
                        <p>Latest News</p>
                        <p>Our Sitemap</p>
                    </div>

                </div>
                <div className="col-md-2">
                    <div>
                        <h3>Footer Menu</h3>
                    </div>
                    <div className="mt-3">
                        <p>Instagram</p>
                        <p>New Collection</p>
                        <p>Woman Dress</p>
                        <p>Contact Us</p>
                        <p>Latest News</p>
                        <p>Purchase Theme</p>
                    </div>

                </div>

            </div>

        </div>
    )
}
export default Footer;