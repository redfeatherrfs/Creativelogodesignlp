import Lpbanner from "../../components/LandingPage/BannerLP"
import LanguageLogos from "../../components/LandingPage/languagelogos"
import LpPricingSection from "../../components/LandingPage/LpPricingSection"
import LpthirdSection from "../../components/LandingPage/LpThirdSection"
import LpCta1 from "../../components/LandingPage/LPCtaSection"
import TopHead from "../../components/LandingPage/TopBar"
import ImageRightBanner from "../../components/Aboutus/ImageRightbanner"
import lpImage from "../../images/lpimageleft.png"
import LpServiceIconBox from "../../components/LandingPage/LpServiceIconBox"
import serviceiconbox1 from "../../images/lpicon1.png"
import serviceiconbox2 from "../../images/lpicon2.png"
import serviceiconbox3 from "../../images/lpicon3.png"
import TestimonialSection from "../../components/Testimonial"
import ContactForm from "../../components/ContactForm"
import LpPortfolio from "../../components/LandingPage/LpPortfolio"
import LpImgSec from "../../components/LandingPage/LpImgSec"
import LpImgSec1 from "../../images/googlepartner.png"
import LpImgSec2 from "../../images/inc500.png"
import LpImgSec3 from "../../images/forbes.png"
import whyservice1 from '../../images/whyservice1.svg';
import whyservice2 from '../../images/whyservice2.svg';
import whyservice3 from '../../images/whyservice3.svg';
import whyservice4 from '../../images/whyservice4.svg';
import whyservice5 from '../../images/whyservice5.svg';
import whyservice6 from '../../images/whyservice6.svg';
import whyservice7 from '../../images/whyservice7.svg';
import whyservice8 from '../../images/whyservice8.svg';
import whyservice9 from '../../images/whyservice9.svg';


import LpLogoSlider from "../../components/LandingPage/LpLogoSlider"
import LpLogoSlider1 from "../../images/logoslider1.svg"
import LpLogoSlider2 from "../../images/logoslider2.svg"
import LpLogoSlider3 from "../../images/logoslider3.svg"
import LpLogoSlider4 from "../../images/logoslider4.svg"
import LpLogoSlider5 from "../../images/logoslider5.svg"


import LogoSlider1 from "../../images/lplogoslider1.png"
import LogoSlider2 from "../../images/lplogoslider2.png"
import LogoSlider3 from "../../images/lplogoslider3.png"
import LogoSlider4 from "../../images/lplogoslider4.png"
import LogoSlider5 from "../../images/lplogoslider5.png"


import OurWorkProcess from "../../components/LandingPage/OurWorkProcess"
import AllInOneCombo from "../../components/LandingPage/AllInOneSection"
import LpCtaSec2 from "../../components/LandingPage/LpCtaSec2"
import LpContactSec from "../../components/LandingPage/LpContactSec"
import LpFooterSec from "../../components/LandingPage/LpFooterSection"
import { useState } from "react"
import PopupForm from "../../components/common/PopupForm"

import { Helmet } from 'react-helmet-async';
import WhyChooseService from "../../components/LandingPage/lpservices"
import AllInOne from "../../components/LandingPage/Allinonenew"
import CustomSection from "../../components/LandingPage/CustomSectionScrol"
import LeftImageSec from "../../components/LandingPage/LeftImageSec"
import NewFooter from "../../components/LandingPage/Lpnewfooter"





const heading = {
    title: (
        <>
            Premium Design Services for Your Business
        </>
    ),
    // highlight:"Animation Video",
    // title2: "Production Company in the USA"
};
const description = "Creative Logo Design in the UK offers a complete range of services, including professional logo design, bespoke stationery, and innovative web design. Our talented designers and developers creates timeless and captivating designs to ensure your brand leaves a lasting impression and stands out in today’s competitive market.";
const steps = [
    {
        image: whyservice1,
        alt: "Custom Logo Design",
        title: "Custom Logo Design",
        description: "Get custom logo design services in UK for every industry, crafted by expert local logo designers to showcase your brand."
    },
    {
        image: whyservice2,
        alt: "Brand Stationary Design",
        title: "Brand Stationary Design",
        description: "Our stationery design services include professional business cards, eye-catching flyers, and premium branding materials to elevate your business."
    },
    {
        image: whyservice3,
        alt: "UI/UX Design",
        title: "UI/UX Design",
        description: "We specialise in crafting intuitive user interfaces & seamless user experiences that enhance usability, improve functionality, and drive engagement."
    },
    {
        image: whyservice4,
        alt: "Custom Web Development",
        title: "Custom Web Development",
        description: "We develop high-performance mobile apps using React Native, Flutter, and Swift, ensuring seamless functionality across platforms"
    },
    {
        image: whyservice5,
        alt: "E-Commerce Solutions",
        title: "E-Commerce Solutions",
        description: "Developing online stores with secure payment systems, efficient inventory management, and seamless shopping experiences for your customers."
    },
    {
        image: whyservice6,
        alt: "Web Application Development",
        title: "Web Application Development",
        description: "Our web application development services focus on creating dynamic, interactive solutions that cater to a wide range of business needs."
    },
    {
        image: whyservice7,
        alt: "Mobile App Development",
        title: "Mobile App Development",
        description: "We develop high-performance mobile apps using React Native, Flutter, and Swift, ensuring seamless functionality across platforms."
    },
    {
        image: whyservice8,
        alt: "Content Management Systems",
        title: "Content Management Systems",
        description: "Our content management systems provide intuitive platforms designed for easy content creation, management, & publishing, streamlining website updates & enhancing overall functionality for businesses."
    },
    {
        image: whyservice9,
        alt: "SEO & Digital Marketing",
        title: "SEO & Digital Marketing",
        description: "Boost your online presence with our SEO optimization and digital marketing strategies to drive targeted traffic and increase visibility."
    },

];


const iconBoxesData = [
    {
        image: serviceiconbox1,
        heading: '5+ Years’ Experience ',
        text: 'For over five years, we have been transforming marketing with innovative strategies. During this time, we have effectively addressed the diverse marketing needs of international clients, achieving remarkable success and widespread recognition.',
    },
    {
        image: serviceiconbox2,
        heading: '900+ Successful Clients',
        text: 'We have served over 900 customers from various fields and always ensured their satisfaction. Our professional website designers’ success stems from the dedication, motivation, passion, loyalty, and expertise of our incredible team.',
    },
    {
        image: serviceiconbox3,
        heading: '800+ Custom Features',
        text: 'Our company is a leading website development firm, specializing in e-commerce web development. Over the years, we have enhanced many brands\' presence and appeal.',
    },

];

const imagesData = [
    { src: LpImgSec1, alt: 'Description 1' },
    { src: LpImgSec2, alt: 'Description 2' },
    { src: LpImgSec3, alt: 'Description 3' },
];


const logosData = [
    { src: LpLogoSlider1, alt: 'Logo 1' },
    { src: LpLogoSlider2, alt: 'Logo 2' },
    { src: LpLogoSlider3, alt: 'Logo 3' },
    { src: LpLogoSlider4, alt: 'Logo 4' },
    { src: LpLogoSlider5, alt: 'Logo 5' },
    { src: LpLogoSlider1, alt: 'Logo 6' },
    { src: LpLogoSlider2, alt: 'Logo 7' },
];

const logosData2 = [
    { src: LogoSlider1, alt: 'Logo 1', },
    { src: LogoSlider2, alt: 'Logo 2' },
    { src: LogoSlider3, alt: 'Logo 3' },
    { src: LogoSlider4, alt: 'Logo 4' },
    { src: LogoSlider5, alt: 'Logo 5' },
    { src: LogoSlider1, alt: 'Logo 6' },
    { src: LogoSlider2, alt: 'Logo 7' },
];





const LpPage = () => {

    const [title, setTitle] = useState('')

    const handleTitleChange = newTitle => setTitle(newTitle)

    return (

        <>

            <Helmet>
                <title>Professional Bespoke Logo Design Services - Creative Logo Design</title>
                <meta
                    name="description"
                    content="Creative Logo Design in Wembley, UK, offers custom logo creation, branding, graphic design, and website development."
                />
                <meta name="google-site-verification" content="" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta property="og:site_name" content="Creative Logo Design" />
                <meta
                    property="og:title"
                    content="Custom Logo Design Company in UK | Creative Logo Design"
                />
                <meta property="og:type" content="article" />
            </Helmet>


            <TopHead updatePopupTitle={handleTitleChange} />
            <Lpbanner updatePopupTitle={handleTitleChange} />
            <LanguageLogos />
            <LpPricingSection updatePopupTitle={handleTitleChange} />
            <WhyChooseService
                heading={heading}
                description={description}
                steps={steps}
            />

            <div>
                <LpLogoSlider
                    heading="As Featured In"
                    logos={logosData}
                />


                {/* <LpImgSec
                    backgroundColor="#f0f0f0"
                    images={imagesData}
                /> */}
            </div>


            <AllInOne updatePopupTitle={handleTitleChange} />

            <CustomSection updatePopupTitle={handleTitleChange} />
            {/* <LeftImageSec/> */}

            <LpLogoSlider
                heading="Award Winning Logo Design Company"
                logos={logosData2} />
                
            <LpCtaSec2 updatePopupTitle={handleTitleChange}/>

            <TestimonialSection updatePopupTitle={handleTitleChange} />
            {/* <ContactForm /> */}
            <LpContactSec />
            {/* <LpFooterSec /> */}
            <PopupForm title={title} />
            <NewFooter />
        </>
    )
}

export default LpPage
