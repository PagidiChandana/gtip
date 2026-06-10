import { useState } from "react";
import axios from "axios";
import {
  useNavigate,
  Link
} from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminCode, setAdminCode] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
          adminCode
        }
      );

      alert(data.message);
      navigate("/login");
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="auth-shell">
      <form onSubmit={submitHandler} className="auth-card">
        <p className="badge mb-4">Start Planning</p>

        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">
          Build beautiful group trips with budgets, photos, and notes.
        </p>

        <input
          type="text"
          placeholder="Name"
          className="app-input mb-4"
          onChange={(e) => setName(e.target.value)}
        />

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

        <input
          type="text"
          placeholder="Admin code (optional)"
          className="app-input mb-5"
          onChange={(e) => setAdminCode(e.target.value)}
        />

        <button className="primary-button w-full">Register</button>

        <p className="app-muted mt-5 text-center">
          Already have an account?
          <Link to="/login" className="auth-link ml-2">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
