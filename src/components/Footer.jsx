export default function Footer() {
  return (
    <footer>
      <div className="wrap foot-row">
        <p>&copy; {new Date().getFullYear()} FIT FAM GYM &amp; FITNESS CENTER. All rights reserved.</p>
        <div className="foot-links">
          <a href="#top">Back to top</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}