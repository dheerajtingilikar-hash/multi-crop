import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const ImageSlider = () => {
  return (
    <div
      className="w-full max-w-6xl mx-auto my-16"
      data-aos="fade-up"
      data-aos-duration="1200"
    >
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="rounded-2xl shadow-2xl"
      >
        <SwiperSlide>
          <img
            src="https://images.unsplash.com/photo-1589923188900-5a8ec0f6a2f5"
            alt="Crop field"
            className="w-full h-[400px] object-cover rounded-2xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://images.unsplash.com/photo-1608889175191-63f7e8da5e89"
            alt="Farmer"
            className="w-full h-[400px] object-cover rounded-2xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="Agriculture"
            className="w-full h-[400px] object-cover rounded-2xl"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default ImageSlider;
