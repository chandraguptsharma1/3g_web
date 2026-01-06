import React, { Component } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { motion } from "framer-motion";

import { styles } from "../../Style/style";

import { fadeIn, textVariant } from "../../utils/motion";

const testimonials = [
  {
    id: 1,
    quote: "The best experience ever",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce auctor nisi eget ornare ultrices. Proin laoreet ultrices nunc vel dapibus.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Mary Johnson",
    title: "CEO, Acme Inc.",
  },
  {
    id: 1,
    quote: "The best experience ever",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce auctor nisi eget ornare ultrices. Proin laoreet ultrices nunc vel dapibus.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Mary Johnson",
    title: "CEO, Acme Inc.",
  },
  {
    id: 1,
    quote: "The best experience ever",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce auctor nisi eget ornare ultrices. Proin laoreet ultrices nunc vel dapibus.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Mary Johnson",
    title: "CEO, Acme Inc.",
  },
  {
    id: 1,
    quote: "The best experience ever",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce auctor nisi eget ornare ultrices. Proin laoreet ultrices nunc vel dapibus.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Mary Johnson",
    title: "CEO, Acme Inc.",
  },
  {
    id: 1,
    quote: "The best experience ever",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce auctor nisi eget ornare ultrices. Proin laoreet ultrices nunc vel dapibus.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Mary Johnson",
    title: "CEO, Acme Inc.",
  },
  // Add more testimonials here
];

const Testimonal = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000, // Slow down the slide transition
    slidesToShow: 3, // Show 3 slides at a time
    slidesToScroll: 1, // Scroll 1 slide at a time
    autoplay: true,
    autoplaySpeed: 4000, // Slow down the autoplay speed
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3, // Show 3 slides on medium screens
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2, // Show 2 slides on small screens
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1, // Show 1 slide on extra small screens
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    // <div className="max-w-6xl mx-auto">
    //   <div className="text-center pt-5">
    //     <h2>Testimonial</h2>
    //     <h2>Here's what our customers said</h2>
    //     <p>
    //       Testimonials is a great way to increase brand trust and awareness. Use
    //       this section to highlight your popular customers.
    //     </p>
    //   </div>

    // </div>

    <div className={`mt-12 bg-black rounded-[20px]`}>
      <div
        className={`bg-tertiary rounded-2xl ${styles.padding} min-h-[300px]`}
      >
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>What others say</p>
          <h2 className={styles.sectionHeadText}>Testimonials.</h2>
        </motion.div>
        <Slider {...settings}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="p-4">
              <div className="h-64 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg overflow-hidden flex items-center">
                <div className="px-8 text-center">
                  <p className="text-lg font-medium text-white mb-2">
                    "{testimonial.quote}"
                  </p>
                  <p className="text-white">{testimonial.text}</p>
                  <div className="mt-4 flex justify-center items-center">
                    <img
                      className="h-10 w-10 rounded-full mr-4"
                      src={testimonial.image}
                      alt={`Avatar of ${testimonial.name}`}
                    />
                    <div>
                      <p className="text-white font-medium">
                        {testimonial.name}
                      </p>
                      <p className="text-gray-200">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonal;
