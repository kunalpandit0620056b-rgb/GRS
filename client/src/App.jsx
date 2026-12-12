import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import UserLogin from "./pages/UserLogin";
import UserRegister from "./pages/UserRegister";

// Admin
import DashboardLayout from "./pages/admin/DashboardLayout";
import DashboardHome from "./pages/admin/DashboardHome";
import CollegeManagement from "./pages/admin/CollegeManagement";
import SessionManagement from "./pages/admin/SessionManagement";
import ComplainManagement from "./pages/admin/ComplainManagement";
import ComplainList from "./pages/admin/ComplainList";
import UserManagement from "./pages/admin/UserManagement";
import BlockedUsers from "./pages/admin/BlockedUsers";

import PendingComplaints from "./pages/admin/PendingComplaints";
import NotProcessedComplaints from "./pages/admin/NotProcessedComplaints";
import ClosedComplaints from "./pages/admin/ClosedComplaints";
import DiscussionManagement from "./pages/admin/DiscussionManagement";

// User
import UserDashboardLayout from "./pages/user/UserDashboardLayout";
import UserDashboard from "./pages/user/UserDashboard";
import ComplaintRegistration from "./pages/user/ComplaintRegistration";
import MyComplaints from "./pages/user/MyComplaints";
import DiscussionForum from "./pages/user/DiscussionForum";
import Profile from "./pages/user/Profile";
import ChangePassword from "./pages/user/ChangePassword";
import ChangeAdPassword from "./pages/admin/ChangeAdPassword";
import Pending from "./pages/user/Pending";
import Closed from "./pages/user/Closed";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/user-register" element={<UserRegister />} />

        {/* ================= ADMIN ROUTES ================= */}

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
        </Route>

        <Route path="/college-management" element={<DashboardLayout />}>
          <Route index element={<CollegeManagement />} />
        </Route>

        <Route path="/session-management" element={<DashboardLayout />}>
          <Route index element={<SessionManagement />} />
        </Route>

        <Route path="/complain-types" element={<DashboardLayout />}>
          <Route index element={<ComplainManagement />} />
        </Route>

        <Route path="/complains" element={<DashboardLayout />}>
          <Route index element={<ComplainList />} />
        </Route>

        <Route path="/user-management" element={<DashboardLayout />}>
          <Route index element={<UserManagement />} />
        </Route>

        <Route path="/blocked-users" element={<DashboardLayout />}>
          <Route index element={<BlockedUsers />} />
        </Route>



<Route
  path="/change-ad-password"
  element={<ChangeAdPassword />}
/>

        {/* ✅ Admin Discussion Forum */}
        <Route path="/discussion-forum" element={<DashboardLayout />}>
          <Route index element={<DiscussionManagement />} />
        </Route>

        <Route path="/pending-complaints" element={<DashboardLayout />}>
          <Route index element={<PendingComplaints />} />
        </Route>

        <Route path="/not-processed" element={<DashboardLayout />}>
          <Route index element={<NotProcessedComplaints />} />
        </Route>

        <Route path="/closed-complaints" element={<DashboardLayout />}>
          <Route index element={<ClosedComplaints />} />
        </Route>


        {/* ================= USER ROUTES ================= */}

        <Route path="/user" element={<UserDashboardLayout />}>

          <Route
            path="user-dashboard"
            element={<UserDashboard />}
          />

          <Route
            path="add-complaint"
            element={<ComplaintRegistration />}
          />

          <Route
            path="my-complaints"
            element={<MyComplaints />}
          />

          <Route
            path="pending"
            element={<Pending />}
          />

          <Route
            path="closed"
            element={<Closed />}
          />

          <Route
            path="discussion"
            element={<DiscussionForum />}
          />

          <Route
            path="profile"
            element={<Profile />}
          />
          <Route
            path="change-password"
            element={<ChangePassword />}
          />


        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;