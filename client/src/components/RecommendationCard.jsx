function RecommendationCard({ product }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>

      <p>
        <strong>Category:</strong> {product.category}
      </p>

      <p>
        <strong>City:</strong> {product.city}
      </p>
    </div>
  );
}

export default RecommendationCard;