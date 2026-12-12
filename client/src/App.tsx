import { Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/layout/SiteLayout";
import { HomePage } from "./pages/HomePage";
// import { ContactPage } from "./pages/ContactPage";
// import { NotFound } from "./pages/NotFound";
// import { PackagesPage } from "./pages/PackagesPage";
// import { QuickTourPage } from "./pages/QuickTourPage";
// import { RegistrationPage } from "./pages/RegistrationPage";

export default function App() {
  return (
    <>
      <SiteLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/*<Route path="/quick-tour" element={<QuickTourPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </SiteLayout>
    </>
  );
}
