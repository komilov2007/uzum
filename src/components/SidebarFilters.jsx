export default function SidebarFilters() {
  return (
    <aside className="w-64 bg-white border border-gray-200 rounded-xl p-4 select-none">
      {/* КАТЕГОРИИ */}
      <h2 className="text-[15px] font-semibold mb-3">Категории</h2>

      <ul className="text-[14px] space-y-1 text-gray-700">
        <li className="cursor-pointer">🔹 Все категории</li>
        <li className="cursor-pointer font-semibold text-purple-600">
          Бытовая техника
        </li>
        <li className="cursor-pointer">Климатическая техника</li>
        <li className="cursor-pointer">Крупная бытовая техника</li>
        <li className="cursor-pointer">Гигиена и здоровье</li>
        <li className="cursor-pointer">Уход за одеждой</li>
        <li className="cursor-pointer">Техника для красоты</li>
      </ul>

      {/* НАРХ */}
      <div className="mt-6">
        <h3 className="text-[15px] font-semibold mb-3">Цена, сум</h3>

        <input
          type="range"
          className="w-full accent-purple-600"
          min="5000"
          max="5000000"
        />

        <div className="flex justify-between text-[13px] text-gray-500 mt-1">
          <span>5 000</span>
          <span>5 000 000</span>
        </div>
      </div>

      {/* ЦВЕТ */}
      <div className="mt-6">
        <h3 className="text-[15px] font-semibold mb-2">Цвет</h3>

        <div className="space-y-1 text-[14px]">
          {[
            'Коричневый',
            'Красный',
            'Зелёный',
            'Жёлтый',
            'Синий',
            'Розовый',
          ].map((color) => (
            <label
              key={color}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input type="checkbox" className="accent-purple-600" />
              {color}
            </label>
          ))}
        </div>
      </div>

      {/* БРЕНД */}
      <div className="mt-6">
        <h3 className="text-[15px] font-semibold mb-2">Бренд</h3>

        <div className="space-y-1 text-[14px]">
          {['bomtaste', 'GEME', 'DEMARK', 'BRODENT', 'Нолик', 'Jabro'].map(
            (brand) => (
              <label
                key={brand}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input type="checkbox" className="accent-purple-600" />
                {brand}
              </label>
            )
          )}
        </div>
      </div>

      {/* СТРАНА */}
      <div className="mt-6">
        <h3 className="text-[15px] font-semibold mb-2">Страна производства</h3>

        <div className="space-y-1 text-[14px]">
          {['Австралия', 'Англия', 'Китай', 'Россия', 'Южная Корея'].map(
            (c) => (
              <label key={c} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-purple-600" />
                {c}
              </label>
            )
          )}
        </div>
      </div>
    </aside>
  );
}
