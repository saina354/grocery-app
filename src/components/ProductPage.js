// 📋 Copy-Paste Ready Code
import React from "react";
import { useParams } from "react-router-dom";

const products = {
  fruits: [
    { name: "Apple", price: 120, img: "🍎" },
    { name: "Banana", price: 60, img: "🍌" },
    { name: "Mango", price: 150, img: "🥭" },
    { name: "Orange", price: 80, img: "🍊" },
    { name: "Grapes", price: 90, img: "🍇" },
    { name: "Papaya", price: 70, img: "🍈" },
    { name: "Pineapple", price: 110, img: "🍍" },
    { name: "Watermelon", price: 50, img: "🍉" },
    { name: "Guava", price: 60, img: "🍏" },
    { name: "Strawberry", price: 200, img: "🍓" },
  ],

  vegetables: [
    { name: "Potato", price: 30, img: "🥔" },
    { name: "Onion", price: 40, img: "🧅" },
    { name: "Tomato", price: 35, img: "🍅" },
    { name: "Carrot", price: 50, img: "🥕" },
    { name: "Cabbage", price: 45, img: "🥬" },
    { name: "Cauliflower", price: 60, img: "🥦" },
    { name: "Spinach", price: 25, img: "🌿" },
    { name: "Brinjal", price: 40, img: "🍆" },
    { name: "Peas", price: 70, img: "🫛" },
    { name: "Capsicum", price: 55, img: "🫑" },
  ],

  dairy: [
    { name: "Milk", price: 55, img: "🥛" },
    { name: "Curd", price: 60, img: "🍶" },
    { name: "Paneer", price: 380, img: "🧀" },
    { name: "Butter", price: 250, img: "🧈" },
    { name: "Cheese", price: 320, img: "🧀" },
    { name: "Ghee", price: 520, img: "🫙" },
    { name: "Lassi", price: 40, img: "🥤" },
    { name: "Ice Cream", price: 180, img: "🍨" },
    { name: "Cream", price: 90, img: "🥛" },
    { name: "Flavoured Milk", price: 35, img: "🧃" },
  ],
};

function ProductPage() {
  const { category } = useParams();
  const list = products[category] || [];

  return (
    <div style={styles.page}>
      <h2>{category.toUpperCase()}</h2>

      <div style={styles.grid}>
        {list.map((item, index) => (
          <div key={index} style={styles.card}>
            <div style={{ fontSize: "40px" }}>{item.img}</div>
            <h4>{item.name}</h4>
            <p>₹ {item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ✅ styles object PROPERLY CLOSED */
const styles = {
  page: {
    padding: "30px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
  },
};

export default ProductPage;
