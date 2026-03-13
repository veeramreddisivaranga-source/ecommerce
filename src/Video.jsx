import React from "react";
function Video() {
    return (
        <>
            <div className="container py-5">
                <div className="row align-items-center">

                    <div className="col-md-6">
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/0Olv8zM_rps"
                            title="YouTube video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div className="col-md-6">
                        <div className="mb-4">
                        <h2>VIDEO PRESENTATION</h2>
                        <h4>Mauris volutpat & metus</h4>
                        </div>
                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint excepturi tenetur doloremque, cum vel aspernatur! Illo, aspernatur? Beatae ea tenetur neque alias cum architecto officia.</p>
                        <button className="btn btn-success me-2">Contact us</button>
                        <button className="btn btn-outline-secondary">Read More</button>
                    </div>

                </div>
            </div>


        </>
    )
}
export default Video