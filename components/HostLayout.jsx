import { NavLink, Outlet } from "react-router-dom";

function HostLayout() {
  const linkClass = ({ isActive }) => (isActive ? "active-link" : null);

  return (
    <>
      <nav className="host-nav">
        <NavLink to="/host" end className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/host/income" className={linkClass}>
          Income
        </NavLink>
        <NavLink to="/host/vans" className={linkClass}>
          Vans
        </NavLink>
        <NavLink to="/host/reviews" className={linkClass}>
          Reviews
        </NavLink>
      </nav>
      <Outlet />
    </>
  );
}

export default HostLayout;
