import { useNavigate } from 'react-router-dom'
import './Login.css'
import { GoogleLogin } from '@react-oauth/google'
import jwt_decode from 'jwt-decode' // default import works in v3

export default function Login() {
  const navigate = useNavigate()

  const handleAdminLogin = () => {
    navigate('/home?role=admin')
  }

  const handleUserLogin = () => {
    navigate('/home?role=user')
  }

  const handleGoogleLoginSuccess = (credentialResponse) => {
    // Decode the Google JWT token
    const user = jwt_decode(credentialResponse.credential)
    console.log("Google User Info:", user)

    // Store user info in localStorage (optional)
    localStorage.setItem('user', JSON.stringify(user))

    // Redirect to Home as normal user
    navigate('/home?role=user')
  }

  const handleGoogleLoginFailure = () => {
    alert("Google login failed. Please try again.")
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Welcome 👋</h1>
        <p>Select login type</p>

        <div className="button-group">
          <button className="admin-btn" onClick={handleAdminLogin}>
            Admin Login
          </button>

          <button className="user-btn" onClick={handleUserLogin}>
            User Login
          </button>

          <div style={{ marginTop: '10px' }}>
            <GoogleLogin
              onSuccess={handleGoogleLoginSuccess}
              onError={handleGoogleLoginFailure}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
