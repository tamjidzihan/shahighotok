import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/": "Bangladeshi Matrimonial Service | ShahiGhotok.com",
  "/quick-tour": "Matrimony Service Process in Bangladesh | Quick Tour",
  "/packages": "Matrimony Service Packages | ShahiGhotok.com",
  "/register": "Register on ShahiGhotok.com | Matrimony",
  "/contact-us": "Contact Us | Trusted Bangladeshi Matrimony | ShahiGhotok.com",
};

export function RouteMetadata() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      location.pathname === "/register" &&
      new URLSearchParams(location.search).get("mode") === "login"
        ? "Member Login | ShahiGhotok.com"
        : (pageTitles[location.pathname] ?? "ShahiGhotok.com");
  }, [location.pathname, location.search]);

  return <></>;
}
