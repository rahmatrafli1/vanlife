import Header from "./Header";

function Layout({ children }) {
  return (
    <div className="site-wrapper">
      <Header />
      <main>{children}</main>
      <footer className="site-footer">© 2022 #VANLIFE</footer>
    </div>
  );
}

export default Layout;
