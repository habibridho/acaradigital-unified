import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import Editor from './pages/Editor';
import PreviewPage from './pages/PreviewPage';
import PublishedPage from './pages/PublishedPage';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/templates" element={<Home />} />
          <Route path="/editor/:templateId" element={<Editor />} />
          <Route path="/edit/:slug" element={<Editor />} />
          <Route path="/preview/:slug" element={<PreviewPage />} />
          <Route path="/events/:slug" element={<PublishedPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
