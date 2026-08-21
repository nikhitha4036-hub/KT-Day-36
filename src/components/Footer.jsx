import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="foot-left">
          <div className="brand">SmartLogix</div>
          <p className="muted">
            Empowering communities through transparency and care.
          </p>
        </div>
        <div className="foot-right">
          <small>
            © {new Date().getFullYear()} SmartLogix — All rights reserved
          </small>
        </div>
      </div>
    </footer>
  );
}
