import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';

const API_URL = 'http://localhost:5000/products';

function App() {
  const [products, setProducts] = useState([]);
  const [colors, setColors] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);

  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortOrder, setSortOrder] = useState(''); // asc / desc
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [totalCount, setTotalCount] = useState(0);

  // fetch products
  const fetchProducts = async () => {
    try {
      let url = `${API_URL}?_page=${page}&_limit=${limit}`;

      if (selectedColors.length)
        url += selectedColors.map((c) => `&color=${c}`).join('');
      if (selectedBrands.length)
        url += selectedBrands.map((b) => `&brand=${b}`).join('');
      if (selectedCategories.length)
        url += selectedCategories.map((cat) => `&category=${cat}`).join('');
      if (sortOrder) url += `&_sort=price&_order=${sortOrder}`;

      const res = await axios.get(url);
      setProducts(res.data);
      setTotalCount(Number(res.headers['x-total-count']));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFilters = async () => {
    try {
      const res = await axios.get(API_URL);
      const allProducts = res.data;

      setColors([...new Set(allProducts.map((p) => p.color))]);
      setBrands([...new Set(allProducts.map((p) => p.brand))]);
      setCategories([...new Set(allProducts.map((p) => p.category))]);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFilters();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [selectedColors, selectedBrands, selectedCategories, sortOrder, page]);

  const handleLike = async (id, currentLikes) => {
    try {
      await axios.patch(`${API_URL}/${id}`, { likes: currentLikes + 1 });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleSelection = (value, selectedArray, setSelectedArray) => {
    setPage(1);
    if (selectedArray.includes(value)) {
      setSelectedArray(selectedArray.filter((v) => v !== value));
    } else {
      setSelectedArray([...selectedArray, value]);
    }
  };

  const totalPages = totalCount > 0 ? Math.ceil(totalCount / limit) : 0;

  return (
    <div>
      <Navbar />

      <div className="flex min-h-screen bg-gray-100">
        <div className="w-64 bg-white p-4 shadow">
          <h2 className="text-xl font-bold mb-4">Filterlar</h2>
          {/* Categories */}{' '}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Kategoriya</h3>{' '}
            {categories.map((cat) => (
              <label
                key={cat}
                className="flex items-center mb-1 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedCategories.includes(cat)}
                  onChange={() =>
                    toggleSelection(
                      cat,
                      selectedCategories,
                      setSelectedCategories
                    )
                  }
                />
                {cat}
              </label>
            ))}
          </div>
          {/* Brands */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Brand</h3>
            {brands.map((b) => (
              <label key={b} className="flex items-center mb-1 cursor-pointer">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedBrands.includes(b)}
                  onChange={() =>
                    toggleSelection(b, selectedBrands, setSelectedBrands)
                  }
                />
                {b}
              </label>
            ))}
          </div>
          {/* Colors */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Rang</h3>
            {colors.map((c) => (
              <label key={c} className="flex items-center mb-1 cursor-pointer">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedColors.includes(c)}
                  onChange={() =>
                    toggleSelection(c, selectedColors, setSelectedColors)
                  }
                />
                {c}
              </label>
            ))}
          </div>
          {/* Sort */}
          <div>
            <h3 className="font-semibold mb-2">Narx bo‘yicha saralash</h3>
            <select
              value={sortOrder}
              onChange={(e) => {
                setPage(1);
                setSortOrder(e.target.value);
              }}
              className="border p-1 rounded w-full"
            >
              <option value="">Default</option>
              <option value="asc">Eng arzon</option>
              <option value="desc">Eng qimmat</option>
            </select>
          </div>
        </div>
        {/* Products */}
        <div className="flex-1 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white p-4 rounded shadow flex flex-col"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-40 object-contain mb-2"
                />
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-gray-600">{p.brand}</p>
                <p className="text-gray-800 font-semibold">{p.price} UZS</p>
                <div className="flex items-center mt-2">
                  <button
                    onClick={() => handleLike(p.id, p.likes)}
                    className="text-red-500 mr-2"
                  >
                    ❤️ {p.likes}
                  </button>
                  <span className="ml-auto">{p.rating} ⭐</span>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="px-3 py-1 mx-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 mx-1 border rounded ${
                  page === i + 1 ? 'bg-blue-500 text-white' : ''
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages}
              className="px-3 py-1 mx-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
