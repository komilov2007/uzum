// components/ProductCard.jsx
export default function ProductCard({ product }) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-sm bg-white hover:shadow-lg transition">
      <img
        src={product.image}
        alt=""
        className="w-full h-48 object-cover bg-gray-100"
      />

      <div className="p-3">
        <h3 className="font-semibold line-clamp-2">{product.title}</h3>

        <div className="mt-2 text-purple-600 font-bold text-lg">
          {product.price.toLocaleString()} сум
        </div>

        <button className="mt-3 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">
          🛒 Savatga
        </button>
      </div>
    </div>
  );
}
