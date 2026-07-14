import { useState } from "react";
import "./App.css";
import UserForm from "./components/UserForm";
import RecommendationCard from "./components/RecommendationCard";

function App() {
  const [products, setProducts] = useState([]);

  const fetchRecommendations = async (userData) => {
    try {
      const response = await fetch("http://localhost:5000/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error(error);
      alert("Backend is not running.");
    }
  };

  return (
    <div className="container">
      <h1>AI Product Recommendation Widget</h1>

      <UserForm onSubmit={fetchRecommendations} />

      <div className="products">
        {products.length === 0 ? (
          <p>No recommendations yet.</p>
        ) : (
          products.map((product) => (
            <RecommendationCard
              key={product.id}
              product={product}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;