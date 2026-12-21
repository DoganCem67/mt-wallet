// Category chips: tap one to choose it. Used in the forms.
function CategoryPicker({ categories, value, onChange }) {
  return (
    <div className="category-picker">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={value === category.id ? 'selected' : ''}
          aria-pressed={value === category.id}
          style={{ '--category-color': category.color }}
          onClick={() => onChange(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  )
}

export default CategoryPicker
