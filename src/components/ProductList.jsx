import "react";
import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";
import products from "../data/products";

function ProductList({ cartItems, onAddToCart }) {
  return (
    <section id="products" className="product-section">
      <Container>
        <div className="section-header text-center mb-5">
          <p className="section-eyebrow">Curated for You</p>
          <h2 className="section-title">Our Collection</h2>
        </div>
        <Row className="g-4">
          {products.map((product) => (
            <Col key={product.id} xs={12} sm={6} lg={3}>
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                added={cartItems.some((item) => item.id === product.id)}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default ProductList;