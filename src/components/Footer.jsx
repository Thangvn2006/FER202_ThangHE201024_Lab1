import "react";
import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <Row className="gy-4 align-items-start">
          <Col md={4}>
            <div className="footer-brand">
              <img src="https://thumbs.dreamstime.com/b/lets-shopping-logo-design-template-shop-icon-135610500.jpg" alt="ShopFashion Logo" className="footer-logo-img" />
              <span className="footer-brand-name">ShopFashion</span>
            </div>
            <p className="footer-tagline">Web chỉ mang tính chất minh họa, tôi không chịu trách nhiệm về bản quyền hình ảnh</p>
          </Col>
          <Col md={4} className="footer-links-col">
            <h6 className="footer-heading">Quick Links</h6>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#men">Men</a></li>
              <li><a href="#women">Women</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </Col>
          <Col md={4}>
            <h6 className="footer-heading">Student Info</h6>
            <ul className="footer-info">
              <li><span>Name:</span> Ngô Bách Thắng</li>
              <li><span>Student ID:</span> HE201024</li>
              <li><span>Class:</span> SE2004</li>
              <li><span>Email:</span> trangthangtuong@gmail.com</li>
            </ul>
          </Col>
        </Row>
        <hr className="footer-divider" />
        <p className="footer-copy">This website is for illustrative purposes only; I am not responsible for image copyright.</p>
      </Container>
    </footer>
  );
}

export default Footer;
