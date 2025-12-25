import api from "../services/api";
import "../styles/Landing.css";

export default function ContactForm() {
  const submitHandler = async (e) => {
    e.preventDefault();

    await api.post("/contacts", {
      fullName: e.target.fullName.value,
      email: e.target.email.value,
      mobile: e.target.mobile.value,
      city: e.target.city.value
    });

    alert("Submitted");
    e.target.reset();
  };

  return (
    <div className="section">
      <div className="contact-box">
        <h2>Get a Free Consultation</h2>
        <form onSubmit={submitHandler}>
          <input name="fullName" placeholder="Full Name" />
          <input name="email" placeholder="Email" />
          <input name="mobile" placeholder="Mobile Number" />
          <input name="city" placeholder="City" />
          <button>Get Quick Quote</button>
        </form>
      </div>
    </div>
  );
}
