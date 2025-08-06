import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedin, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import "../../lp-new-footer.css";
import webdesignlogo from "../../images/creativelogo.svg";

const NewFooter = () => {
  return (
    <footer className="lp-new-footer bg-dark text-light py-4">
      <Container>
        {/* First Row - Logo Only */}
        <Row className="lp-footer-new-logo">
          <Col>
            <img src={webdesignlogo} alt="Creative Logo Design" className="lp-footer-logo mb-3" />
          </Col>
        </Row>

        {/* Second Row - Description & Contact Info */}
        <Row className="mb-3">
          <Col md={7} className="lp-footer-left">
            <p className="lp-footer-text">
              Located in Wembley, UK, Creative Logo Design is a leading design agency dedicated to delivering exceptional logo design, branding, graphic design, and web development services. We specialise in creating unique, bespoke designs that resonate with your brand's essence. Whether you're launching a new venture or looking to refresh an established brand, we provide innovative, visually striking solutions to help you stand out. Our commitment to high-quality craftsmanship and client-focused results ensures your project is executed with precision and care.
            </p>
                 <div className="contactuspg-social-icons d-flex">
                                                <a href="https://www.facebook.com/Creativelogodesignuk/" target="_blank" className="contactuspg-icon"><FaFacebookF /></a>
                                                <a href="https://www.instagram.com/creative_logo_design_uk/" target="_blank" className="contactuspg-icon"><FaInstagram /></a>
         
                                                <a href="https://www.linkedin.com/company/creativelogo-design-uk/"  target="_blank" className="contactuspg-icon"><FaLinkedin /></a>
                                            </div>
          </Col>
          <Col md={5} className="lp-footer-right">
            <h5 className="lp-contact-title">Contact Info</h5>
            <ul className="lp-footer-contact">
              <li>
                <FaPhoneAlt className="lp-footer-icon" />
                <a href="tel:02045112054">0204-511-2054</a>
              </li>
              <li>
                <FaEnvelope className="lp-footer-icon" />
                <a href="mailto:support@creativelogodesign.co.uk">
                  support@creativelogodesign.co.uk
                </a>
              </li>
              <li>
                <FaMapMarkerAlt className="lp-footer-icon" />
                <a href="https://www.google.com/maps?q=Continental+House,+497+Sunleigh+Road,+Wembley,+England,+HA0+4LY" target="_blank" rel="noopener noreferrer">
                  Continental House, 497 Sunleigh Road, Wembley, England, HA0 4LY
                </a>
              </li>
            </ul>

          </Col>
        </Row>

        {/* Third Row - Copyright & Links */}
        <Row className="lp-footer-bottom pt-3">
          <Col md={6}>
            <p className="mb-0">©Copyright 2025, <strong>CreativeLogoDesign.</strong></p>
          </Col>
          <Col md={6} className="text-md-end text-center lp-footer-links">
            <a href="https://creativelogodesign.co.uk/terms-and-conditions.html" target="_blank" className="lp-footer-link">
              Terms & Conditions
            </a> 
            <span className="lp-footer-separator"> | </span> 
            <a href="https://creativelogodesign.co.uk/privacy-policy.html" target="_blank" className="lp-footer-link">
              Privacy Policy
            </a>
          </Col>

        </Row>


        <Row className="lp-footer-disclaimer mt-3">
  <Col>
  <p className="mb-0"  style={{ fontSize: "10px" }}>  
      <strong>Disclaimer:</strong> The logo, name, and graphic representation of Creative Logo Design, along with its products and services, are trademarks of Creative Logo Design. All other company names, trademarks, and logos mentioned on this website belong to their respective owners. These references do not imply endorsement, sponsorship, or recommendation by Creative Logo Design, nor do they suggest that Creative Logo Design is endorsed, sponsored, or recommended by the respective trademark owners.
    </p>
  </Col>
</Row>
      </Container>
    </footer>
  );
};

export default NewFooter;
