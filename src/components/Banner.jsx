import "react";
import { Carousel } from "react-bootstrap";

const slides = [
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSetsic27P3jGDCxq_pkoQfptDG2out-097iA&s",
    title: "FASHION COLLENTION 2026",
    description: "Discover the latest fation trends for 2026",
  },
  {
    image: "https://img.freepik.com/free-psd/summer-sale-up-50-percent-off-social-media-post-template_47987-14194.jpg?semt=ais_hybrid&w=740&q=80",
    title: "SUMMER SALE UP TO 50%",
    description: "Enjoy special discounts on selected products",
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEkr_nNmChfSo28ypYjfmsjxuIUqhUEWoKeA&s",
    title: "NEW ARRIVALS",
    description: "Explore our newest clothing collection.",
  },
];

function Banner() {
  return (
    <Carousel
      indicators
      controls
      interval={3500}
      className="site-banner"
      fade
    >
      {slides.map((slide, idx) => (
        <Carousel.Item key={idx}>
          <div
            className="banner-img"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <Carousel.Caption className="banner-caption">
            <h2>{slide.title}</h2>
            <p>{slide.description}</p>
            <button className="btn banner-btn">Shop Now</button>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default Banner;
