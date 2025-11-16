// components/Navbar.jsx
export default function Navbar() {
  return (
    <header className="w-full shadow bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-2xl font-semibold text-purple-600">Uzum market</h1>

        <input
          className="w-1/2 border px-4 py-2 rounded-lg"
          placeholder="Ixtiyoriy mahsulot qidirish..."
        />

        <div className="flex gap-4">
          <button>Profil</button>
          <button>Savat</button>
        </div>
      </div>
    </header>
  );
}
