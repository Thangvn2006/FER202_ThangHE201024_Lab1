import "react";
import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { BsCart3 } from "react-icons/bs";

function Header({ cartCount }) {
  return (
    <Navbar expand="lg" sticky="top" className="site-header shadow-sm">
      <Container>
        <Navbar.Brand href="#home" className="brand-logo">
          <span className="brand-icon">✦</span> ShopFashion
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="mx-auto nav-links">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Nav.Link href="#men">Men</Nav.Link>
            <Nav.Link href="#women">Women</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link href="#cart" className="cart-link">
              <BsCart3 size={22} />
              <Badge bg="danger" pill className="cart-badge">
                {cartCount}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
