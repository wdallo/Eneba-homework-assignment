import Footer from "./Footer";
import Header from "./Header";

const Layout = ({ children, search, setSearch }) => {
  return (
    <>
      <Header search={search} setSearch={setSearch} />
      <main className="main-content">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
