import {

  BrowserRouter,
  Routes,
  Route

} from "react-router-dom";

import {

  AuthProvider

} from "./context/AuthContext";

import ProtectedRoute from "./routes/ProtectedRoute";

import Login from "./pages/auth/Login";

import Dashboard from "./pages/dashboard/Dashboard";

import DashboardLayout from "./layouts/DashboardLayout";

import Projects from "./pages/projects/Projects";

function App() {

  return (

    <AuthProvider>

      <BrowserRouter>

        <Routes>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/"
            element={

              <ProtectedRoute>

                <DashboardLayout>

                  <Dashboard />

                </DashboardLayout>

              </ProtectedRoute>

            }
          />
<Route
    path="/projects"
    element={<Projects />}
/>
        </Routes>

      </BrowserRouter>

    </AuthProvider>

  )

}

export default App