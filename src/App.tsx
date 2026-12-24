import { Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { DivisionPage } from '@/pages/DivisionPage';
import { BlogPage } from '@/pages/BlogPage';
import { BlogPostPage } from '@/pages/BlogPostPage';
import { RegistryPage } from '@/pages/RegistryPage';
import { PhysicianProfilePage } from '@/pages/PhysicianProfilePage';
import { TrialLawyersPage } from '@/pages/TrialLawyersPage';
import { MedicalExpertWitnessPage } from '@/pages/MedicalExpertWitnessPage';
import { CaseTypePage } from '@/pages/CaseTypePage';
import { CASE_TYPES } from '@/data/caseTypes';
import { PrivacyPage, TermsPage } from '@/pages/LegalPage';
import { Footer } from '@/components/Footer';
import './App.css';

export function AppRoutes() {
  return (
    <div className="relative">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/divisions/:slug" element={<DivisionPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/trial-lawyers" element={<TrialLawyersPage />} />
        <Route path="/medical-expert-witness" element={<MedicalExpertWitnessPage />} />
        {CASE_TYPES.map((caseType) => (
          <Route key={caseType.slug} path={`/${caseType.slug}`} element={<CaseTypePage caseType={caseType} />} />
        ))}
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/experts" element={<RegistryPage />} />
        <Route path="/experts/:slug" element={<PhysicianProfilePage />} />
        <Route path="/registry" element={<Navigate to="/experts" replace />} />
        <Route path="/registry/*" element={<Navigate to="/experts" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}
