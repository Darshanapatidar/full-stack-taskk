import "../styles/Landing.css";

export default function AboutUs() {
  return (
    <div className="section container about">
      <div className="about-images">
        <img src="/images/about1.jpg" alt="" />
        <img src="/images/about2.jpg" alt="" />
      </div>

      <div className="about-text">
        <h2>About Us</h2>
        <p>
          We are a professional team providing real estate, consulting,
          and digital marketing services with a strong focus on results.
        </p>
        <button className="about-btn">Learn More</button>
      </div>
    </div>
  );
}
