import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import AboutEditorPage from './pages/AboutEditorPage.jsx';
import ContactSettingsPage from './pages/ContactSettingsPage.jsx';
import DashboardOverviewPage from './pages/DashboardOverviewPage.jsx';
import ExperienceManagerPage from './pages/ExperienceManagerPage.jsx';
import HeroEditorPage from './pages/HeroEditorPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import MessagesPage from './pages/MessagesPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ProjectsManagerPage from './pages/ProjectsManagerPage.jsx';
import SkillsManagerPage from './pages/SkillsManagerPage.jsx';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/" element={<DashboardOverviewPage />} />
              <Route path="/hero" element={<HeroEditorPage />} />
              <Route path="/about" element={<AboutEditorPage />} />
              <Route path="/skills" element={<SkillsManagerPage />} />
              <Route path="/projects" element={<ProjectsManagerPage />} />
              <Route path="/experience" element={<ExperienceManagerPage />} />
              <Route path="/contact" element={<ContactSettingsPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
