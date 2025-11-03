import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import SecurityOperationsCenterSOCCommandDashboard from './pages/security-operations-center-soc-command-dashboard';
import EEGBiometricAnalyticsDashboard from './pages/eeg-biometric-analytics-dashboard';
import ExecutiveSecurityPostureDashboard from './pages/executive-security-posture-dashboard';
import NetworkThreatIntelligenceDashboard from './pages/network-threat-intelligence-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<EEGBiometricAnalyticsDashboard />} />
        <Route path="/security-operations-center-soc-command-dashboard" element={<SecurityOperationsCenterSOCCommandDashboard />} />
        <Route path="/eeg-biometric-analytics-dashboard" element={<EEGBiometricAnalyticsDashboard />} />
        <Route path="/executive-security-posture-dashboard" element={<ExecutiveSecurityPostureDashboard />} />
        <Route path="/network-threat-intelligence-dashboard" element={<NetworkThreatIntelligenceDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
