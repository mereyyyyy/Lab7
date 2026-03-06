import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/settings">Settings</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/about">About</Link>
      </nav>
      <main>
        <Outlet /> {/* Мұнда баламалы маршруттар орналастырылатын болады */}
      </main>
      <footer>Student Portal - Winter Is Coming</footer>
    </>
  );
}

export default Layout;