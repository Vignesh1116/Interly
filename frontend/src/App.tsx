import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { AptitudePage } from "./pages/AptitudePage";
import { CommunicationPage } from "./pages/CommunicationPage";
import { ConversationSimulatorPage } from "./pages/ConversationSimulatorPage";
import { DashboardPage } from "./pages/DashboardPage";
import { GDTrainingPage } from "./pages/GDTrainingPage";
import { GrammarPage } from "./pages/GrammarPage";
import { HRMasterPage } from "./pages/HRMasterPage";
import { ListeningPage } from "./pages/ListeningPage";
import { LoginPage } from "./pages/LoginPage";
import { MistakeAnalyzerPage } from "./pages/MistakeAnalyzerPage";
import { MockInterviewPage } from "./pages/MockInterviewPage";
import { SentenceLabPage } from "./pages/SentenceLabPage";
import { SettingsPage } from "./pages/SettingsPage";
import { SevenDayPage } from "./pages/SevenDayPage";
import { SpeakWithoutFearPage } from "./pages/SpeakWithoutFearPage";
import { TypingEmailPage } from "./pages/TypingEmailPage";
import { WalkinPlannerPage } from "./pages/WalkinPlannerPage";
import { WalkinTracksPage } from "./pages/WalkinTracksPage";

const AppRoutes: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F8FC]">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#635BFF] border-t-transparent" />
          <p className="mt-3 text-xs font-medium text-[#64748B]">Loading JobReady Pro...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/mistake-analyzer" element={<MistakeAnalyzerPage />} />
        <Route path="/communication" element={<CommunicationPage />} />
        <Route path="/speak-without-fear" element={<SpeakWithoutFearPage />} />
        <Route path="/conversation-simulator" element={<ConversationSimulatorPage />} />
        <Route path="/seven-day" element={<SevenDayPage />} />
        <Route path="/grammar" element={<GrammarPage />} />
        <Route path="/sentence-lab" element={<SentenceLabPage />} />
        <Route path="/listening" element={<ListeningPage />} />
        <Route path="/walkin-tracks" element={<WalkinTracksPage />} />
        <Route path="/hr-master" element={<HRMasterPage />} />
        <Route path="/mock-interview" element={<MockInterviewPage />} />
        <Route path="/aptitude" element={<AptitudePage />} />
        <Route path="/typing-email" element={<TypingEmailPage />} />
        <Route path="/gd-training" element={<GDTrainingPage />} />
        <Route path="/walkin-planner" element={<WalkinPlannerPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
