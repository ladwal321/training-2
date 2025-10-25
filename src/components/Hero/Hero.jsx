import React from "react";
import BgImage from "../../assets/bg.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="h-screen flex items-center justify-center text-center bg-cover bg-center relative"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <div className="bg-black/80 p-6 md:p-12 rounded-xl max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Transform Your Body, Transform Your Life
        </h1>
        <p className="text-white text-lg md:text-xl">
          Join our gym and achieve your fitness goals with professional trainers,
          modern equipment, and a supportive environment.
        </p>
      </div>
    </section>
  );
};

export default Hero;
