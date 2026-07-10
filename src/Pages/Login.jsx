import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/Login.css";

function Login() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  function handleLogin(e) {
    e.preventDefault(); 
    setError("");

    if (phone === "") {
      setError("Phone number is required");
      return;
    }

    if (!phone.startsWith("+254")) {
      setError("Phone number must start with +254");
      return;
    }

    if (phone === "+254712345678") {
      login();
      navigate("/main");
    } else {
      setError("Invalid Number");
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button type="submit">
            Login
          </button>
        </form>

        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}

export default Login;