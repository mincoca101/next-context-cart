"use client";

import { useCart } from "./CartContext";

export default function Home() {
  const { items, addItem, decreaseItem, removeItem, clearCart } = useCart();

  const products = [
    { id: 1, name: "Áo thun", price: 100 },
    { id: 2, name: "Quần jean", price: 200 },
    { id: 3, name: "Giày sneaker", price: 300 },
  ];

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      {/* ===== HEADER ===== */}
      <header style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Shop</h1>
        <div>
          Cart: {totalQuantity} sản phẩm
        </div>
      </header>

      {/* ===== SẢN PHẨM ===== */}
      <h2 style={{ marginTop: "20px" }}>Sản phẩm</h2>
      {products.map(p => (
        <div key={p.id}>
          {p.name} - Giá: {p.price}
          <button onClick={() => addItem(p)}>+</button>
        </div>
      ))}

      {/* ===== CART LUÔN HIỂN THỊ ===== */}
      <div style={{ marginTop: "20px", border: "1px solid gray", padding: "10px" }}>
        <h2>Giỏ hàng</h2>

        {items.length === 0 && <p>Giỏ hàng trống</p>}

        {items.map(item => (
          <div key={item.id}>
            {item.name} | SL: {item.quantity} | Giá: {item.price} | Tổng: {item.price * item.quantity}
            <button onClick={() => addItem(item)}>+</button>
            <button onClick={() => decreaseItem(item.id)}>-</button>
            <button onClick={() => removeItem(item.id)}>X</button>
          </div>
        ))}

        {items.length > 0 && (
          <div style={{ marginTop: "10px" }}>
            <p>Tổng số lượng: {totalQuantity}</p>
            <p>Tổng tiền: {totalPrice}</p>
            <button onClick={clearCart}>Clear cart</button>
          </div>
        )}
      </div>

      
    </div>
  );
}
