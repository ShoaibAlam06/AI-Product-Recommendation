import { useState } from "react";

function UserForm({ onSubmit }) {
  const [city, setCity] = useState("");
  const [interest, setInterest] = useState("");

  const handleSubmit = () => {
    onSubmit({
      city,
      interest,
    });
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Interest"
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Get Recommendations
      </button>
    </div>
  );
}

export default UserForm;