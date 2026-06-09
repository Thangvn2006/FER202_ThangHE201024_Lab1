import "react";
import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <Row className="gy-4 align-items-start">
          <Col md={4}>
            <div className="footer-brand">✦ ShopFashion</div>
            <p className="footer-tagline">Trang web chỉ dùng để test Lab, ko có tác dụng mua bán thật sự</p>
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
              <li><span>Class:</span> FER202_SE2004</li>
              <li><span>Email:</span> trangthangtuong@gmail.com</li>
            </ul>
          </Col>
        </Row>
        <hr className="footer-divider" />
        <p className="footer-copy">© 2025 ShopFashion. All rights reserved.</p>
      </Container>
    </footer>
  );
}

export default Footer;
