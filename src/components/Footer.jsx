export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <h3>Concord Rugs</h3>
          <p>"Woven with Tradition.<br />Sold with Integrity."</p>
        </div>
        <div className="footer-col">
          <h4>Collections</h4>
          <ul>
            <li><a href="#collections">Persian Rugs</a></li>
            <li><a href="#collections">Turkish Rugs</a></li>
            <li><a href="#collections">Silk Collection</a></li>
            <li><a href="#collections">Kilim &amp; Flatweave</a></li>
            <li><a href="#collections">Antique &amp; Vintage</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#contact">Home Trial</a></li>
            <li><a href="#contact">Rug Appraisal</a></li>
            <li><a href="#contact">Cleaning &amp; Care</a></li>
            <li><a href="#contact">Custom Sourcing</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#heritage">Our Story</a></li>
            <li><a href="#process">Process</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Concord Rugs Inc. — All Rights Reserved</p>
        <p>Concord, Ontario · Canada</p>
      </div>
    </footer>
  );
}
