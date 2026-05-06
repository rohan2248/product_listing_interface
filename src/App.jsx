import { useEffect, useState } from "react";
import ProductCard from "./components/productCard";
const url =
  "https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=10&inc=category%252Cprice%252Cthumbnail%252Cimages%252Ctitle%252Cid&query=mens-watches";
const options = { method: "GET", headers: { accept: "application/json" } };

function App() {
  const [products, setProduct] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(url, options);
        const data = await response.json();
        setProduct(data.data.data);
        console.log(data.data.data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white px-6 py-10">
      {/* Heading */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            Products Listing
          </h1>
          <p className="text-gray-400 mt-2">
            Discover luxury & modern products
          </p>
        </div>

        <button className="bg-white text-black px-5 py-2 rounded-xl font-medium hover:scale-105 transition duration-300">
          Explore
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;
