import "../styles/login.css";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div className="login-page">

      <h1>
        Signin to your <br />
        PopX account
      </h1>

      <p>
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <div className="login-form-group">
        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter email address"
        />
      </div>

      <div className="login-form-group">
        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
        />
      </div>

      <button
        className="login-submit-btn"
        onClick={() => navigate("/account-settings")}
      >
        Login
      </button>

    </div>
  );
}

export default Login;