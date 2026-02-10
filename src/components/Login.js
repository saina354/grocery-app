// 📋 Copy-Paste Ready Code
import React from "react";
import { useNavigate } from "react-router-dom";


function Login() {
const navigate = useNavigate();


const handleLogin = (e) => {
e.preventDefault();
navigate("/home");
};


return (
<div style={styles.loginPage}>
<div style={styles.card}>
<h2>Grocery App Login</h2>
<form onSubmit={handleLogin}>
<input type="text" placeholder="Username" required />
<input type="password" placeholder="Password" required />
<button type="submit">Login</button>
</form>
</div>
</div>
);
}


const styles = {
loginPage: {
backgroundColor: "pink",
height: "100vh",
display: "flex",
justifyContent: "center",
alignItems: "center",
},
card: {
background: "white",
padding: "30px",
borderRadius: "10px",
textAlign: "center",
},
};


export default Login;