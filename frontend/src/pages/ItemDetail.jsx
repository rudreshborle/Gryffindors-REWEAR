import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/items/${id}`)
      .then((res) => setItem(res.data))
      .catch((err) => console.error("Fetch Error:", err));
  }, [id]);

  const handleSwap = (type) => {
    axios
      .post(`http://localhost:8000/items/${id}/swap`, {
        user_id: 1, // Replace with real logged-in user ID when auth is added
        item_id: id,
        type: type,
      })
      .then((res) => alert(res.data.message))
      .catch((err) => console.error("Swap Error:", err));
  };

  if (!item) return <div className="text-center mt-10 text-gray-600">Loading...</div>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <img
        src={item.image_url}
        alt={item.title}
        className="w-full max-h-[400px] object-cover rounded-xl"
      />
      <h2 className="text-2xl font-bold mt-4">{item.title}</h2>
      <p className="text-gray-700 mt-2">{item.description}</p>
      <p className="text-sm text-gray-500 mt-1">
        Size: {item.size} | Condition: {item.condition}
      </p>
      <p className="text-sm text-gray-500">Tags: {item.tags}</p>
      <p className="text-sm mt-2 font-semibold">
        Availability:{" "}
        <span className={item.available ? "text-green-600" : "text-red-600"}>
          {item.available ? "Available" : "Unavailable"}
        </span>
      </p>
      <p className="text-sm mt-2">Uploader ID: {item.uploader_id}</p>

      <div className="mt-4 flex gap-4">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          onClick={() => handleSwap("swap")}
          disabled={!item.available}
        >
          Request Swap
        </button>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
          onClick={() => handleSwap("redeem")}
          disabled={!item.available}
        >
          Redeem via Points
        </button>
      </div>
    </div>
  );
}

export default ItemDetail;
