import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DataProvider } from './contexts/DataContext';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import { NotificationToasts } from './components/shared/NotificationToasts';

import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { Auth } from './pages/Auth';
import { Profile } from './pages/Profile';

function App() {
  return (
    <Router>
      <DataProvider>
        <div className="relative min-h-screen bg-primary text-text-main selection:bg-accent-1 selection:text-white flex flex-col">
          <Navigation />
          <NotificationToasts />

          <main className="pt-24 flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </DataProvider>
    </Router>
  );
}

export default App;
