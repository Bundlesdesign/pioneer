import { useEffect } from "react";

const pageTitles = {
  home: "PioneerBank — Banking, held to a higher standard.",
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

  return children;
}