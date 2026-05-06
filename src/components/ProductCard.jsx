const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="thumbnail"
      />

      <div className="title">{product.title}</div>

      <div className="brand">{product.brand}</div>

      <div className="price">₹{product.price}</div>

      <div className="meta">
        ⭐ {product.rating} • {product.discountPercentage}% OFF
      </div>

      <div className="meta">Stock: {product.stock}</div>
    </div>
  );
};

export default ProductCard;