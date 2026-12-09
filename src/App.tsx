import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LaunchLoader } from './components/LaunchLoader';
import { Layout } from './components/Layout';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { TransitionProvider } from './context/TransitionContext';
import { CollectionPage } from './pages/CollectionPage';
import { ConfidentialitePage } from './pages/ConfidentialitePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { MentionsLegalesPage } from './pages/MentionsLegalesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PersonnagePage } from './pages/PersonnagePage';
import { PieceDetailPage } from './pages/PieceDetailPage';

export function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <TransitionProvider>
          <LaunchLoader />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="/collection" element={<CollectionPage />} />
              <Route path="/pieces/:slug" element={<PieceDetailPage />} />
              <Route path="/personnage" element={<PersonnagePage />} />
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
