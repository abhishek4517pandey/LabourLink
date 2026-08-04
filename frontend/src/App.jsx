import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import AIFeatures from './components/AIFeatures';
import PopularServices from './components/PopularServices';
import WhyChooseUs from './components/WhyChooseUs';
import BecomeWorker from './components/BecomeWorker';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AuthPage from './auth/AuthPage';
import CustomerSetup from './setup/CustomerSetup';
import WorkerSetup from './setup/WorkerSetup';
import CustomerDashboard from './pages/CustomerDashboard';
import CustomerProfile from './pages/CustomerProfile';
import CustomerSettings from './pages/CustomerSettings';
import Workers from './pages/Workers';
import WorkerDashboard from './pages/WorkerDashboard';
import AddService from './pages/AddService';
import MyServices from './pages/MyServices';
import EditService from './pages/EditService';
import ServiceDetails from './pages/ServiceDetails';
import BrowseServices from './pages/BrowseServices';
import SearchResults from './pages/SearchResults';
import ServiceDetailsPage from './pages/ServiceDetailsPage';
import WorkerProfilePage from './pages/WorkerProfilePage';
import BookService from './pages/BookService';
import MyBookings from './pages/MyBookings';
import WorkerBookingRequests from './pages/WorkerBookingRequests';
import BookingDetails from './pages/BookingDetails';
import Chats from './pages/chat/Chats';
import Conversation from './pages/chat/Conversation';
import WriteReview from './pages/reviews/WriteReview';
import WorkerReviews from './pages/reviews/WorkerReviews';
import ServiceReviews from './pages/reviews/ServiceReviews';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './hooks/useAuth';
import { getRoleHomePath } from './utils/routePaths';

function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827]">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <PopularServices />
        <Services />
        <HowItWorks />
        <AIFeatures />
        <WhyChooseUs />
        <BecomeWorker />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

function AuthRoute() {
  const { role } = useParams();
  const location = useLocation();
  const { user, isAuthenticated, hasProfile } = useAuth();
  const forceLogin = new URLSearchParams(location.search).get('forceLogin') === '1';

  if (!forceLogin && isAuthenticated && user?.role === role) {
    return <Navigate to={getRoleHomePath(user?.role, hasProfile)} replace />;
  }

  return <AuthPage />;
}

export default function App() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm font-medium text-slate-600">
        Initializing app...
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:role/auth/:mode?" element={<AuthRoute />} />
      <Route path="/customer/setup" element={<ProtectedRoute allowedRoles={['customer']} requireIncomplete><CustomerSetup /></ProtectedRoute>} />
      <Route path="/worker/setup" element={<ProtectedRoute allowedRoles={['worker']} requireIncomplete><WorkerSetup /></ProtectedRoute>} />
      <Route path="/customer/dashboard" element={<ProtectedRoute allowedRoles={['customer']}><CustomerDashboard /></ProtectedRoute>} />
      <Route path="/worker/dashboard" element={<ProtectedRoute allowedRoles={['worker']}><WorkerDashboard /></ProtectedRoute>} />
      <Route path="/worker/services" element={<ProtectedRoute allowedRoles={['worker']}><MyServices /></ProtectedRoute>} />
      <Route path="/worker/services/add" element={<ProtectedRoute allowedRoles={['worker']}><AddService /></ProtectedRoute>} />
      <Route path="/worker/services/edit/:id" element={<ProtectedRoute allowedRoles={['worker']}><EditService /></ProtectedRoute>} />
      <Route path="/worker/services/:id" element={<ProtectedRoute allowedRoles={['worker']}><ServiceDetails /></ProtectedRoute>} />
      <Route path="/services" element={<BrowseServices />} />
      <Route path="/services/search" element={<SearchResults />} />
      <Route path="/workers" element={<Workers />} />
      <Route path="/services/:id" element={<ServiceDetailsPage />} />
      <Route path="/workers/:id" element={<WorkerProfilePage />} />
      <Route path="/customer/profile" element={<ProtectedRoute allowedRoles={['customer']}><CustomerProfile /></ProtectedRoute>} />
      <Route path="/customer/settings" element={<ProtectedRoute allowedRoles={['customer']}><CustomerSettings /></ProtectedRoute>} />
      <Route path="/services/:id/book" element={<ProtectedRoute allowedRoles={['customer']}><BookService /></ProtectedRoute>} />
      <Route path="/customer/bookings" element={<ProtectedRoute allowedRoles={['customer']}><MyBookings /></ProtectedRoute>} />
      <Route path="/reviews/write/:bookingId" element={<ProtectedRoute allowedRoles={['customer']}><WriteReview /></ProtectedRoute>} />
      <Route path="/workers/:workerId/reviews" element={<WorkerReviews />} />
      <Route path="/services/:serviceId/reviews" element={<ServiceReviews />} />
      <Route path="/chats" element={<ProtectedRoute><Chats /></ProtectedRoute>} />
      <Route path="/chats/:chatId" element={<ProtectedRoute><Conversation /></ProtectedRoute>} />
      <Route path="/customer/bookings/:id" element={<ProtectedRoute allowedRoles={['customer']}><BookingDetails /></ProtectedRoute>} />
      <Route path="/worker/bookings" element={<ProtectedRoute allowedRoles={['worker']}><WorkerBookingRequests /></ProtectedRoute>} />
      <Route path="/bookings/:id" element={<ProtectedRoute><BookingDetails /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
