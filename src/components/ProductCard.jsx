import "react";
import { Card, Button } from "react-bootstrap";
import { BsCartPlus, BsCartCheck } from "react-icons/bs";

function ProductCard({ product, onAddToCart, added }) {
  const statusColor =
    product.status === "In Stock"
      ? "success"
      : product.status === "Low Stock"
      ? "warning"
      : "danger";

  return (
    <Card className="product-card h-100">
      <div className="product-img-wrap">
        <Card.Img variant="top" src={product.image} alt={product.name} className="product-img" />
        <span className={`status-badge badge bg-${statusColor}`}>{product.status}</span>
      </div>
      <Card.Body className="d-flex flex-column">
        <div className="product-category">{product.category}</div>
        <Card.Title className="product-name">{product.name}</Card.Title>
        <Card.Text className="product-price">${product.price.toFixed(2)}</Card.Text>
        <Button
          className={`mt-auto add-btn ${added ? "added" : ""}`}
          onClick={() => onAddToCart(product)}
          disabled={added || product.status === "Out of Stock"}
          variant={added ? "secondary" : "dark"}
        >
          {added ? (
            <><BsCartCheck className="me-2" />Added to Cart</>
          ) : product.status === "Out of Stock" ? (
            "Unavailable"
          ) : (
            <><BsCartPlus className="me-2" />Add to Cart</>
          )}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
