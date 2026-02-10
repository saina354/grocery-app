import React, { useState } from "react";

function Dashboard() {
  const [page, setPage] = useState("dashboard");
  const [cart, setCart] = useState([]);
  const [paymentDone, setPaymentDone] = useState(false);

  /* ===================== DATA ===================== */
  const fruits = [
    { id: 1, name: "Apple", price: 120, img: "🍎", desc: "Fresh Kashmiri apples" },
    { id: 2, name: "Banana", price: 60, img: "🍌", desc: "Healthy bananas" },
    { id: 3, name: "Mango", price: 150, img: "🥭", desc: "Alphonso mangoes" },
    { id: 4, name: "Orange", price: 80, img: "🍊", desc: "Vitamin C rich" },
    { id: 5, name: "Grapes", price: 90, img: "🍇", desc: "Fresh grapes" },
    { id: 6, name: "Papaya", price: 70, img: "🍈", desc: "Good for digestion" },
    { id: 7, name: "Pineapple", price: 110, img: "🍍", desc: "Sweet pineapple" },
    { id: 8, name: "Watermelon", price: 50, img: "🍉", desc: "Summer fruit" },
    { id: 9, name: "Guava", price: 60, img: "🍏", desc: "Healthy guava" },
    { id: 10, name: "Strawberry", price: 200, img: "🍓", desc: "Fresh strawberries" },
  ];

  const vegetables = [
    { id: 11, name: "Potato", price: 30, img: "🥔", desc: "Fresh potatoes" },
    { id: 12, name: "Tomato", price: 40, img: "🍅", desc: "Red tomatoes" },
    { id: 13, name: "Onion", price: 35, img: "🧅", desc: "Strong onions" },
    { id: 14, name: "Carrot", price: 50, img: "🥕", desc: "Healthy carrots" },
    { id: 15, name: "Cabbage", price: 45, img: "🥬", desc: "Green cabbage" },
    { id: 16, name: "Cauliflower", price: 60, img: "🥦", desc: "Fresh cauliflower" },
    { id: 17, name: "Spinach", price: 25, img: "🌿", desc: "Leafy vegetable" },
    { id: 18, name: "Brinjal", price: 55, img: "🍆", desc: "Purple brinjal" },
    { id: 19, name: "Capsicum", price: 70, img: "🫑", desc: "Green capsicum" },
    { id: 20, name: "Peas", price: 80, img: "🟢", desc: "Fresh peas" },
  ];

  const dairy = [
    { id: 21, name: "Milk", price: 60, img: "🥛", desc: "Pure cow milk" },
    { id: 22, name: "Curd", price: 50, img: "🍶", desc: "Fresh curd" },
    { id: 23, name: "Butter", price: 120, img: "🧈", desc: "Creamy butter" },
    { id: 24, name: "Cheese", price: 200, img: "🧀", desc: "Cheddar cheese" },
    { id: 25, name: "Paneer", price: 180, img: "⬜", desc: "Fresh paneer" },
    { id: 26, name: "Ghee", price: 500, img: "🫙", desc: "Desi ghee" },
    { id: 27, name: "Ice Cream", price: 150, img: "🍨", desc: "Cold ice cream" },
    { id: 28, name: "Milkshake", price: 100, img: "🥤", desc: "Chocolate shake" },
    { id: 29, name: "Cream", price: 90, img: "🍦", desc: "Fresh cream" },
    { id: 30, name: "Yogurt", price: 70, img: "🥣", desc: "Healthy yogurt" },
  ];

  /* ===================== CART LOGIC ===================== */
  const addToCart = (item, qty) => {
    if (qty === 0) return alert("Select quantity");

    const found = cart.find((c) => c.id === item.id);
    if (found) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + qty } : c)));
    } else {
      setCart([...cart, { ...item, qty }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  /* ===================== PRODUCT PAGE ===================== */
  const ProductPage = ({ title, items }) => {
    const [qty, setQty] = useState(Array(items.length).fill(0));

    return (
      <div style={styles.page}>
        <h2>{title}</h2>

        <div style={styles.grid}>
          {items.map((item, i) => (
            <div key={item.id} style={styles.card}>
              <div style={styles.img}>{item.img}</div>
              <h4>{item.name}</h4>
              <p>{item.desc}</p>
              <b>₹ {item.price}</b>

              <div style={styles.qty}>
                <button onClick={() => qty[i] > 0 && setQty(qty.map((q, j) => (j === i ? q - 1 : q)))}>-</button>
                <span>{qty[i]}</span>
                <button onClick={() => setQty(qty.map((q, j) => (j === i ? q + 1 : q)))}>+</button>
              </div>

              <button
                style={styles.btn}
                onClick={() => {
                  addToCart(item, qty[i]);
                  setQty(qty.map((q, j) => (j === i ? 0 : q)));
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        <button onClick={() => setPage("dashboard")}>← Back</button>
      </div>
    );
  };

  /* ===================== PAYMENT PAGE ===================== */
  const PaymentPage = () => {
    const handlePayment = () => {
      setPaymentDone(true);
      alert("Payment Successful!");
    };

    const handlePrint = () => {
      window.print();
    };

    if (paymentDone) {
      return (
        <div style={{ ...styles.page, textAlign: "left" }}>
          <h2>Receipt</h2>
          {cart.map((item) => (
            <p key={item.id}>
              {item.name} × {item.qty} = ₹ {item.qty * item.price}
            </p>
          ))}
          <h3>Total: ₹ {totalPrice}</h3>
          <button onClick={handlePrint}>🖨️ Print Receipt</button>
          <button
            onClick={() => {
              setCart([]);
              setPage("dashboard");
              setPaymentDone(false);
            }}
          >
            Back to Dashboard
          </button>
        </div>
      );
    }

    return (
      <div style={styles.page}>
        <h2>Payment Options</h2>
        <button style={styles.paymentBtn} onClick={handlePayment}>
          Pay ₹ {totalPrice} via UPI
        </button>
        <button style={styles.paymentBtn} onClick={handlePayment}>
          Pay ₹ {totalPrice} via Card
        </button>
        <button style={styles.paymentBtn} onClick={handlePayment}>
          Pay ₹ {totalPrice} via NetBanking
        </button>
        <button onClick={() => setPage("cart")}>← Back</button>
      </div>
    );
  };

  /* ===================== PAGE ROUTING ===================== */
  if (page === "fruits") return <ProductPage title="Fruits" items={fruits} />;
  if (page === "vegetables") return <ProductPage title="Vegetables" items={vegetables} />;
  if (page === "dairy") return <ProductPage title="Dairy" items={dairy} />;
  if (page === "payment") return <PaymentPage />;

  if (page === "cart") {
    return (
      <div style={{ ...styles.page, background: "#cce6ff", color: "black" }}>
        <h2>🛒 Orders</h2>

        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <>
            {cart.map((item) => (
              <p key={item.id}>
                {item.name} × {item.qty} = ₹ {item.qty * item.price}
                <button onClick={() => removeItem(item.id)}> ❌ </button>
              </p>
            ))}
            <h3>Total: ₹ {totalPrice}</h3>
            <button style={styles.paymentBtn} onClick={() => setPage("payment")}>
              Proceed to Payment
            </button>
          </>
        )}

        <button onClick={() => setPage("dashboard")}>← Back</button>
      </div>
    );
  }

  /* ===================== DASHBOARD ===================== */
  return (
    <div style={styles.dashboard}>
      <h2>Dashboard</h2>
      <p>🛒 Items: {cart.length}</p>

      <div style={styles.grid}>
        <div style={styles.box} onClick={() => setPage("fruits")}>
          Fruits
        </div>
        <div style={styles.box} onClick={() => setPage("vegetables")}>
          Vegetables
        </div>
        <div style={styles.box} onClick={() => setPage("dairy")}>
          Dairy
        </div>
        <div style={styles.box} onClick={() => setPage("cart")}>
          Orders
        </div>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */
const styles = {
  dashboard: { background: "blue", minHeight: "100vh", padding: 40, color: "white", textAlign: "center" },
  page: { padding: 40, textAlign: "center", background: "#e0f0ff", borderRadius: 10 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,200px)", gap: 20, justifyContent: "center" },
  box: { background: "white", color: "black", padding: 30, borderRadius: 10, cursor: "pointer" },
  card: { background: "white", padding: 15, borderRadius: 10 },
  img: { fontSize: 30 },
  qty: { display: "flex", gap: 10, justifyContent: "center" },
  btn: { marginTop: 10, padding: "8px 15px", cursor: "pointer" },
  paymentBtn: { padding: "10px 20px", margin: 10, cursor: "pointer", background: "green", color: "white", border: "none", borderRadius: 5 },
};

export default Dashboard;
