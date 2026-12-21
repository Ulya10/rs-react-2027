import { Link } from 'react-router';

export function NotFound() {
  return (
    <div>
      <h2>404</h2>
      <p>Page not found</p>
      <Link to="/">Назад на главную</Link>
    </div>
  );
}
