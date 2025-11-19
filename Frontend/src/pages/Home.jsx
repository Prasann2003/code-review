import './Home.css'
import { useLocation, useNavigate } from 'react-router-dom'
import { FaUserCircle } from 'react-icons/fa'

export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(location.search)
  const role = params.get('role') || 'user'

  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Guest' }

  // Function to navigate to Code Review page
  const goToCodeReview = () => {
    navigate('/code-review')
  }

  return (
    <div className="home-container">
      {/* Top-right user profile */}
      <div className="top-right-user">
        <FaUserCircle size={32} />
        <span>{user.name}</span>
      </div>

      {/* Left scrollable content */}
      <div className="home-left">
        {/* Hero Section */}
        <section className="hero">
          <h1>Welcome to Code Reviewer</h1>
          <p>
            AI-powered code analysis to improve your coding skills, detect issues,
            and learn best practices instantly. Optimize your workflow and write cleaner code with ease.
          </p>
          <div className="hero-btn">
            {/* First button */}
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
            Regular code reviews improve software quality, reduce bugs, and help teams learn collectively.
            Our AI tool empowers developers to maintain best practices, even when working solo.
          </p>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <h2>Ready to Improve Your Code?</h2>
          {/* Second button */}
          <button onClick={goToCodeReview}>Start Reviewing Now</button>
        </section>

        {/* Footer */}
        <section className="footer-info">
          <p>© 2025 Code Reviewer. All rights reserved.</p>
        </section>
      </div>
    </div>
  )
}
