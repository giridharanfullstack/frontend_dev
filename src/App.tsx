import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DarkstoreManagement } from "./components/DarkstoreManagement";
import { ProductionManagement } from "./components/ProductionManagement";
import { MerchManagement } from "./components/MerchManagement";
import { RiderManagement } from "./components/RiderManagement";
import { FinanceManagement } from "./components/FinanceManagement";
import { VendorManagement } from "./components/VendorManagement";
import { WarehouseManagement } from "./components/WarehouseManagement";
import { AdminManagement } from "./components/AdminManagement";
import { LoginScreen } from "./components/LoginScreen";
import { SuperAdminToolbar } from "./components/SuperAdminToolbar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Toaster } from "./components/ui/sonner";
import { ROUTES, getDefaultRoute } from "./config/routes";

function AppRoutes() {
  const { isSuperAdmin, currentRole } = useAuth();

  return (
    <>
      {isSuperAdmin && currentRole && (
        <SuperAdminToolbar />
      )}

      <div className={isSuperAdmin && currentRole ? "pt-14" : ""}>
        <Routes>
          <Route path="/login" element={<LoginScreen />} />
          
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminManagement />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/darkstore/*"
            element={
              <ProtectedRoute>
                <DarkstoreManagement />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/production/*"
            element={
              <ProtectedRoute>
                <ProductionManagement />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/merch/*"
            element={
              <ProtectedRoute>
                <MerchManagement />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/rider/*"
            element={
              <ProtectedRoute>
                <RiderManagement />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/finance/*"
            element={
              <ProtectedRoute>
                <FinanceManagement />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/vendor/*"
            element={
              <ProtectedRoute>
                <VendorManagement />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/warehouse/*"
            element={
              <ProtectedRoute>
                <WarehouseManagement />
              </ProtectedRoute>
            }
          />
          
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>

      <Toaster />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;