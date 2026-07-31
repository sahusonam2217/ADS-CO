import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import './index.css';

import HomePage from './pages/home/HomePage';
import NewsDetailPage from './pages/home/NewsDetailPage';
import CareerPage from './pages/career/CareerPage';
import FloatingContact from './components/layout/FloatingContact';
import GstMrpCalculator from './pages/calculators/GstMrpCalculator';
import GstRateCalculator from './pages/calculators/GstRateCalculator';
import GstCalculator from './pages/calculators/GstCalculator';
import TaxCalculator from './pages/calculators/TaxCalculator';
import TdsCalculator from './pages/calculators/TdsCalculator';
import NetProfitCalculator from './pages/calculators/NetProfitCalculator';
import NetWorthCalculator from './pages/calculators/NetWorthCalculator';
import EffectiveCapitalCalculator from './pages/calculators/EffectiveCapitalCalculator';
import HraCalculator from './pages/calculators/HraCalculator';
import NscCalculator from './pages/calculators/NscCalculator';
import EmiCalculator from './pages/calculators/EmiCalculator';
import AutoLoanCalculator from './pages/calculators/AutoLoanCalculator';
import HomeLoanCalculator from './pages/calculators/HomeLoanCalculator';
import GetNoOfInstallmentsCalculator from './pages/calculators/GetNoOfInstallmentsCalculator';
import ReraDeveloperCalculator from './pages/calculators/ReraDeveloperCalculator';
import ReraDelayInterestCalculator from './pages/calculators/ReraDelayInterestCalculator';
import ReraRefundCalculator from './pages/calculators/ReraRefundCalculator';
import QuickLinks from './pages/knowledge-bank/links/QuickLinks';
import IncomeTaxQuickLinks from './pages/knowledge-bank/links/IncomeTaxQuickLinks';
import ServiceTaxQuickLinks from './pages/knowledge-bank/links/ServiceTaxQuickLinks';
import McaQuickLinks from './pages/knowledge-bank/links/McaQuickLinks';
import EsiQuickLinks from './pages/knowledge-bank/links/EsiQuickLinks';
import PfQuickLinks from './pages/knowledge-bank/links/PfQuickLinks';
import DelhiVatQuickLinks from './pages/knowledge-bank/links/DelhiVatQuickLinks';
import MaharashtraVatQuickLinks from './pages/knowledge-bank/links/MaharashtraVatQuickLinks';
import IcsiQuickLinks from './pages/knowledge-bank/links/IcsiQuickLinks';
import IcaiQuickLinks from './pages/knowledge-bank/links/IcaiQuickLinks';
import IcwaiQuickLinks from './pages/knowledge-bank/links/IcwaiQuickLinks';
import PropertyRegistrationQuickLinks from './pages/knowledge-bank/links/PropertyRegistrationQuickLinks';
import OthersQuickLinks from './pages/knowledge-bank/links/OthersQuickLinks';
import ImportantLinks from './pages/knowledge-bank/links/ImportantLinks';
import GstVatLinks from './pages/knowledge-bank/links/GstVatLinks';
import EaseOfDoingBusiness from './pages/knowledge-bank/links/EaseOfDoingBusiness';
import RbiSebiBulletins from './pages/knowledge-bank/bulletins/RbiSebiBulletins';
import NotificationBulletins from './pages/knowledge-bank/bulletins/NotificationBulletins';
import CircularBulletins from './pages/knowledge-bank/bulletins/CircularBulletins';
import IncomeTaxBulletins from './pages/knowledge-bank/bulletins/IncomeTaxBulletins';
import ServiceTaxBulletins from './pages/knowledge-bank/bulletins/ServiceTaxBulletins';
import CentralSalesTaxBulletins from './pages/knowledge-bank/bulletins/CentralSalesTaxBulletins';
import ExciseMattersBulletins from './pages/knowledge-bank/bulletins/ExciseMattersBulletins';
import CustomsBulletins from './pages/knowledge-bank/bulletins/CustomsBulletins';
import CompanyLawBulletins from './pages/knowledge-bank/bulletins/CompanyLawBulletins';
import LabourLawsBulletins from './pages/knowledge-bank/bulletins/LabourLawsBulletins';
import FemaBulletins from './pages/knowledge-bank/bulletins/FemaBulletins';
import LlpActBulletins from './pages/knowledge-bank/bulletins/LlpActBulletins';
import AccountingStandardBulletins from './pages/knowledge-bank/bulletins/AccountingStandardBulletins';
import OthersBulletins from './pages/knowledge-bank/bulletins/OthersBulletins';
import GstBulletins from './pages/knowledge-bank/bulletins/GstBulletins';
import IgstBulletins from './pages/knowledge-bank/bulletins/IgstBulletins';
import UtgstBulletins from './pages/knowledge-bank/bulletins/UtgstBulletins';
import CompensationCessBulletins from './pages/knowledge-bank/bulletins/CompensationCessBulletins';
import IbcRegulationBulletins from './pages/knowledge-bank/bulletins/IbcRegulationBulletins';
import VatBulletins from './pages/knowledge-bank/bulletins/VatBulletins';
import DelhiVatBulletins from './pages/knowledge-bank/bulletins/vat/DelhiVatBulletins';
import MumbaiVatBulletins from './pages/knowledge-bank/bulletins/vat/MumbaiVatBulletins';
import GujaratVatBulletins from './pages/knowledge-bank/bulletins/vat/GujaratVatBulletins';
import TelanganaVatBulletins from './pages/knowledge-bank/bulletins/vat/TelanganaVatBulletins';
import TamilNaduVatBulletins from './pages/knowledge-bank/bulletins/vat/TamilNaduVatBulletins';
import BulletinDetailPage from './pages/knowledge-bank/bulletins/BulletinDetailPage';

// Placeholder Pages for now
const Calculators = () => <div style={{ padding: 'var(--space-8)' }}><h2>Calculators</h2><p>Select a calculator from the Knowledge Bank menu.</p></div>;
const Bulletins = () => <div style={{ padding: 'var(--space-8)' }}><h2>Bulletins</h2><p>The 20 categories of PDFs from the MySQL backend will display here.</p></div>;
const Links = () => <div style={{ padding: 'var(--space-8)' }}><h2>Links</h2><p>The 4 link modules will be placed here.</p></div>;

const ScrollToHashElement = () => {
  const location = useLocation();
  
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.replace('#', ''));
      if (element) {
        // Small timeout ensures the page has rendered before attempting to scroll
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, [location]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToHashElement />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        
        {/* Navigation Bar */}
        <Navbar />

        {/* Dynamic Page Content Area */}
        <main style={{ flex: 1, backgroundColor: 'var(--bg-alt)' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/news/detail/:id" element={<NewsDetailPage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/knowledge-bank/calculators" element={<Calculators />} />
            <Route path="/knowledge-bank/calculators/gst-mrp" element={<GstMrpCalculator />} />
            <Route path="/knowledge-bank/calculators/gst-rate" element={<GstRateCalculator />} />
            <Route path="/knowledge-bank/calculators/gst" element={<GstCalculator />} />
            <Route path="/knowledge-bank/calculators/tax" element={<TaxCalculator />} />
            <Route path="/knowledge-bank/calculators/tds" element={<TdsCalculator />} />
            <Route path="/knowledge-bank/calculators/net-profit" element={<NetProfitCalculator />} />
            <Route path="/knowledge-bank/calculators/net-worth" element={<NetWorthCalculator />} />
            <Route path="/knowledge-bank/calculators/effective-capital" element={<EffectiveCapitalCalculator />} />
            <Route path="/knowledge-bank/calculators/hra" element={<HraCalculator />} />
            <Route path="/knowledge-bank/calculators/nsc" element={<NscCalculator />} />
            <Route path="/knowledge-bank/calculators/emi" element={<EmiCalculator />} />
            <Route path="/knowledge-bank/calculators/auto-loan" element={<AutoLoanCalculator />} />
            <Route path="/knowledge-bank/calculators/home-loan" element={<HomeLoanCalculator />} />
            <Route path="/knowledge-bank/calculators/installments" element={<GetNoOfInstallmentsCalculator />} />
            <Route path="/knowledge-bank/calculators/rera/developers" element={<ReraDeveloperCalculator />} />
            <Route path="/knowledge-bank/calculators/rera/delay-interest" element={<ReraDelayInterestCalculator />} />
            <Route path="/knowledge-bank/calculators/rera/refund" element={<ReraRefundCalculator />} />
            <Route path="/detail/:id" element={<BulletinDetailPage />} />
            <Route path="/knowledge-bank/bulletins" element={<Bulletins />} />
            <Route path="/knowledge-bank/bulletins/rbi-sebi" element={<RbiSebiBulletins />} />
            <Route path="/knowledge-bank/bulletins/notification" element={<NotificationBulletins />} />
            <Route path="/knowledge-bank/bulletins/circular" element={<CircularBulletins />} />
            <Route path="/knowledge-bank/bulletins/income-tax" element={<IncomeTaxBulletins />} />
            <Route path="/knowledge-bank/bulletins/service-tax" element={<ServiceTaxBulletins />} />
            <Route path="/knowledge-bank/bulletins/central-sales-tax" element={<CentralSalesTaxBulletins />} />
            <Route path="/knowledge-bank/bulletins/excise-matters" element={<ExciseMattersBulletins />} />
            <Route path="/knowledge-bank/bulletins/customs" element={<CustomsBulletins />} />
            <Route path="/knowledge-bank/bulletins/company-law" element={<CompanyLawBulletins />} />
            <Route path="/knowledge-bank/bulletins/labour-laws" element={<LabourLawsBulletins />} />
            <Route path="/knowledge-bank/bulletins/fema" element={<FemaBulletins />} />
            <Route path="/knowledge-bank/bulletins/llp-act-2008" element={<LlpActBulletins />} />
            <Route path="/knowledge-bank/bulletins/accounting-standard" element={<AccountingStandardBulletins />} />
            <Route path="/knowledge-bank/bulletins/others" element={<OthersBulletins />} />
            <Route path="/knowledge-bank/bulletins/gst" element={<GstBulletins />} />
            <Route path="/knowledge-bank/bulletins/vat" element={<VatBulletins />} />
            <Route path="/knowledge-bank/bulletins/vat/delhi" element={<DelhiVatBulletins />} />
            <Route path="/knowledge-bank/bulletins/vat/mumbai" element={<MumbaiVatBulletins />} />
            <Route path="/knowledge-bank/bulletins/vat/gujarat" element={<GujaratVatBulletins />} />
            <Route path="/knowledge-bank/bulletins/vat/telangana" element={<TelanganaVatBulletins />} />
            <Route path="/knowledge-bank/bulletins/vat/tamilnadu" element={<TamilNaduVatBulletins />} />
            <Route path="/knowledge-bank/bulletins/igst" element={<IgstBulletins />} />
            <Route path="/knowledge-bank/bulletins/utgst" element={<UtgstBulletins />} />
            <Route path="/knowledge-bank/bulletins/compensation-cess" element={<CompensationCessBulletins />} />
            <Route path="/knowledge-bank/bulletins/ibc-regulation" element={<IbcRegulationBulletins />} />
            <Route path="/knowledge-bank/links" element={<Links />} />
            <Route path="/knowledge-bank/links/quick-links" element={<QuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/income-tax" element={<IncomeTaxQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/service-tax" element={<ServiceTaxQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/mca" element={<McaQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/esi" element={<EsiQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/pf" element={<PfQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/delhi-vat" element={<DelhiVatQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/maharashtra-vat" element={<MaharashtraVatQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/icsi" element={<IcsiQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/icai" element={<IcaiQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/icwai" element={<IcwaiQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/property-registration" element={<PropertyRegistrationQuickLinks />} />
            <Route path="/knowledge-bank/links/quick-links/others" element={<OthersQuickLinks />} />
            <Route path="/knowledge-bank/links/important-links" element={<ImportantLinks />} />
            <Route path="/knowledge-bank/links/gst-vat-links" element={<GstVatLinks />} />
            <Route path="/knowledge-bank/links/ease-of-doing-business" element={<EaseOfDoingBusiness />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Global Floating Contact Buttons */}
        <FloatingContact />

      </div>
    </Router>
  );
}

export default App;
