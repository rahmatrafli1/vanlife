import { NavLink, Link } from "react-router-dom";

function Layout({ children }) {
  return (
    <div className="site-wrapper">
      <header className="site-header">
        <Link className="site-logo" to="/">
          #VanLife
        </Link>
        <nav>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active-link" : null)}
          >
            About
          </NavLink>
          <NavLink
            to="/vans"
            className={({ isActive }) => (isActive ? "active-link" : null)}
          >
            Vans
          </NavLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">© 2022 #VANLIFE</footer>
    </div>
  );
}

export default Layout;
