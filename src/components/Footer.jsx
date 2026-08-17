import { Link } from "react-router-dom";
import { Camera, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="wrap footer-grid">
        <div>
          <Link className="logo light-logo" to="/">
            Slumbyr<span>.</span>
          </Link>
          <p>
            Products that enhance
            <br />
            your everyday.
          </p>
          <div className="social">
            <Camera />
            <MessageCircle />
          </div>
        </div>
        <div>
          <h3>Shop</h3>
          <a href="/#pillows">Pillows</a>
          <a href="/#range">Mattresses</a>
          <a href="/#range">Mattress Toppers</a>
        </div>
        <div>
          <h3>Support</h3>
          <a href="#footer">Reliable Shipping</a>
          <a href="#footer">Flexible Returns</a>
          <a href="#footer">24/7 Customer Support</a>
        </div>
        <div>
          <h3>Legal</h3>
          <a href="#footer">Refund Policy</a>
          <a href="#footer">Privacy Policy</a>
          <a href="#footer">Terms of Service</a>
        </div>
      </div>
      <div className="copyright wrap">
        © 2026 Slumbyr. All rights reserved. <span>Sleep well, live well.</span>
      </div>
    </footer>
  );
}
