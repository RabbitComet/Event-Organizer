import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <span className="brand">Event Organizer</span>
        <nav aria-label="Main">
          <NavLink to="/" end>Events</NavLink>
          <NavLink to="/participants">Participants</NavLink>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}
