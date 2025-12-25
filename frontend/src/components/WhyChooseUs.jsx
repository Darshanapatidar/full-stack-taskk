import "../styles/Landing.css";
import consulting from "../assets/consulting.jpg";
import design from "../assets/design.jpg";
import marketing from "../assets/marketing.jpg";

export default function WhyChooseUs() {
  return (
    <div className="section container">
      <h2>Why Choose Us?</h2>

      <div className="projects-grid">
        <div className="project-card">
          <img src={consulting} alt="" />
          <h3>Consulting</h3>
          <p>Expert advice for your business growth.</p>
        </div>

        <div className="project-card">
          <img src={design} alt="" />
          <h3>Design</h3>
          <p>Creative designs that stand out.</p>
        </div>

        <div className="project-card">
          <img src={marketing} alt="" />
          <h3>Marketing</h3>
          <p>Result-driven digital marketing.</p>
        </div>
      </div>
    </div>
  );
}
