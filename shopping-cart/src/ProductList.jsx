import { useState } from 'react'
import styles from './ProductList.module.css'

export const ProductList = () => {

  const [products] = useState([
    { id: 1, name: 'T-Shirt', price: 20 },
    { id: 2, name: 'Sneakers', price: 60 },
    { id: 3, name: 'Cap', price: 15 },
  ])

  const [cart, setCart] = useState([])

  const handleAddToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id)

    if (existing) {
      setCart(cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const handleDecrease = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      ).filter((item) => item.quantity > 0)
    )
  }

  const handleIncrease = (id) => {
    setCart(cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ))
  }

  const handleRemove = (id) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className={styles.container}>
      <h1>Product List</h1>
      <ul className={styles.productGrid}>
        {products.map((product) => (
          <li className={styles.productCard} key={product.id}>
            {product.name} - ${product.price}
            <br />
            <button className={styles.addButton} onClick={() => handleAddToCart(product)}>Add to Cart</button>
          </li>
        ))}
      </ul>

      <div className={styles.cartSection}>
        <h2>Shopping Cart</h2>
        <ul>
          {cart.map((item) => (
            <li className={styles.cartItem} key={item.id}>
              <span>{item.name} - ${item.price} x {item.quantity}</span>
              <span>
                <button className={styles.qtyButton} onClick={() => handleDecrease(item.id)}>-</button>
                <button className={styles.qtyButton} onClick={() => handleIncrease(item.id)}>+</button>
                <button className={styles.removeButton} onClick={() => handleRemove(item.id)}>Remove</button>
              </span>
            </li>
          ))}
        </ul>
        <h3 className={styles.total}>Total: ${total.toFixed(2)}</h3>
      </div>
    </div>
  )
}