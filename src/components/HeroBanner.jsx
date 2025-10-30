import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { useFetchBanners } from "../Hooks/useUser";
import { Link } from "react-router";

const HeroBanner = () => {
  const { data } = useFetchBanners();

  return (
    <div className="relative mx-auto mt-[70px] p-2 bg-linear-to-b from-[#f4f4f8] to-[#eef2ff]">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={false}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {data?.banner.length > 0 &&
          data?.banner.map((banner, idx) => (
            <SwiperSlide id={banner._id || idx}>
              <div className="relative max-sm:aspect-[3/2] aspect-[12/2] rounded-2xl m-2 overflow-hidden">
                <img
                  src={banner.banner?.url
                    ?.replace(/^http:\/\//, "https://")
                    ?.replace("/upload/", "/upload/f_auto,q_auto/")}
                  alt={banner.title}
                  loading="eager" // load hero image early...
                  fetchPriority="high"
                  width={1280}
                  height={384}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {/* Overlay */}
                <div className=" w-full h-full absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white px-4">
                  <div key={banner._id} className="text-center ">
                    <h2 className="max-sm:text-xl text-2xl font-bold">
                      {banner.title}
                    </h2>
                    <p className="max-sm:text-base text-lg mt-2">
                      {banner.subtitle}
                    </p>
                    <Link
                      to={`/category/${banner.category}`}
                      className="mt-4 inline-block bg-[#7ed88a20] backdrop-blur px-4 py-2 rounded-lg hover:bg-[#52be76] active:bg-[#52be76] cursor-pointer transition"
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
      </Swiper>
    </div>
  );
};

export default HeroBanner;
