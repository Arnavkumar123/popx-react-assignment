import "../styles/profile.css";
import { FaCamera } from "react-icons/fa";
import profileImg from "../assets/male-avatar.jpg";

function AccountSettings() {
  return (
    <div className="profile-page">

      <div className="profile-header">
        <h2>Account Settings</h2>
      </div>

      <div className="profile-card">

        <div className="profile-top">

          <div className="image-container">
            <img
              src={profileImg}
              alt="profile"
              className="profile-image"
            />

            <div className="camera-icon">
              <FaCamera />
            </div>
          </div>

          <div className="profile-info">
            <h3>Marry Doe</h3>
            <p>Marry@gmail.com</p>
          </div>

        </div>

        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

      </div>

      <div className="dashed-line"></div>

    </div>
  );
}

export default AccountSettings;