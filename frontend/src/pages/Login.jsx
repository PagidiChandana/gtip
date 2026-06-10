import { useState } from "react";
import axios from "axios";
import {
  useNavigate,
  Link
} from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem("userInfo", JSON.stringify(data));
      alert("Login Successful");
      navigate("/");
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="auth-shell">
      <form onSubmit={submitHandler} className="auth-card">
        <p className="badge mb-4">Travel Planner</p>

        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">
          Login to plan, split, filter, and export your trips.
        </p>

        <input
          type="email"
          placeholder="Email"
          className="app-input mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="app-input mb-5"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="success-button w-full">Login</button>

        <p className="app-muted mt-5 text-center">
          Don't have an account?
          <Link to="/register" className="auth-link ml-2">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
