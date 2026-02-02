import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Landingpage from "./pages/Landingpage";
import Dashboard from "./pages/Dashboard";
import Interview from "./pages/Interview";
import Results from "./pages/Results";
import Uploadresume from "./pages/Uploadresume";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import RecruiterDashboard from "./pages/Recruiterdashboard";
import Profile from "./pages/profile";
import JobSeekerDashboard from "./pages/JobSeekerDashboard";

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landingpage />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route
            path="/job-seeker"
            element={
              <ProtectedRoute>
                <JobSeekerDashboard/>
              </ProtectedRoute>
            }
          />

            <Route
            path="/recruiter"
            element={
              <ProtectedRoute>
                <RecruiterDashboard/>
              </ProtectedRoute>
            }
          />

          {/* Job Seeker Only */}
          <Route
            path="/interview"
            element={
              <RoleRoute allowedRoles={["job_seeker"]}>
                <Interview />
              </RoleRoute>
            }
          />
             <Route
            path="/profile"
            element={
              <RoleRoute allowedRoles={["job_seeker"]}>
                <Profile/>
              </RoleRoute>
            }
          />
          <Route
            path="/upload-resume"
            element={
              <RoleRoute allowedRoles={["job_seeker"]}>
                <Uploadresume />
              </RoleRoute>
            }
          />

          {/* Recruiter Only */}
          <Route
            path="/results"
            element={
              <RoleRoute allowedRoles={["recruiter"]}>
                <Results />
              </RoleRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
