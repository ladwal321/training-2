import React from "react";
import { TestimonialsData } from "../../mockData/data";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Testimonials = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section id="testimonials" className="py-16 px-6 md:px-12 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12">Testimonials</h2>
      <Slider {...settings}>
        {TestimonialsData.map((data) => (
          <div key={data.id} className="px-4">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <img src={data.img} alt={data.name} className="w-20 h-20 rounded-full mx-auto mb-4" />
              <h3 className="text-xl font-semibold">{data.name}</h3>
              <p className="text-gray-500 mt-2">{data.text}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Testimonials;
