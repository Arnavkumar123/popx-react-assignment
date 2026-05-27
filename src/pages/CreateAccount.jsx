import "./../styles/createAccount.css";
import { useNavigate } from "react-router-dom";

function CreateAccount() {

  const navigate = useNavigate();

  return (
    <div className="create-account-page">

      <h1>
        Create your <br />
        PopX account
      </h1>

      <div className="form-group">
        <label>Full Name*</label>
        <input type="text" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label>Phone number*</label>
        <input type="text" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label>Email address*</label>
        <input type="email" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label>Password *</label>
        <input type="password" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label>Company name</label>
        <input type="text" placeholder="Marry Doe" />
      </div>

      <div className="agency-section">
        <p>Are you an Agency?*</p>

        <div className="radio-group">

          <label>
            <input
              type="radio"
              name="agency"
              checked
              readOnly
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
            />
            No
          </label>

        </div>
      </div>

      <button
        className="submit-btn"
        onClick={() => navigate("/account-settings")}
      >
        Create Account
      </button>

    </div>
  );
}

export default CreateAccount;