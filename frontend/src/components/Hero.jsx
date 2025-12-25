import "../styles/Landing.css";
import heroImg from "../assets/hero.jpg";

export default function Hero() {
  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="hero-overlay">
        <h1>Consultation, Design & Marketing</h1>
        <p>Helping businesses grow with smart solutions</p>
      </div>
    </div>
  );
}
