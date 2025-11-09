import './Home.css'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(location.search)
  const role = params.get('role') || 'user'

  const user = JSON.parse(localStorage.getItem('user')) || null

  // Navigate to Code Review page
  const goToCodeReview = () => {
    navigate('/code-review')
  }

  return (
    <div className="home-container">
      {/* Left: scrollable main content */}
      <div className="home-left">
        {/* Hero Section */}
        <section className="hero">
          <h1>Welcome to Code Reviewer</h1>
          <p>
            AI-powered code analysis to improve your coding skills, detect issues, and learn best practices instantly. Optimize your workflow and write cleaner code with ease.
          </p>
          <div className="hero-btn">
            <button onClick={goToCodeReview}>Start Code Review</button>
          </div>
        </section>

        {/* Features Section */}
        <section className="features">
          <h2>Features</h2>
          <div className="feature-cards">
            <div className="card">
              <span>📝</span>
              <h3>AI Code Review</h3>
              <p>Instant feedback and suggestions on your code quality.</p>
            </div>
            <div className="card">
              <span>🌐</span>
              <h3>Multiple Languages</h3>
              <p>Supports JavaScript, Python, C++, and more.</p>
            </div>
            <div className="card">
              <span>⚡</span>
              <h3>Fast Analysis</h3>
              <p>Identify errors and improve coding standards efficiently.</p>
            </div>
          </div>
        </section>

        {/* Importance Section */}
        <section className="importance">
          <h2>Why Code Review Matters</h2>
          <p>
            Regular code reviews improve software quality, reduce bugs, and help teams learn collectively. Our AI tool empowers developers to maintain best practices, even when working solo.
          </p>
        </section>

        {/* Call to Action */}
        <section className="cta-section">
          <h2>Ready to Improve Your Code?</h2>
          <button onClick={goToCodeReview}>Start Reviewing Now</button>
        </section>

        {/* Footer */}
        <section className="footer-info">
          <p>© 2025 Code Reviewer. All rights reserved.</p>
        </section>
      </div>

      {/* Right: fixed sidebar for login */}
      <div className="home-right">
        <div className="login-info">
          {user ? (
            <>
              <img src={user.picture} alt={user.name} className="profile-pic" />
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </>
          ) : (
            <>
              <h3>Login Options</h3>
              <button onClick={() => navigate('/?role=admin')}>Admin Login</button>
              <button onClick={() => navigate('/?role=user')}>User Login</button>
              <p>Or login with Google</p>
            </>
          )}
          {role === 'admin' && <p>Welcome, Admin!</p>}
        </div>
      </div>
    </div>
  )
}
