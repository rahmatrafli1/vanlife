import { Outlet } from "react-router-dom";
import Header from "./Header";

function Layout() {
  return (
    <div className="site-wrapper">
      <Header />
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">© 2022 #VANLIFE</footer>
    </div>
  );
}

export default Layout;
