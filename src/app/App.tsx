import { useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useParams, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginPage } from './components/LoginPage';
import { BlogPostPage } from './components/BlogPostPage';
import { BlogPage } from './components/BlogPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { GalleryPage } from './components/GalleryPage';
import { FAQPage } from './components/FAQPage';
import { TeamPage } from './components/TeamPage';
import { MethodologyPage } from './components/MethodologyPage';
import { EventsPage } from './components/EventsPage';
import { PageTransition } from './components/PageTransition';
import { ProtectedRoute } from './components/ProtectedRoute';
import { getAllBlogPosts } from './components/home/BlogSection';
import { Toaster } from './components/ui/sonner';
import { FloatingCTA } from './components/FloatingCTA';
import { useAuth } from '../lib/AuthContext';

export type { UserRole } from '../lib/AuthContext';
export interface User {
  id: string;
  name: string;
  email: string;
  role: import('../lib/AuthContext').UserRole;
  avatar?: string;
}

// Layout público com Header
function PublicLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [location.pathname]);
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageTransition key={location.pathname}>
        {children}
      </PageTransition>
      <FloatingCTA />
    </div>
  );
}

// Rotas das páginas públicas com wrappers para props de navegação
function HomeRoute() {
  const navigate = useNavigate();
  return (
    <HomePage
      onLoginClick={() => navigate('/login')}
      onPostClick={(post) => navigate(`/blog/${post.id}`)}
      onNavigate={(page) => navigate(`/${page}`)}
    />
  );
}

function BlogRoute() {
  const navigate = useNavigate();
  const allPosts = getAllBlogPosts();
  return (
    <BlogPage
      onBack={() => navigate('/')}
      allPosts={allPosts}
      onPostClick={(post) => navigate(`/blog/${post.id}`)}
      onNavigate={(page) => navigate(`/${page}`)}
    />
  );
}

function BlogPostRoute() {
  const navigate = useNavigate();
  const { id } = useParams();
  const allPosts = getAllBlogPosts();
  const post = allPosts.find((p) => p.id === id);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <BlogPostPage
      post={post}
      allPosts={allPosts}
      onBack={() => navigate('/blog')}
      onPostClick={(p) => navigate(`/blog/${p.id}`)}
      onNavigate={(page) => navigate(`/${page}`)}
    />
  );
}

function AboutRoute() {
  const navigate = useNavigate();
  return <AboutPage onNavigate={(page) => navigate(`/${page}`)} />;
}

function ContactRoute() {
  const navigate = useNavigate();
  return <ContactPage onBack={() => navigate('/')} onNavigate={(page) => navigate(`/${page}`)} />;
}

function GalleryRoute() {
  const navigate = useNavigate();
  return <GalleryPage onBack={() => navigate('/')} onNavigate={(page) => navigate(`/${page}`)} />;
}

function FAQRoute() {
  const navigate = useNavigate();
  return <FAQPage onBack={() => navigate('/')} onNavigate={(page) => navigate(`/${page}`)} />;
}

function TeamRoute() {
  const navigate = useNavigate();
  return <TeamPage onBack={() => navigate('/')} onNavigate={(page) => navigate(`/${page}`)} />;
}

function MethodologyRoute() {
  const navigate = useNavigate();
  return <MethodologyPage onBack={() => navigate('/')} onNavigate={(page) => navigate(`/${page}`)} />;
}

function EventsRoute() {
  const navigate = useNavigate();
  return <EventsPage onBack={() => navigate('/')} onNavigate={(page) => navigate(`/${page}`)} />;
}

// Dashboard com redirect automático por role
function DashboardRedirect() {
  const { appUser } = useAuth();
  if (!appUser) return <Navigate to="/login" replace />;
  const paths: Record<string, string> = {
    admin: '/dashboard/admin',
    teacher: '/dashboard/professor',
    student: '/dashboard/aluno',
  };
  return <Navigate to={paths[appUser.role ?? 'student']} replace />;
}

function StudentDashboardRoute() {
  const navigate = useNavigate();
  const { appUser, signOut } = useAuth();
  if (!appUser) return null;
  const user: User = { id: appUser.id, name: appUser.name, email: appUser.email, role: appUser.role, avatar: appUser.avatar };
  return <StudentDashboard user={user} onLogout={async () => { await signOut(); navigate('/'); }} />;
}

function TeacherDashboardRoute() {
  const navigate = useNavigate();
  const { appUser, signOut } = useAuth();
  if (!appUser) return null;
  const user: User = { id: appUser.id, name: appUser.name, email: appUser.email, role: appUser.role, avatar: appUser.avatar };
  return <TeacherDashboard user={user} onLogout={async () => { await signOut(); navigate('/'); }} />;
}

function AdminDashboardRoute() {
  const navigate = useNavigate();
  const { appUser, signOut } = useAuth();
  if (!appUser) return null;
  const user: User = { id: appUser.id, name: appUser.name, email: appUser.email, role: appUser.role, avatar: appUser.avatar };
  return <AdminDashboard user={user} onLogout={async () => { await signOut(); navigate('/'); }} />;
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          {/* Páginas públicas com Header */}
          <Route path="/" element={<PublicLayout><HomeRoute /></PublicLayout>} />
          <Route path="/sobre" element={<PublicLayout><AboutRoute /></PublicLayout>} />
          <Route path="/contato" element={<PublicLayout><ContactRoute /></PublicLayout>} />
          <Route path="/galeria" element={<PublicLayout><GalleryRoute /></PublicLayout>} />
          <Route path="/faq" element={<PublicLayout><FAQRoute /></PublicLayout>} />
          <Route path="/equipe" element={<PublicLayout><TeamRoute /></PublicLayout>} />
          <Route path="/metodologia" element={<PublicLayout><MethodologyRoute /></PublicLayout>} />
          <Route path="/eventos" element={<PublicLayout><EventsRoute /></PublicLayout>} />
          <Route path="/blog" element={<PublicLayout><BlogRoute /></PublicLayout>} />
          <Route path="/blog/:id" element={<PublicLayout><BlogPostRoute /></PublicLayout>} />

          {/* Login (sem Header) */}
          <Route path="/login" element={<LoginRoute />} />

          {/* Dashboard (rotas protegidas) */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardRedirect /></ProtectedRoute>} />
          <Route path="/dashboard/aluno" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboardRoute /></ProtectedRoute>} />
          <Route path="/dashboard/professor" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherDashboardRoute /></ProtectedRoute>} />
          <Route path="/dashboard/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboardRoute /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      <Toaster />
    </>
  );
}

// LoginRoute separado para não receber o layout público
function LoginRoute() {
  const navigate = useNavigate();
  const { appUser } = useAuth();

  // Redireciona se já está logado
  if (appUser) {
    const paths: Record<string, string> = { admin: '/dashboard/admin', teacher: '/dashboard/professor', student: '/dashboard/aluno' };
    return <Navigate to={paths[appUser.role]} replace />;
  }

  return <LoginPage onBack={() => navigate('/')} />;
}
