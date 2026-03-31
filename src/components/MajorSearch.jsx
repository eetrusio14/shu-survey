import { useState, useRef, useEffect } from "react";
import { allMajors } from "../majors";

export default function MajorSearch({ value, onChange }) {
  const [query, setQuery] = useState(value || "");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const filtered = query
    ? allMajors.filter(m => m.name.toLowerCase().includes(query.toLowerCase()))
    : [];
  const ref = useRef(null);

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function select(item) {
    setQuery(item.name);
    onChange(item.name);
    setOpen(false);
    setActiveIdx(-1);
  }

  function handleKey(e) {
    if (!open || !filtered.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, filtered.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, 0)); }
    else if (e.key === "Enter" && activeIdx >= 0) { select(filtered[activeIdx]); }
    else if (e.key === "Escape") setOpen(false);
  }

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <input
        type="text"
        placeholder="Search your major..."
        value={query}
        onChange={e => { setQuery(e.target.value); onChange(""); setOpen(true); setActiveIdx(-1); }}
        onFocus={() => { if (query) setOpen(true); }}
        onKeyDown={handleKey}
        autoComplete="off"
      />
      {open && filtered.length > 0 && (
        <div className="dropdown">
          {(() => {
            let lastGroup = "";
            return filtered.map((item, i) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              return (
                <div key={i}>
                  {showGroup && <div className="dropdown-group">{item.group}</div>}
                  <div
                    className={`dropdown-option${i === activeIdx ? " active" : ""}`}
                    onMouseDown={() => select(item)}
                  >
                    {item.name}
                  </div>
                </div>
              );
            });
          })()}
        </div>
      )}
    </div>
  );
}
