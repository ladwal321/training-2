import React from "react";

const Banner = ({ image, title, subtitle }) => {
  return (
    <section
      className="relative bg-cover bg-center py-28"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="bg-black/40 text-center py-16 px-6 md:px-12 rounded-xl max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{title}</h2>
        <p className="text-white text-lg md:text-xl">{subtitle}</p>
      </div>
    </section>
  );
};

export default Banner;
