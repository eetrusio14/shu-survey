export default function PasswordPage({ onUnlock, onBack }) {
  return (
    <div style={{ textAlign: "center", padding: "2rem 0" }}>
      <h1 style={{ marginBottom: 8 }}>Admin access</h1>
      <p className="sub">Responses are stored in Google Sheets.<br />
        <a href="https://sheets.google.com" target="_blank" rel="noreferrer"
          style={{ color: "#1a1a1a", fontWeight: 500 }}>
          Open Google Sheets →
        </a>
      </p>
      <button className="btn btn-secondary" onClick={onBack}>← Back to survey</button>
    </div>
  );
}
