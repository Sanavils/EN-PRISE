import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LaunchLoader } from './components/LaunchLoader';
import { Layout } from './components/Layout';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { TransitionProvider } from './context/TransitionContext';
import { CollectionPage } from './pages/CollectionPage';
import { ConfidentialitePage } from './pages/ConfidentialitePage';
import { ContactPage } from './pages/ContactPage';
import { EditionPage } from './pages/EditionPage';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { MentionsLegalesPage } from './pages/MentionsLegalesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PersonnageInesPage } from './pages/PersonnageInesPage';
import { PersonnagePage } from './pages/PersonnagePage';
import { PieceDetailPage } from './pages/PieceDetailPage';

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SmoothScrollProvider>
        <TransitionProvider>
          <LaunchLoader />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="/collection" element={<CollectionPage />} />
              <Route
                path="/editions/les-heures-creuses"
                element={<EditionPage editionId="les-heures-creuses" />}
              />
              <Route
                path="/editions/la-quatrieme-vue"
                element={<EditionPage editionId="la-quatrieme-vue" />}
              />
              <Route path="/pieces/:slug" element={<PieceDetailPage />} />
              <Route path="/personnage" element={<PersonnagePage />} />
              <Route path="/personnages/ines" element={<PersonnageInesPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/confidentialite" element={<ConfidentialitePage />} />
              <Route path="/mentions-legales" element={<MentionsLegalesPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </TransitionProvider>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
