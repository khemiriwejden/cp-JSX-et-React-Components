import product from "../Product.jsx";

function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      style={{ width: "200px" }}
    />
  );
}

export default Image;