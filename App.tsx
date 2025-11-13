
import React, { useContext } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import ApprovalOfPlansFlow from './pages/ApprovalOfPlansFlow';
import PlaceholderPage from './pages/PlaceholderPage';
import { AuthProvider, AuthContext } from './contexts/AuthContext';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <div className="flex flex-col min-h-screen bg-background text-text">
          <Header />
          <main className="flex-grow container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<AuthPage />} />
              <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
              <Route path="/services/factories/approval-of-plans" element={<ProtectedRoute><ApprovalOfPlansFlow /></ProtectedRoute>} />
              <Route path="/account" element={<ProtectedRoute><PlaceholderPage title="My Account" /></ProtectedRoute>} />
              <Route path="/application-status" element={<PlaceholderPage title="Application Status" />} />
              <Route path="/boiler-manufacturer" element={<PlaceholderPage title="Boiler Manufacturer" />} />
              <Route path="/boiler-erector" element={<PlaceholderPage title="Boiler Erector" />} />
              <Route path="/faq" element={<PlaceholderPage title="FAQ" />} />
              <Route path="/help-line" element={<PlaceholderPage title="Help-Line" />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </AuthProvider>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const authContext = useContext(AuthContext);
  const location = useLocation();

  if (!authContext?.isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};

export default App;
