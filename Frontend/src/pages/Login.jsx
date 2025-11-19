import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import jwt_decode from "jwt-decode";
import codingImage from "../assets/coding.png";
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa"; // social icons
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const handleAdminLogin = () => navigate("/home?role=admin");
  const handleUserLogin = () => navigate("/home?role=user");

  const handleGoogleLoginSuccess = (credentialResponse) => {
    const user = jwt_decode(credentialResponse.credential);
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/home?role=user");
  };

  return (
    <div className="page">
      {/* Left Section */}
      <div className="left-section">
        <h1 className="title">Code Reviewer</h1>
        <p className="subtitle">
          AI-powered platform to analyze, improve, and review code instantly.
        </p>
        <img
          src={codingImage}
          className="illustration"
          alt="Coding Illustration"
        />
      </div>

      {/* Right Section */}
      <div className="right-section">
        {/* Login Box */}
        <div className="login-box">
          <h2>Login</h2>
          <p className="desc">Choose your login method</p>

          <button className="btn admin" onClick={handleAdminLogin}>
            Admin Login
          </button>

          <button className="btn user" onClick={handleUserLogin}>
            User Login
          </button>

          <div className="google-box">
            <GoogleLogin
              onSuccess={handleGoogleLoginSuccess}
              onError={() => alert("Google login failed.")}
            />
          </div>
        </div>

        {/* Social Media Box */}
        <div className="social-box">
          <a
            href="https://www.linkedin.com/in/prasann-kumar/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/prasann_choudhary29"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>
          <a
            href="https://github.com/Prasann2003"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>
        </div>
        {/* Quote */}
        <p className="quote">Made with ❤️ by PRASANN KUMAR</p>
      </div>
    </div>
  );
}
