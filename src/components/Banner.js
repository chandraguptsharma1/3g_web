import headerImg from "../assets/img/chanacky.png";
import slider2 from "../assets/slider/Slider2.png";
import slider3 from "../assets/slider/Slider3.png";
import bannerBg from "../assets/img/banner-bg.png";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const Banner = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    pauseOnHover: false,
  };

  const slides = [
    {
      id: 1,
      image: headerImg,
      title: "Empower Every Learner: Personalized Pathways to Success",
      desc: "Smart, engaging and student-focused educational content designed to improve learning outcomes and build stronger understanding.",
    },
    {
      id: 2,
      image: slider2,
      title: "Discover, Engage, Achieve: Learning that Inspires!",
      desc: "Interactive and meaningful content that helps students stay curious, confident and ready for academic growth.",
    },
    {
      id: 3,
      image: slider3,
      title: "Quality Content That Drives Better Learning Outcomes",
      desc: "We create updated, practical and impactful educational resources that support teachers, schools and students.",
    },
  ];

  return (
    <section
      id="home"
      className="banner-section w-full overflow-hidden text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.72)), url(${bannerBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Slider {...settings}>
        {slides.map((slide) => (
          <div key={slide.id}>
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
              <div className="grid min-h-[calc(100vh-140px)] grid-cols-1 items-center gap-6 md:grid-cols-2 lg:gap-10">
                <div className="text-center md:text-left">
                  <span className="inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300">
                    Welcome to 3G Content
                  </span>

                  <h1 className="mt-4 max-w-[500px] text-2xl font-bold leading-tight md:text-3xl lg:text-4xl">
                    {slide.title}
                  </h1>

                  <p className="mt-3 max-w-[500px] text-sm leading-6 text-white/80 md:text-base">
                    {slide.desc}
                  </p>
                </div>

                <div className="flex justify-center md:justify-end">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-auto w-full max-w-[180px] object-contain md:max-w-[240px] lg:max-w-[300px]"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};