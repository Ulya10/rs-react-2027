import { Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { About } from './pages/About';
import { CharacterDetail } from './pages/CharacterDetail';
import { Characters } from './pages/Characters';
import { NotFound } from './pages/NotFound';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/characters?page=1" replace />} />
        <Route path="characters" element={<Characters />}>
          <Route path=":id" element={<CharacterDetail />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
