import { Routes, Route } from 'react-router';
import LandingPage from '@/pages/LandingPage';
import CommercialPage from '@/pages/CommercialPage';
import ResidentialPage from '@/pages/ResidentialPage';
import ScrollToTop from '@/components/ScrollToTop';
import CRMLayout from '@/pages/crm/CRMLayout';
import DashboardPage from '@/pages/crm/DashboardPage';
import ContactsPage from '@/pages/crm/ContactsPage';
import ContactFormPage from '@/pages/crm/ContactFormPage';
import ContactDetailPage from '@/pages/crm/ContactDetailPage';
import QuotesPage from '@/pages/crm/QuotesPage';
import JobsPage from '@/pages/crm/JobsPage';
import TasksPage from '@/pages/crm/TasksPage';
import QuoteBuilderPage from '@/pages/crm/QuoteBuilderPage';
import BookPage from '@/pages/BookPage';
import PortalLayout from '@/pages/portal/PortalLayout';
import PortalDashboardPage from '@/pages/portal/PortalDashboardPage';
import PortalSchedulePage from '@/pages/portal/PortalSchedulePage';
import PortalQuotesPage from '@/pages/portal/PortalQuotesPage';
import CaresLandingPage from '@/pages/cares/CaresLandingPage';
import CaresServicesPage from '@/pages/cares/CaresServicesPage';
import CaresAboutPage from '@/pages/cares/CaresAboutPage';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public website */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/commercial" element={<CommercialPage />} />
        <Route path="/residential" element={<ResidentialPage />} />
        <Route path="/book" element={<BookPage />} />

        {/* Customer Portal */}
        <Route path="/portal" element={<PortalLayout><PortalDashboardPage /></PortalLayout>} />
        <Route path="/portal/schedule" element={<PortalLayout><PortalSchedulePage /></PortalLayout>} />
        <Route path="/portal/quotes" element={<PortalLayout><PortalQuotesPage /></PortalLayout>} />

        {/* Three Leaves Cares */}
        <Route path="/cares" element={<CaresLandingPage />} />
        <Route path="/cares/services" element={<CaresServicesPage />} />
        <Route path="/cares/about" element={<CaresAboutPage />} />

        {/* CRM */}
        <Route path="/crm" element={<CRMLayout><DashboardPage /></CRMLayout>} />
        <Route path="/crm/contacts" element={<CRMLayout><ContactsPage /></CRMLayout>} />
        <Route path="/crm/contacts/new" element={<CRMLayout><ContactFormPage /></CRMLayout>} />
        <Route path="/crm/contacts/:id" element={<CRMLayout><ContactDetailPage /></CRMLayout>} />
        <Route path="/crm/quotes" element={<CRMLayout><QuotesPage /></CRMLayout>} />
        <Route path="/crm/quotes/new" element={<CRMLayout><QuoteBuilderPage /></CRMLayout>} />
        <Route path="/crm/jobs" element={<CRMLayout><JobsPage /></CRMLayout>} />
        <Route path="/crm/tasks" element={<CRMLayout><TasksPage /></CRMLayout>} />
      </Routes>
    </>
  );
}

export default App;
