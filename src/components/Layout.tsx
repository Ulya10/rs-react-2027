import { NavLink, Outlet } from 'react-router';

export function Layout() {
  return (
    <div>
      <header>
        <nav aria-label="Main navigation">
          <NavLink to="/characters">Characters</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
