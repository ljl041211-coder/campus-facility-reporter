import { getCategory } from '../constants/categories.js'

/**
 * The cartoon icon of a problem category. It is decorative (empty alt text):
 * the category name is always shown as text next to it.
 */
export default function CategoryIcon({ categoryId, size = 28 }) {
  return (
    <img
      src={getCategory(categoryId).icon}
      alt=""
      width={size}
      height={size}
      className="category-icon"
    />
  )
}
