import { useEffect, useState } from "react";
import axios from "axios";
import ProductGrid from "./components/ProductGrid";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "https://api.freeapi.app/api/v1/public/randomproducts"
      );

      setProducts(res.data.data.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h1>Products</h1>

      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}

export default App;