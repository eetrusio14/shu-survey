import { useState } from "react";
import MajorSearch from "./MajorSearch";

const SHEET_URL = "https://script.google.com/macros/s/AKfycbzC07mjaNtCcpylkXRB23WWBsOgn2hA6Nf03RsKyRYgHceJrvJkyUAK4gUgFQMVYEFS/exec";

export default function SurveyPage({ onAdminTrigger }) {
  const [form, setForm] = useState({ gender: "", year: "", living: "", major: "", gpa: "" });
  const [toast, setToast] = useState({ msg: "", err: false });
  const [count, setCount] = useState(() => parseInt(localStorage.getItem("shu_count") || "0"));
  const [loading, setLoading] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  function showToast(msg, err = false) {
    setToast({ msg, err });
    setTimeout(() => setToast({ msg: "", err: false }), 2500);
  }

  function set(field) { return e => setForm(f => ({ ...f, [field]: e.target.value })); }

  async function submit() {
    const { gender, year, living, major, gpa } = form;
    if (!gender || !year || !living) { showToast("Please fill in all fields.", true); return; }
    if (!major) { showToast("Please select a major.", true); return; }
    const gpaNum = parseFloat(gpa);
    if (!gpa || isNaN(gpaNum) || gpaNum < 0 || gpaNum > 4) { showToast("Enter a GPA between 0.00 and 4.00.", true); return; }

    setLoading(true);
    try {
      await fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gender, year, living, major, gpa: gpaNum.toFixed(2) })
      });
      const newCount = count + 1;
      setCount(newCount);
      localStorage.setItem("shu_count", newCount);
      setForm({ gender: "", year: "", living: "", major: "", gpa: "" });
      showToast("Response submitted. Thank you!");
    } catch {
      showToast("Submission failed. Check your connection.", true);
    } finally {
      setLoading(false);
    }
  }

  function handleCounterClick() {
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 3) { setClickCount(0); onAdminTrigger(); }
    setTimeout(() => setClickCount(0), 600);
  }

  return (
    <>
      <h1>Academic performance survey</h1>
      <p className="sub">Seton Hall University — all responses are self-reported.</p>

      <div className="row">
        <div className="field">
          <label>Gender</label>
          <select value={form.gender} onChange={set("gender")}>
            <option value="">Select</option>
            <option>Male</option><option>Female</option>
            <option>Non-binary</option><option>Prefer not to say</option>
          </select>
        </div>
        <div className="field">
          <label>Year</label>
          <select value={form.year} onChange={set("year")}>
            <option value="">Select</option>
            <option>Freshman</option><option>Sophomore</option>
            <option>Junior</option><option>Senior</option><option>Graduate</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label>Living situation</label>
        <select value={form.living} onChange={set("living")}>
          <option value="">Select</option>
          <option value="On-campus">On-campus resident</option>
          <option value="Commuter">Commuter</option>
        </select>
      </div>

      <div className="field">
        <label>Major</label>
        <MajorSearch value={form.major} onChange={val => setForm(f => ({ ...f, major: val }))} />
      </div>

      <div className="field">
        <label>Self-reported GPA <span style={{ fontWeight: 400, color: "#aaa" }}>(0.00 – 4.00)</span></label>
        <input type="number" min="0" max="4" step="0.01" placeholder="e.g. 3.45"
          value={form.gpa} onChange={set("gpa")} />
      </div>

      <hr />
      <button className="btn btn-primary" onClick={submit} disabled={loading}>
        {loading ? "Submitting..." : "Submit response"}
      </button>
      <p className="toast" style={{ color: toast.err ? "#c0392b" : "#27ae60" }}>{toast.msg}</p>
      <p className="counter" onClick={handleCounterClick}>
        {count} response{count !== 1 ? "s" : ""} collected
      </p>
    </>
  );
}
