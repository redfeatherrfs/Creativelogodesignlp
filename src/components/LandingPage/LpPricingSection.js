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
                    // whatYouWillGet: [
                    //     "1 Finalized Logo",
                    //     "2 File Formats (PNG, JPG)",
                    // ],
                },
                {
                    title: "Standard Logo Package",
                    subtitle: "Best Value for Money Guaranteed!",
                    price: "£69",
                    originalPrice: "£230",
                    features: [
                        "4 Logo Design Concepts",
                        "8 Free Revisions",
                        "Dedicated Project Manager",
                        "24 - 48 Hours Delivery",
                        "1 Finalized Logo",
                        "3 File Formats (JPG, PNG, PDF)",
                    ],
                    // whatYouWillGet: [
                    //     "1 Finalized Logo",
                    //     "3 File Formats (JPG, PNG, PDF)",
                    // ],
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
                    // whatYouWillGet: [
                    //     "1 Finalized Logo",
                    //     "All File Formats (Ai, PSD, EPS, PNG, JPG, PDF)",
                    // ],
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
                    subtitle: (
                        <>
                            Best Value for Money Guaranteed!  
                        </>
                    ),
                    // boldTitle: " Get 70% Off",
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
                        "100% Money Back Guarantee"
                    ],
                    // VAS: [
                    //     "Cross-Browser Compatibility",
                    //     "SEO Friendly Coding",
                    //     "Experienced Account Manager",
                    // ],
                },
                {
                    title: "Elite Package",
                    subtitle: (
                        <>
                           Best Value for Money Guaranteed!
                            {/* <br></br><br></br> */}
                        </>
                    ),
                    price: "£500",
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
                        "100% Money Back Guarantee"
                    ],
                    
                    // VAS: [
                    //     "Cross-Browser Compatibility",
                    //     "SEO Friendly Coding",
                    //     "Experienced Account Manager",
                    //     "One Month On-going Support",
                    // ],
                },
                {
                    title: "Ecommerce Package",
                    subtitle: (
                        <>
                          Best Value for Money Guaranteed!
                          {/* <br></br><br></br> */}
                        </>
                    ),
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
                        "100% Satisfaction Guarantee"
                    ],
                    // VAS: [
                    //     "Cross-Browser Compatibility",
                    //     "SEO Friendly Coding",
                    //     "Experienced Account Manager",
                    //     "3 Month On-going Support & Maintenance",
                    // ],
                },
            ],
        },
        // {
        //     category: 'E-commerce Website Packages',
        //     items: [
        //         {
        //             title: "E-commerce Website Starter Package",
        //             subtitle: "Best Value for Money Guaranteed!",
        //             price: "£1199",
        //             features: [
        //                 "eCommerce Integration",
        //                 "Design Up to 20 Pages",
        //                 "Graphic Design",
        //                 "Logo Design",
        //                 "Professional Web Design",
        //                 "Mobile Responsive Design",
        //                 "Chatbot/Livechat Setup",
        //                 "Reputation Management Setup",
        //                 "Newsletter Integration",
        //                 "Social Media Integration",
        //                 "Event Calendar Integration",
        //                 "Schema Optimization",
        //                 "Image Optimization",
        //                 "Search Engine Optimized",
        //                 "Formidable Pro Forms",
        //                 "Keyword Research",
        //                 "Market & Competitor Analysis",
        //                 "Google Analytics Setup",
        //                 "Submission to Search Engines",
        //                 "Google Search Console Setup",
        //                 "Google My Business Optimization",
        //                 "100% Satisfaction Guarantee",
        //                 "100% Unique Design Guarantee",
        //                 "100% Money Back Guarantee",
        //             ],
        //             VAS: [
        //                 "Cross-Browser Compatibility",
        //                 "SEO Friendly Coding",
        //                 "Experienced Account Manager",
        //                 "2 Month On-going Support & Maintenance",
        //             ],
        //         },
        //         {
        //             title: "E-commerce Website Business Package",
        //             subtitle: "Perfect for Small Businesses!",
        //             price: "Let's talk!",
        //             features: [
        //                 "eCommerce Integration",
        //                 "Design Up to 100 Pages",
        //                 "Graphic Design",
        //                 "Logo Design",
        //                 "Professional Web Design",
        //                 "Mobile Responsive Design",
        //                 "Chatbot/Livechat Setup",
        //                 "Reputation Management Setup",
        //                 "Newsletter Integration",
        //                 "Social Media Integration",
        //                 "Event Calendar Integration",
        //                 "Schema Optimization",
        //                 "Image Optimization",
        //                 "Search Engine Optimized",
        //                 "Formidable Pro Forms",
        //                 "Keyword Research",
        //                 "Market & Competitor Analysis",
        //                 "Google Analytics Setup",
        //                 "Submission to Search Engines",
        //                 "Google Search Console Setup",
        //                 "Google My Business Optimization",
        //                 "100% Satisfaction Guarantee",
        //                 "100% Unique Design Guarantee",
        //                 "100% Money Back Guarantee",
        //             ],
        //             VAS: [
        //                 "Cross-Browser Compatibility",
        //                 "SEO Friendly Coding",
        //                 "Experienced Account Manager",
        //                 "3 Month On-going Support & Maintenance",
        //             ],
        //         },
        //         {
        //             title: "E-commerce Website Enterprise Package",
        //             subtitle: "Advanced Features Included!",
        //             price: "Let's talk!",
        //             features: [
        //                 "eCommerce Integration",
        //                 "Advanced Order Management",
        //                 "Design Up to 100 to 1000 Pages",
        //                 "Product reviews and rating",
        //                 "Website Content Writing",
        //                 "Graphic Design",
        //                 "Logo Design",
        //                 "Professional Web Design",
        //                 "Mobile Responsive Design",
        //                 "Knowledgebase Setup",
        //                 "Chatbot/Livechat Setup",
        //                 "Reputation Management Setup",
        //                 "Newsletter Integration",
        //                 "Social Media Integration",
        //                 "Event Calendar Integration",
        //                 "Schema Optimization",
        //                 "Image Optimization",
        //                 "Search Engine Optimized",
        //                 "Formidable Pro Forms",
        //                 "Keyword Research",
        //                 "Market & Competitor Analysis",
        //                 "Google Analytics Setup",
        //                 "Submission to Search Engines",
        //                 "Google Search Console Setup",
        //                 "Google My Business Optimization",
        //                 "100% Satisfaction Guarantee",
        //                 "100% Unique Design Guarantee",
        //                 "100% Money Back Guarantee",
        //             ],
        //             VAS: [
        //                 "Cross-Browser Compatibility",
        //                 "SEO Friendly Coding",
        //                 "Experienced Account Manager",
        //                 "6 Month On-going Support & Maintenance",
        //             ],
        //         },
        //     ],
        // },
 
       
        // {
        //     category: 'SEO Packages',
        //     items: [
        //         {
        //             title: "Basic SEO Package",
        //             subtitle: "Complete Branding Solution!",
        //             price: "£250",
        //             features: [
        //                 "Prior Analysis",
        //                 "Business Analysis",
        //                 "Consumer Analysis",
        //                 "Competitor Analysis",
        //                 "15 Selected Keywords Targeting",
        //                 "15 Pages Keyword Targeted",
        //                 "Web Page Optimization",
        //                 "Meta Tags Creation",
        //                 "Keyword Optimization",
        //                 "Image Optimization",
        //                 "Inclusion of anchors",
        //                 "Tracking & Analysis",
        //                 "Google Analytics Installation",
        //                 "Google Webmaster Installation",
        //                 "Call To Action Plan",
        //                 "Creation of Sitemaps",
        //                 "Reporting",
        //                 "Monthly Reporting",
        //                 "Recommendation",
        //                 "Email Support",
        //                 "Phone Support",
        //                 "Off-Page Optimization",
        //                 "Social Bookmarking",
        //                 "Slideshare Marketing",
        //                 "Forums/FAQ's",
        //                 "Link Building",
        //                 "Directory Submission",
        //                 "Local Business Listings",
        //                 "100% Ownership Rights",
        //                 "100% Satisfaction Guarantee",
        //                 "100% Unique Design Guarantee",
        //                 "100% Money Back Guarantee",
        //             ],
        //         },
        //         {
        //             title: "Premium SEO Package",
        //             subtitle: "Complete Branding Solution!",
        //             price: "Let's Talk",
        //             features: [
        //                 "Prior Analysis",
        //                 "Business Analysis",
        //                 "Consumer Analysis",
        //                 "Competitor Analysis",
        //                 "30 Selected Keywords Targeting",
        //                 "30 Pages Keyword Targeted",
        //                 "Web Page Optimization",
        //                 "Meta Tags Creation",
        //                 "Keyword Optimization",
        //                 "Image Optimization",
        //                 "Inclusion of anchors",
        //                 "Tracking & Analysis",
        //                 "Google Analytics Installation",
        //                 "Google Webmaster Installation",
        //                 "Call To Action Plan",
        //                 "Creation of Sitemaps",
        //                 "Reporting",
        //                 "Monthly Reporting",
        //                 "Recommendation",
        //                 "Email Support",
        //                 "Phone Support",
        //                 "Off-Page Optimization",
        //                 "Social Bookmarking",
        //                 "Slideshare Marketing",
        //                 "Forums/FAQ's",
        //                 "Link Building",
        //                 "Directory Submission",
        //                 "Local Business Listings",
        //                 "100% Ownership Rights",
        //                 "100% Satisfaction Guarantee",
        //                 "100% Unique Design Guarantee",
        //                 "100% Money Back Guarantee",
        //             ],
        //         },
        //         {
        //             title: "Platinum SEO Package",
        //             subtitle: "Complete Branding Solution!",
        //             price: "Let's Talk",
        //             features: [
        //                 "Prior Analysis",
        //                 "Business Analysis",
        //                 "Consumer Analysis",
        //                 "Competitor Analysis",
        //                 "30 Selected Keywords Targeting",
        //                 "30 Pages Keyword Targeted",
        //                 "Web Page Optimization",
        //                 "Meta Tags Creation",
        //                 "Keyword Optimization",
        //                 "Image Optimization",
        //                 "Inclusion of anchor tags",
        //                 "Tracking & Analysis",
        //                 "Google Analytics Installation",
        //                 "Google Webmaster Installation",
        //                 "Call To Action Plan",
        //                 "Creation of Sitemaps",
        //                 "Reporting",
        //                 "Monthly Reporting",
        //                 "Recommendation",
        //                 "Email Support",
        //                 "Phone Support",
        //                 "Off-Page Optimization",
        //                 "Social Bookmarking",
        //                 "Slideshare Marketing",
        //                 "Forums/FAQ's",
        //                 "Link Building",
        //                 "Directory Submission",
        //                 "Local Business Listings",
        //                 "Blog Content Creation",
        //                 "Local SEO",
        //                 "100% Ownership Rights",
        //                 "100% Satisfaction Guarantee",
        //                 "100% Unique Design Guarantee",
        //                 "100% Money Back Guarantee ",
        //             ],
        //         },
        //     ],
        // },
        // {
        //     category: 'SMM Packages',
        //     items: [
        //         {
        //             title: "Starter Package",
        //             subtitle: "Complete Branding Solution!",
        //             price: "£199",
        //             features: [
        //                 "3 postings per week (per network) Facebook + Twitter + Instagram",
        //                 "Content Creation",
        //                 "Business Page Optimization",
        //                 "Social Media Strategy (Overview)",
        //                 "Facebook Likes Campaign",
        //                 "Monthly Progress report",
        //                 "Copywriting",
        //             ],
        //         },
        //         {
        //             title: "Scaling Package",
        //             subtitle: "Complete Branding Solution!",
        //             price: "Let's Talk",
        //             features: [
        //                 "Prior Analysis",
        //                 "Business Analysis",
        //                 "Consumer Analysis",
        //                 "Competitor Analysis",
        //                 "30 Selected Keywords Targeting",
        //                 "30 Pages Keyword Targeted",
        //                 "Web Page Optimization",
        //                 "Meta Tags Creation",
        //                 "Keyword Optimization",
        //                 "Image Optimization",
        //                 "Inclusion of anchors",
        //                 "Tracking & Analysis",
        //                 "Google Places Inclusions",
        //                 "Google Analytics Installation",
        //                 "Google Webmaster Installation",
        //                 "Call To Action Plan",
        //                 "Creation of Sitemaps",
        //                 "Reporting",
        //                 "Monthly Reporting",
        //                 "Recommendation",
        //                 "Email Support",
        //                 "Phone Support",
        //                 "Off-Page Optimization",
        //                 "Social Bookmarking",
        //                 "Slideshare Marketing",
        //                 "Forums/FAQ's",
        //                 "Link Building",
        //                 "Directory Submission",
        //                 "Local Business Listings",
        //             ],
        //         },
        //         {
        //             title: "Venture Package",
        //             subtitle: "Complete Branding Solution!",
        //             price: "Let's Talk",
        //             features: [
        //                 "Copywriting and visual designs",
        //                 "Business Page Optimization",
        //                 "Ad Campaign Management",
        //                 "Spam monitoring",
        //                 "6 postings per week Facebook + Twitter + Instagram + Google+",
        //                 "Reputation Management",
        //                 "Social Account Setup",
        //                 "Content Creation",
        //                 "Social Media Hearing",
        //                 "Query and comments reply",
        //             ],
        //         },
        //     ],
        // },
    ];

    return (
        <section className="pricing-section text-center py-5" id='pricing-section'>
            <Container>
                <h2 className="price-heading mb-4">Custom Logo & Graphic
                Design Packages</h2>
                <p class="choose-service-icon-text">Our premium design packages offer exceptional custom logo and graphic design solutions for small businesses and startups. From unique brand identities to standout visuals, we ensure high-quality results with unlimited revisions, quick turnaround times, and complete satisfaction guaranteed.</p>

                {/* React Bootstrap Tabs with Centered and No Underline */}
                <Tabs
                    defaultActiveKey="Logo Design Packages"
                    id="pricing-tabs"
                    className="mb-3 justify-content-center" // Center the tabs
                    style={{ borderBottom: 'none' }} // Remove the underline
                >
                    {packages.map((pkg, index) => (
                        <Tab eventKey={pkg.category} title={pkg.category} key={index}>
                            <Row className="justify-content-center">
                                {/* Display items in rows of 3 */}
                                {pkg.items.map((item, index) => (
                                    <Col key={index} lg={4} md={6} sm={12} className="mb-3"> {/* Changed lg={3} to lg={4} */}
                                        <div className="package">
                                            <div className="package-header">
                                                <h5>{item.title}</h5>
                                                <h6>{item.subtitle} <strong> {item.boldTitle}</strong></h6>

                                                {/* Price section */}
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
            <IoCheckmarkOutline style={{ color: '#ED5E38', fontSize: '20px', marginRight: '10px' }} />
            {feature}
          </li>
        ))}

        {item?.VAS?.length && (
          <>
            <div className="text-center text-dark">
              <b>Value Added Services</b>
            </div>
            {item.VAS.map((service, index) => (
              <li key={index}>
                <IoCheckmarkOutline style={{ color: '#ED5E38', fontSize: '20px', marginRight: '10px' }} />
                {service}
              </li>
            ))}
          </>
        )}

        {item?.whatYouWillGet?.length && (
          <>
            <div className="text-center text-dark">
              <b>What will you Get?</b>
            </div>
            {item.whatYouWillGet.map((service, index) => (
              <li key={index}>
                <IoCheckmarkOutline style={{ color: '#ED5E38', fontSize: '20px', marginRight: '10px' }} />
                {service}
              </li>
            ))}
          </>
        )}
      </ul>
    </div>
                                            {/* Button */}
                                            <button data-bs-toggle='modal' data-bs-target="#popupForm" onClick={() => updatePopupTitle(item.price.includes('$') ? `${item.title} - ${item.price}` : item.title)} className="package-btn">START PROJECT</button>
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
