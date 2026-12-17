import { Routes, Route } from "react-router";
import "./App.css";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ClearanceTypePage from "./pages/ClearanceTypePage";
import DepartmentPage from "./pages/DepartmentPage";
import StudentPage from "./pages/StudentPage";
import OfficerPage from "./pages/OfficerPage";
import OfficerDetailPage from "./pages/OfficerDetailPage";
import ClearanceRequestPage from "./pages/ClearanceRequestPage";
import ClearanceRequestFormPage from "./pages/ClearanceRequestFormPage";
import ClearanceRequestDetailPage from "./pages/ClearanceRequestDetailPage";
import StudentHistoryPage from "./pages/StudentHistoryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="clearance-types" element={<ClearanceTypePage />} />
        <Route path="departments" element={<DepartmentPage />} />
        <Route path="students" element={<StudentPage />} />
        <Route path="officers" element={<OfficerPage />} />
        <Route path="officers/:id" element={<OfficerDetailPage />} />
        <Route path="clearance-requests" element={<ClearanceRequestPage />} />
        <Route
          path="clearance-requests/new"
          element={<ClearanceRequestFormPage />}
        />
        <Route
          path="clearance-requests/:id"
          element={<ClearanceRequestDetailPage />}
        />
        <Route
          path="students/:regNumber/clearance-documents"
          element={<StudentHistoryPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
