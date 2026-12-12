import { Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/layout/SiteLayout";
import { HomePage } from "./pages/HomePage";
import { ContactPage } from "./pages/ContactPage";
import { PackagesPage } from "./pages/PackagesPage";
import { NotFound } from "./pages/NotFound";
import { QuickTourPage } from "./pages/QuickTourPage";
// import { RegistrationPage } from "./pages/RegistrationPage";

export default function App() {
  return (
    <>
      <SiteLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/quick-tour" element={<QuickTourPage />} />
          {/*
          <Route path="/register" element={<RegistrationPage />} />
           */}
        </Routes>
      </SiteLayout>
    </>
  );
}
