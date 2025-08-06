// Import Swiper styles and necessary modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaStar } from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/pagination';
import '../Testimonial.css'; // Custom styles

const TestimonialSection = () => {
    const testimonials = [
        {
            heading: "Excellent service",
            quote: "Darian and Edward were patient with my lack of experience and guided me through all the services. They communicated clearly, and I love my logo! Will definitely return for website support. 👍",
            name: "Becci",
        },
        {
            heading: "Amazing Support, very proactive!",
            quote: "The support was beyond exceptional—very professional and proactive. Their pricing is also very reasonable compared to the market. Extremely satisfied!",
            name: "Gurvinder",
        },
        {
            heading: "Brilliant Work!",
            quote: "They made adjustments exactly how I wanted. Would definitely recommend!",
            name: "Luke Townsend",
        },
        {
            heading: "Outstanding Service",
            quote: "Daniel helped me with my logo, and it looks amazing. He kept me updated throughout the process. I’ll be back for a banner soon!",
            name: "Akaash Ashiq",
        },
        {
            heading: "Exceptional Creativity!",
            quote: "Absolutely loved working with this team. They understood my vision and turned it into a beautiful design. The attention to detail was impressive!",
            name: "Michael Lee",
        },
        {
            heading: "Great Communication & Quality",
            quote: "The team exceeded my expectations! They provided fast responses, professional work, and an outstanding final product. Would highly recommend them!",
            name: "Sarah Thompson",
        }
    ];
    

    return (
        <section className="testimonial-section">
            <div className="container text-center">
                <h2 className="price-heading mb-4">Voices Of Satisfaction</h2>
                <p className="testimonial-subtitle">
                    Discover what our clients are saying about their experiences and the successes we've achieved together, motivating us to deliver excellence with every project.
                </p>

                <div className="testimonial-wrapper">
                    <Swiper
                        spaceBetween={30}
                        loop={true}
                        pagination={{ clickable: true, el: ".testimonial-pagination" }}
                        modules={[Pagination, Autoplay]}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                        }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <SwiperSlide key={index}>
                                <div className="testimonial-card">
                                    <div className="stars">
                                        {[...Array(5)].map((_, i) => <FaStar key={i} color="#00B67A" />)}
                                    </div>
                                    <h4 className="testimonial-heading">{testimonial.heading}</h4>
                                    <p className="testimonial-quote">{testimonial.quote}</p>
                                    <p className="testimonial-name">{testimonial.name}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Pagination Dots - Placed in a Separate Row Below */}
                    <div className="testimonial-pagination"></div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialSection;
