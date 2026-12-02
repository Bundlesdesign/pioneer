import { useEffect } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

const pageTitles = {
  home: "PioneerBank — Your money. Your next big thing.",
  about: "About — PioneerBank",
  login: "Log in — PioneerBank",
  register: "Open an account — PioneerBank",
  dashboard: "Dashboard — PioneerBank",
  admin: "Admin — PioneerBank",
};

export default function PageLayout({ page, children }) {
  useEffect(() => {
    document.title = pageTitles[page] ?? "PioneerBank";
    document.body.classList.add("min-h-screen");
  }, [page]);

  return (
    <>
      {children}
      {page !== "home" && page !== "dashboard" && <ThemeToggle />}
    </>
  );
}