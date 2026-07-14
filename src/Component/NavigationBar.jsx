import { Link } from "react-router-dom";
import './NavigationBar.css';
function Navigation() {
  return (
    <nav className="navbar">
      <div className="logo">MyMaintenance</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/payment">Payment</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/loginPage">Login</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/faq">FAQ</Link></li>
        
      </ul>
    </nav>
  );
}
  
export default Navigation;