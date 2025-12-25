import api from "../services/api";
import "../styles/Landing.css";

export default function Newsletter() {
  const subscribe = async (e) => {
    e.preventDefault();
    await api.post("/subscribers", {
      email: e.target.email.value
    });
    alert("Subscribed");
    e.target.reset();
  };

  return (
    <div className="newsletter">
      <h2>Newsletter</h2>
      <form onSubmit={subscribe}>
        <input name="email" placeholder="Enter Email" />
        <button>Subscribe</button>
      </form>
    </div>
  );
}
