import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Parallax, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Slide = () => {
  return (
    <div className="content-margins grey">
    
      <div className="slider-wrapper">
        <Swiper
          className="swiper-container"
          modules={[Navigation, Parallax, Autoplay, Pagination]}
          navigation
          pagination={{ clickable: true }}
          parallax={true}
          loop={true}
          autoplay={{ delay: 3000 }}
          style={{ width: "100%", height: "80vh" }}
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div
              className="swiper-slide"
              style={{
                backgroundImage: "url(img/background-1.jpg)",
                backgroundSize: "cover",
              }}
            >
              <div className="container">
                <div className="row">
                  <div className="col-sm-6" style={{ textAlign: "left" }}>
                    <div
                      className="cell-view page-height"
                      style={{ height: "530px" }}
                    >
                      <div className="col-xs-b40 col-sm-b80" />
                      <div data-swiper-parallax-x="-600">
                        <div className="col-xs-b5" />
                      </div>
                      <div data-swiper-parallax-x="-500">
                        <h1 className="h1 light" style={{ color: "black" }}>
                          HY 400
                        </h1>
                        <div className="title-underline light left">
                          <span />
                        </div>
                      </div>
                      <div data-swiper-parallax-x="-400">
                        <div className="simple-article size-4 light transparent">
                          <h4 style={{ color: "black" }}>
                            ELECTRONIC VOLTAGE STABILIZER
                          </h4>
                          <ul style={{ color: "black" }}>
                            <li style={{ fontSize: "1.2rem" }}>
                              WORKING RANGE 110VA - 280VA
                            </li>
                            <li style={{ fontSize: "1.2rem" }}>
                              FREQUENCY 50HZ
                            </li>
                            <li style={{ fontSize: "1.2rem" }}>
                              5 YEARS WARRANTY*
                            </li>
                          </ul>
                        </div>
                        <div className="col-xs-b30" />
                      </div>
                      <div data-swiper-parallax-x="-300">
                        <div className="buttons-wrapper">
                          <div
                            className="simple-article size-5 light transparent"
                            style={{ color: "black" }}
                          >
                            BEST PRICE: ₹ 4,999.00
                          </div>

                          {/* Learn More Button */}
                          <a className="button size-2 style-1" href="#">
                            <span className="button-wrapper">
                              <span className="icon">
                                <img src="img/icon-1.png" alt="" />
                              </span>
                              <span className="text">Learn More</span>
                            </span>
                          </a>
                        </div>
                      </div>
                      <div className="col-xs-b40 col-sm-b80" />
                    </div>
                  </div>
                </div>
                <div
                  className="slider-product-preview"
                  data-swiper-parallax-x="-600"
                >
                  <img
                    src="img/stabilizer image/hy400.png"
                    alt="HY 400"
                  />
                </div>
                <div className="empty-space col-xs-b80 col-sm-b0" />
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div
              className="swiper-slide"
              style={{
                backgroundImage: "url(img/background-2.jpg)",
                backgroundSize: "cover",
              }}
            >
              <div className="container">
                <div className="row">
                  <div className="col-sm-6 col-sm-offset-6 col-sm-text-right">
                    <div
                      className="cell-view page-height"
                      style={{ height: "530px" }}
                    >
                      <div className="col-xs-b40 col-sm-b80" />
                      <div data-swiper-parallax-x="-600">
                        <div className="col-xs-b5" />
                      </div>
                      <div data-swiper-parallax-x="-500">
                        <h1 className="h1 light" style={{ color: "black" }}>
                          HY 200
                        </h1>
                        <div className="title-underline light left">
                          <span />
                        </div>
                      </div>
                      <div data-swiper-parallax-x="-400">
                        <div className="simple-article size-4 light transparent">
                          <h4 style={{ color: "black" }}>
                            ELECTRONIC VOLTAGE STABILIZER
                          </h4>
                          <ul style={{ color: "black" }}>
                            <li style={{ fontSize: "1.2rem" }}>
                              WORKING RANGE 110VA - 280VA
                            </li>
                            <li style={{ fontSize: "1.2rem" }}>
                              FREQUENCY 50HZ
                            </li>
                            <li style={{ fontSize: "1.2rem" }}>
                              5 YEARS WARRANTY*
                            </li>
                          </ul>
                        </div>
                        <div className="col-xs-b30" />
                      </div>
                      <div data-swiper-parallax-x="-300">
                        <div className="buttons-wrapper">
                          <div className="simple-article size-5 light transparent">
                            BEST PRICE: ₹ 4,999.00
                          </div>

                          {/* Learn More Button */}
                          <a className="button size-2 style-1" href="#">
                            <span className="button-wrapper">
                              <span className="icon">
                                <img src="img/icon-1.png" alt="" />
                              </span>
                              <span className="text">Learn More</span>
                            </span>
                          </a>
                        </div>
                      </div>
                      <div className="col-xs-b40 col-sm-b80" />
                    </div>
                  </div>
                </div>
                <div
                  className="slider-product-preview align-left"
                  data-swiper-parallax-x="-600"
                >
                  <img
                    src="img/stabilizer image/hy200.png"
                    alt="HY 200"
                  />
                </div>
                <div className="empty-space col-xs-b80 col-sm-b0" />
              </div>
            </div>
          </SwiperSlide>

          {/* Pagination Dots */}
          <div className="swiper-pagination swiper-pagination-white"></div>
        </Swiper>
      </div>
    </div>
  );
};

export default Slide;
