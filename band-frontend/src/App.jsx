import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Shows from "./pages/Shows";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminShows from "./pages/admin/AdminShows";
import AdminShowForm from "./pages/admin/AdminShowForm";
import AdminBookings from "./pages/admin/AdminBookings";
import Navbar from "./components/Navbar";
import ErrorBoundary from "./components/ErrorBoundary";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import AdminLayout from "./components/AdminLayout";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="site-bg-root" aria-hidden>
          <div className="site-bg-photo" />
          <div className="site-bg-scrim" />
        </div>
        <div className="animated-bg" aria-hidden />
        <div className="app-content">
          <Navbar />
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Shows />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/my-bookings" element={<MyBookings />} />
                <Route path="/profile" element={<Profile />} />
              </Route>
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Navigate to="dashboard" replace />} />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="shows" element={<AdminShows />} />
                  <Route path="shows/new" element={<AdminShowForm />} />
                  <Route path="shows/:id/edit" element={<AdminShowForm />} />
                  <Route path="bookings" element={<AdminBookings />} />
                </Route>
              </Route>
            </Routes>
          </ErrorBoundary>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
