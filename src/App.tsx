import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Dashboard from './pages/Dashboard'
import Success from './pages/Success'
import Support from './pages/Support'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import RefundPolicy from './pages/RefundPolicy'
import AssetVerification from './pages/AssetVerification'
import TestAdmin from './pages/TestAdmin'
import AffiliateDashboard from './pages/AffiliateDashboard'
import AlignmentReview from './pages/AlignmentReview'
import AlignmentReviewAr from './pages/AlignmentReviewAr'
import PlanCheckout from './pages/PlanCheckout'
import PlansPage from './pages/PlansPage'
import ClawLanding from './pages/ClawLanding'
import { useAuth } from './context/AuthContext'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-gold-500 text-2xl font-bold animate-pulse">
          Loading Command Center...
        </div>
      </div>
    )
  }

  return user ? <>{children}</> : <Navigate to="/" replace />
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/support" element={<Support />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsOfService />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/verify/:assetId" element={<AssetVerification />} />
        <Route path="/test-admin" element={<TestAdmin />} />
        <Route path="/alignment-review" element={<AlignmentReview />} />
        <Route path="/alignment-review-ar" element={<AlignmentReviewAr />} />
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/plans/:slug" element={<PlanCheckout />} />
        <Route path="/claw" element={<ClawLanding />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/success"
          element={
            <ProtectedRoute>
              <Success />
            </ProtectedRoute>
          }
        />
        <Route
          path="/affiliate"
          element={
            <ProtectedRoute>
              <AffiliateDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}

export default App;
