// src/components/Heroslider.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Link } from "react-router";
// images (src/assets/)
import himg1 from "../assets/himg1.png";
import himg2 from "../assets/himg2.png";
import himg3 from "../assets/himg3.png";


const sliderData = [
  {
    id: 1,
    image: himg1,
    alt: "Add a Dish, Brighten Someone’s Day",
    title: "Add a Dish, Brighten Someone’s Day",
    description:
      "Easily share your homemade meals with neighbors in need. Every dish you contribute helps nourish your community and spreads kindness.",
  },
  {
    id: 2,
    image: himg2,
    alt: "Keep Track, Keep Sharing",
    title: "Keep Track, Keep Sharing",
    description:
      "Manage the meals you’ve shared, update availability, and make sure your contributions reach those who need them most efficiently.",
  },
  {
    id: 3,
    image: himg3,
    alt: "Explore & Enjoy Community Flavors",
    title: "Explore & Enjoy Community Flavors",
    description:
      "Browse a variety of dishes shared by your neighbors, discover new favorites, and connect with the people behind each meal.",
  },
];

export default function Heroslider() {
  return (
    <div className="relative w-full overflow-hidden rounded-box shadow-xl">
      <Swiper
        modules={[Pagination, Autoplay, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        pagination={{ clickable: true }}
        navigation={true}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        className="mySwiper h-[300px] lg:h-[400px] xl:h-[500px]"
      >
        {sliderData.map((slide) => (
          <SwiperSlide key={slide.id}>
            {/* Background-image approach (works with imported assets) */}
            <div
              className="relative w-full h-full bg-cover bg-center flex items-center justify-center px-4 py-8"
              style={{ backgroundImage: `url(${slide.image})` }} // <-- fixed syntax (backticks)
              role="img"
              aria-label={slide.alt}
            >
              {/* overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* text content */}
              <div className="relative z-10 text-center text-white max-w-sm sm:max-w-md md:max-w-2xl px-2">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 drop-shadow-lg leading-tight">
                  {slide.title}
                </h2>

                <p className="text-base sm:text-lg mb-6 sm:mb-8 drop-shadow-md">
                  {slide.description}
                </p>

                <Link
                to="/view-all-foods"
                  className=" btn bg-[linear-gradient(135deg,#CF723F,#D98E63,#A6A971,#7E9A67,#6B8E63)] 
                  hover:bg-[linear-gradient(135deg,#d98357,#e5a97b,#b6b880,#8fa976,#7aa173)] btn-sm sm:btn-lg transform transition-transform duration-300 hover:scale-105"
                >
                  View All Foods
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
