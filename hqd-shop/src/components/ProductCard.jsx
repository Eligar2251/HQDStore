import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} onError={(e) => {
          e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%23667eea" width="200" height="200"/><text fill="white" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="14">HQD</text></svg>'
        }} />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-flavors">
          <span>Вкусы: </span>
          {product.flavors.slice(0, 3).join(', ')}
          {product.flavors.length > 3 && '...'}
        </div>
        <div className="product-footer">
          <span className="product-price">{product.price} ₽</span>
          <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
            В корзину
          </button>
        </div>
      </div>
    </div>
  )
}
