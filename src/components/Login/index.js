import "./index.css";
import bgImage from "../../assets/image 13 (1).png";

function Login() {
  return (
    <div className="container">
      <div className="left">
        <img src={bgImage} alt="bg" />
        <h2 className="tagline">
          Discover new things on <br /> Superapp
        </h2>
      </div>

      <div className="right">
        <h1 className="logo">Super app</h1>
        <p className="subtitle">Create your new account</p>

        <form className="form">
          <input type="text" placeholder="Name" />
          <input type="text" placeholder="Username" />
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Mobile" />

          <div className="checkbox">
            <input type="checkbox" id="terms" />
            <label htmlFor="terms">
              Share my registration data with Superapp
            </label>
          </div>

          <button type="submit">SIGN UP</button>

          <p className="terms">
            By clicking on Sign up, you agree to Superapp{" "}
            <span>Terms of Use</span> and <span>Privacy Policy</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
