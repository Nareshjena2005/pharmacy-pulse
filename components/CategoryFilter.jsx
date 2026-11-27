'use client'

export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-150 border ${
            active === cat
              ? 'bg-orange-500 text-white border-orange-500 shadow-orange'
              : 'bg-white text-gray-600 border-gray-200 hover:border-orange-400 hover:text-orange-600'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
