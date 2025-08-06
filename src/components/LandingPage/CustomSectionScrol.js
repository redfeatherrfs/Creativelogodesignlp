import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import supportIcon from '../../images/Pet Industry.webp';
import consultIcon from '../../images/FoodIndustry.webp';
import chatIcon from '../../images/Construction.webp';
import Website from '../../images/everyindustry.webp';
import './customscrol.css';

const images = [supportIcon, consultIcon, chatIcon, Website];
const contents = [
  {
    title: "Pet Care Logo Design",
    description: "Our Pet Care Logo Design services in the UK, led by expert pet logo designers, specialise in crafting unique, playful, and memorable logos that reflect the heart and care of your pet business. Whether you're a pet groomer, pet store, or veterinary clinic, we create logos that resonate with pet owners and build brand loyalty."
  },
  {
    title: "Custom Logo Designs for the Food Industry",
    description: "We’ve proudly designed custom logos for food industries, capturing the essence of their brands with creativity and precision. From vibrant restaurant logos to sleek food packaging designs, our tailored approach ensures each logo reflects the unique flavors, values, and vision of every client."
  },
  {
    title: "Bespoke Logo Designs for Construction Companies",
    description: "We have proudly served construction companies by designing custom logos that reflect their expertise, reliability, and strength. Our logos are crafted to stand out in the industry, creating strong brand identities that resonate with clients and help businesses make a lasting impression."
  },
  {
    title: "Logo Design Solutions Across Every Industry",
    description: "At Logos from All Around, we’ve proudly designed logos for every industry, from healthcare to tech, retail to construction. Our diverse expertise allows us to create unique, memorable logos that reflect the essence of each business, helping them stand out and thrive in their respective markets."
  }
];

function CustomSection({updatePopupTitle}) {
  const [index, setIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTransitioning(true); // Start transition
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % contents.length); // Update index
        setTransitioning(false); // End transition after animation
      }, 1000); // Matches CSS animation duration
    }, 5000); // Change content every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="custom-section" id="scroll-section">
      <Col md={12} className="container main-heading-col">
        <h2 className="main-heading ps-3">Our Work Speaks</h2> {/* Updated to h2 */}
        <p className="main-description  px-3"> Our cutting-edge logo design services foster success across diverse industries, 
          creating impactful and memorable brand identities. A selection of outstanding brands and organizations we've had the privilege of working with recently.</p> {/* Description */}
      </Col>
      <Container>
        <div className={`transition-row ${transitioning ? "active" : ""}`}>
          <Row className="content-row">
            <Col md={6} className="content-column">
              <h3
                dangerouslySetInnerHTML={{
                  __html: contents[index].title
                }}
              ></h3>
              <p>{contents[index].description}</p>
              <button
  className="btn btn-bottom"
  style={{ backgroundColor: "#EE4B76", borderColor: "#EE4B76" , color: "#fff" }}
  data-bs-toggle="modal"
  data-bs-target="#popupForm"
  onClick={() => updatePopupTitle("Basic Logo Package - £35")}
>
  Get Started
</button>
<br />

            </Col>
            <Col md={6} className="image-column">
              <img src={images[index]} alt="Project example" className="img-fluid" />
            </Col>
          </Row>
        </div>
      
      </Container>
    </section>
  );
}

export default CustomSection;
