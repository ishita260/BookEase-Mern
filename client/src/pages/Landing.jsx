import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";
import image1 from "../assets/image1.png";
import Button from "../components/Button";

function Landing() {
  const navigate = useNavigate();

  return (
    <main className="landing-page">
     
      <section className="hero">

        {/* Left Section */}
        <div className="left-section">

          <h1>BookEase</h1>

          <p className="tagline">
            Read. Discover. Grow.
          </p>

          <p>
            Explore thousands of books, discover hidden gems, and build your
            personal reading journey—all in one place.
          </p>

          <Button
          text="Sign Up"
          onClick={() => navigate("/signup")}
          />

          <p className="signin-text">
            Already have an account?
            <button
              className="signin-btn"
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>
          </p>

        </div>

        {/* Right Section */}
        <div className="right-section">

          <div className="illustration-box">
            <img src={image1} alt="Reading Illustration" />
          </div>

        </div>

      </section>
    </main>
  );
}

export default Landing;