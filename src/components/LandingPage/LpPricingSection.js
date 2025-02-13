import { Tabs, Tab, Container, Row, Col } from 'react-bootstrap';
import { IoCheckmarkOutline } from 'react-icons/io5'; // Import the desired checkmark icon
import '../../PricingSection.css'; // Import the CSS file

const LpPricingSection = ({ updatePopupTitle }) => {
    const packages = [
        {
            category: 'Logo Design Packages',
            items: [
                {
                    title: "Basic Logo Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£35",
                    originalPrice: "£117",
                    features: [
                        "2 Logo Design Concepts",
                        "4 Free Revisions",
                        "Dedicated Project Manager",
                        "24 - 48 Hours Delivery",
                        "1 Finalized Logo",
                        "2 File Formats (PNG, JPG)",
                    ],
                },
                {
                    title: "Standard Logo Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£69",
                    isBestSeller: true,
                    originalPrice: "£230",
                    features: [
                        "4 Logo Design Concepts",
                        "8 Free Revisions",
                        "Dedicated Project Manager",
                        "24 - 48 Hours Delivery",
                        "1 Finalized Logo",
                        "3 File Formats (JPG, PNG, PDF)",
                    ],
                },
                {
                    title: "Elite Logo Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£119",
                    originalPrice: "£395",
                    features: [
                        "6 Logo Design Concepts",
                        "Unlimited Revisions",
                        "Dedicated Project Manager",
                        "24 - 48 Hours Delivery",
                        "1 Finalized Logo",
                        "All File Formats (Ai, PSD, EPS, PNG, JPG, PDF)",
                    ],
                },
            ],
        },
        {
            category: 'Branding Packages',
            items: [
                {
                    title: "Starter Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£99",
                    originalPrice: "£330",
                    features: [
                        "Business Card Design",
                        "Letterhead Design",
                        "Envelope Design",
                        "MS Word Letterhead",
                        "Email Signature Design",
                        "Invoice Design",
                        "Facebook Banner Design",
                        "YouTube Banner Design",
                        "Twitter Banner Design",
                        "LinkedIn Banner Design",
                        "Logo Watermark",
                    ],
                },
                {
                    title: "Premium Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£139",
                    isBestSeller: true,
                    originalPrice: "£460",
                    features: [
                        "Business Card Design",
                        "Letterhead Design",
                        "Envelope Design",
                        "MS Word Letterhead",
                        "Email Signature Design",
                        "Invoice Design",
                        "Facebook Banner Design",
                        "YouTube Banner Design",
                        "Twitter Banner Design",
                        "LinkedIn Banner Design",
                        "Logo Watermark",
                        "Favicon Design",
                        "Polo/T-Shirt Design",
                        "Cap/Hat Design",
                    ],
                },
                {
                    title: "Professional Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£249",
                    originalPrice: "£830",
                    features: [
                        "Business Card Design",
                        "Letterhead Design",
                        "Envelope Design",
                        "MS Word Letterhead",
                        "Email Signature Design",
                        "Invoice Design",
                        "Facebook Banner Design",
                        "YouTube Banner Design",
                        "Twitter Banner Design",
                        "LinkedIn Banner Design",
                        "Logo Watermark",
                        "Favicon Design",
                        "Polo/T-Shirt Design",
                        "Cap/Hat Design",
                        "Bag Design",
                        "Signage Design",
                        "Flyer Design",
                    ],
                },
            ],
        },
        {
            category: 'Website Packages',
            items: [
                {
                    title: "Basic Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£199",
                    originalPrice: "£660",
                    features: [
                        "3 Page Website",
                        "5 Revisions",
                        "2 Stock Images",
                        "1 jQuery Slider Banner",
                        "2 Banner Designs",
                        "Any two social media designs",
                        "48 to 72 hours TAT",
                        "Complete Deployment",
                        "100% Satisfaction Guarantee",
                        "100% Unique Design Guarantee",
                        "100% Money Back Guarantee",
                    ],
                },
                {
                    title: "Elite Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£500",
                    isBestSeller: true,
                    originalPrice: "£1660",
                    features: [
                        "10 Unique Pages Website",
                        "Unlimited Revisions",
                        "CMS / Admin Panel Support",
                        "12 Stock images",
                        "8 Banner Designs",
                        "1 jQuery Slider Banner",
                        "Any Three Social Media Integration",
                        "FREE Google Friendly Sitemap",
                        "Mobile Responsive",
                        "48 to 72 hours TAT",
                        "Complete Deployment",
                        "100% Satisfaction Guarantee",
                        "100% Unique Design Guarantee",
                        "100% Money Back Guarantee",
                    ],
                },
                {
                    title: "Ecommerce Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£1199",
                    originalPrice: "£3999",
                    features: [
                        "Up to 30 Web Pages Design and HTML",
                        "1 Contact Form",
                        "Content Management System",
                        "Google Sitemap Integration",
                        "Unlimited Revisions and Design Layout",
                        "3 Sliding Banners",
                        "Up to 10 Stock Photos",
                        "SEO Friendly",
                        "Responsive Layout",
                        "Payment Gateway Integration",
                        "Shopping Cart",
                        "1 Shared Design",
                        "Dedicated Account Manager",
                        "Email & Phone Support",
                        "100% Satisfaction Guarantee",
                    ],
                },
            ],
        },
    ];

    return (
        <section className="pricing-section text-center py-5" id='pricing-section'>
            <Container>
                <h2 className="price-heading mb-4">Custom Logo & Graphic Design Packages</h2>
                <p className="choose-service-icon-text">Our premium design packages offer exceptional custom logo and graphic design solutions for small businesses and startups. From unique brand identities to standout visuals, we ensure high-quality results with unlimited revisions, quick turnaround times, and complete satisfaction guaranteed.</p>

                {/* React Bootstrap Tabs with Centered and No Underline */}
                <Tabs
                    defaultActiveKey="Logo Design Packages"
                    id="pricing-tabs"
                    className="mb-3 justify-content-center"
                    style={{ borderBottom: 'none' }}
                >
                    {packages.map((pkg, index) => (
                        <Tab eventKey={pkg.category} title={pkg.category} key={index}>
                            <Row className="justify-content-center">
                                {pkg.items.map((item, index) => (
                                    <Col key={index} lg={4} md={6} sm={12} className="mb-3">
                                        <div className="package">
                                            <div className="package-header">
                                                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                                                    <h5 style={{ margin: 0 }}>{item.title}</h5>
                                                    {item.isBestSeller && (
                                                        <span className="best-seller-badge">
                                                            BEST SELLER
                                                        </span>
                                                    )}
                                                </div>
                                                <h6>{item.subtitle} <strong>{item.boldTitle}</strong></h6>
                                                <div className="price">
                                                    <h2>{item.price}</h2>
                                                    <div>
                                                        <strike>{item.originalPrice}</strike>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Scrollable Div for Package Details */}
                                            <div className="scrollable-content">
                                                <ul className="package-list">
                                                    {item.features.map((feature, index) => (
                                                        <li key={index}>
                                                            <IoCheckmarkOutline style={{ color: '#F14772', fontSize: '20px', marginRight: '10px' }} />
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Button */}
                                            <button data-bs-toggle='modal' data-bs-target="#popupForm" onClick={() => updatePopupTitle(item.price.includes('£') ? `${item.title} - ${item.price}` : item.title)} className="package-btn">START PROJECT</button>
                                        </div>
                                    </Col>
                                ))}
                            </Row>
                        </Tab>
                    ))}
                </Tabs>
            </Container>
        </section>
    );
};

export default LpPricingSection;