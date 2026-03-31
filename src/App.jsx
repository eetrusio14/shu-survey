import { useState } from "react";
import SurveyPage from "./components/SurveyPage";
import PasswordPage from "./components/PasswordPage";
import "./index.css";

export default function App() {
  const [page, setPage] = useState("survey");

  return (
    <div className="card">
      {page === "survey" && (
        <SurveyPage onAdminTrigger={() => setPage("admin")} />
      )}
      {page === "admin" && (
        <PasswordPage onBack={() => setPage("survey")} />
      )}
    </div>
  );
}
