import { useState } from "react"
import "./App.css"

function ProductCard({ product, onBuy }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <p className="category">{product.category}</p>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p className="price">${product.price}</p>
        <button onClick={() => onBuy(product)}>Buy Now</button>
      </div>
    </div>
  )
}

export default function App() {
  const products = [
    {
      id: 1,
      name: "Korean Lip Tint",
      price: 12,
      category: "Korean Makeup",
      description: "Soft gradient lip tint for a natural K-beauty look.",
      image: "https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 2,
      name: "Cushion Foundation",
      price: 24,
      category: "Korean Makeup",
      description: "Lightweight cushion foundation with a dewy finish.",
      image: "https://images.pexels.com/photos/3373746/pexels-photo-3373746.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 3,
      name: "Glitter Eye Shadow",
      price: 14,
      category: "Korean Makeup",
      description: "Shimmery eyeshadow for a cute soft glam style.",
      image: "https://images.pexels.com/photos/2253834/pexels-photo-2253834.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 4,
      name: "Rice Toner",
      price: 18,
      category: "Korean Skincare",
      description: "Gentle toner inspired by Korean skincare routines.",
      image: "https://images.pexels.com/photos/6621335/pexels-photo-6621335.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 5,
      name: "Snail Mucin Essence",
      price: 22,
      category: "Korean Skincare",
      description: "Hydrating essence for soft and glowing skin.",
      image: "https://images.pexels.com/photos/6621461/pexels-photo-6621461.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 6,
      name: "Water Sleeping Mask",
      price: 19,
      category: "Korean Skincare",
      description: "Overnight sleeping mask for hydrated and glowing skin.",
      image: "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ]

  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cardNumber, setCardNumber] = useState("")
  const [cvv, setCvv] = useState("")
  const [expiration, setExpiration] = useState("")
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")

  function handlePurchase(event) {
    event.preventDefault()

    if (name.trim() === "") {
      setMessage("Please enter the cardholder name.")
      return
    }

    if (!/^\d{16}$/.test(cardNumber)) {
      setMessage("Card number must be 16 digits.")
      return
    }

    if (expiration.trim() === "") {
      setMessage("Please enter an expiration date.")
      return
    }

    if (!/^\d{3}$/.test(cvv)) {
      setMessage("CVV must be 3 digits.")
      return
    }

    setMessage("Purchase completed successfully!")
  }

  function continueShopping() {
    setSelectedProduct(null)
    setCardNumber("")
    setCvv("")
    setExpiration("")
    setName("")
    setMessage("")
  }

  return (
    <main>
      <header>
        <h1>Korean Beauty Shop</h1>
        <p>Shop Korean makeup and skincare products</p>
      </header>

      {!selectedProduct ? (
        <section className="products">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onBuy={setSelectedProduct}
            />
          ))}
        </section>
      ) : (
        <section className="checkout-card">
          <button className="back-button" onClick={continueShopping}>
            ← Back to Products
          </button>

          <h2>Checkout</h2>

          <div className="checkout-product">
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div>
              <h3>{selectedProduct.name}</h3>
              <p>{selectedProduct.category}</p>
              <p className="price">${selectedProduct.price}</p>
            </div>
          </div>

          <form onSubmit={handlePurchase}>
            <input
              type="text"
              placeholder="Cardholder Name"
              value={name}
              onChange={event => setName(event.target.value)}
            />

            <input
              type="text"
              placeholder="Card Number"
              value={cardNumber}
              onChange={event => setCardNumber(event.target.value)}
            />

            <input
              type="text"
              placeholder="Expiration Date"
              value={expiration}
              onChange={event => setExpiration(event.target.value)}
            />

            <input
              type="text"
              placeholder="CVV"
              value={cvv}
              onChange={event => setCvv(event.target.value)}
            />

            <button type="submit">Purchase</button>
          </form>

          {message && <p className="message">{message}</p>}

          {message === "Purchase completed successfully!" && (
            <button className="continue-button" onClick={continueShopping}>
              Continue Shopping
            </button>
          )}
        </section>
      )}
    </main>
  )
}