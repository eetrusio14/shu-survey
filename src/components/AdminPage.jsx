import { useState, useEffect } from "react";

const API = "http://localhost:3001/api";

export default function AdminPage({ password, onBack }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/admin/responses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    })
      .then(r => r.json())
      .then(data => {
        if (data.error) { setError(data.error); return; }
        const lines = data.csv.trim().split("\n").filter(Boolean);
        const parsed = lines.slice(1).map(line =>
          line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(v => v.replace(/^"|"$/g, ""))
        );
        setRows(parsed);
      })
      .catch(() => setError("Could not reach server."))
      .finally(() => setLoading(false));
  }, [password]);

  async function downloadCSV() {
    const res = await fetch(`${API}/admin/download`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "shu_survey_responses.csv";
    a.click();
  }

  const cols = ["Gender", "Year", "Living situation", "Major", "GPA"];

  return (
    <>
      <h1>Export responses</h1>
      <p className="sub">Review and download all collected survey data.</p>
      <button className="btn btn-primary" onClick={downloadCSV}>Download CSV</button>
      <button className="btn btn-secondary" onClick={onBack}>← Back to survey</button>

      <p className="preview-label">All responses</p>
      {loading && <p className="empty">Loading...</p>}
      {error && <p className="empty" style={{ color: "#c0392b" }}>{error}</p>}
      {!loading && !error && rows.length === 0 && <p className="empty">No responses yet</p>}
      {!loading && !error && rows.length > 0 && (
        <table>
          <thead><tr>{cols.map(c => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}>{v}</td>)}</tr>)}</tbody>
        </table>
      )}
    </>
  );
}
