import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../LandingPage.css';
import lpcta2 from "../../images/Group 1000009907.png"; // Ensure this path is correct

const LpCtaSec2 = () => {
    console.log(lpcta2); // Debugging line to check if the path is correct

    return (
        <section class="lp-cta-sec2 d-flex align-items-center">
        <div class="container">
            <div class="row align-items-center">
                {/* <!-- Column 1: Heading and Text --> */}
                <div class="col-md-8 text-white">
                    <h2>Let’s Create Something <br/>
                    Extraordinary!</h2>
                    <p>We’d love to discuss your project and answer any questions you have. Reach out for a free quote on your logo, graphic design, or website needs.</p>
                </div>
    
                {/* <!-- Column 2: Button --> */}
                <div class="col-md-4 text-center">
                    <a target="_blank" href="https://wa.me/+447380107663">
                        <button class="cta2-button"><span>Get Free Consultancy form</span></button>
                    </a>
                </div>
            </div>
        </div>
    </section>
    );
};

export default LpCtaSec2;
