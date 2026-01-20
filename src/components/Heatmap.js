import React, { useEffect, useState } from "react";
import BASE_URL from "../api";


const COLOR_SCALE = ["#ebedf0", "#c6e48b", "#7bc96f", "#239a3b", "#196127"];

function getColor(count) {
  if (count === 0) return COLOR_SCALE[0];
  if (count <= 2) return COLOR_SCALE[1];
  if (count <= 4) return COLOR_SCALE[2];
  if (count <= 6) return COLOR_SCALE[3];
  return COLOR_SCALE[4];
}

function Heatmap({ refreshKey }) {
  const [data, setData] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [dayData, setDayData] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [editSubject, setEditSubject] = useState("");
  const [editConcepts, setEditConcepts] = useState("");

  /* =====================
     FETCH HEATMAP
     ===================== */
  const fetchHeatmap = () => {
    fetch(`${BASE_URL}/api/sessions/heatmap?start=2026-01-01&end=2026-12-31`)

      .then(res => res.json())
      .then(result => {
        const map = {};
        result.forEach(d => {
          map[d.date] = d.count;
        });
        setData(map);
      });
  };

  useEffect(() => {
    fetchHeatmap();
  }, [refreshKey]);

  /* =====================
     FETCH DAY COMMITS
     ===================== */
  const fetchDayData = (date) => {
    fetch(`${BASE_URL}/api/sessions/day?date=${date}`)

      .then(res => res.json())
      .then(result => {
        setSelectedDate(date);
        setDayData(result);
        setEditingId(null);
      });
  };

  /* =====================
     SAVE EDIT
     ===================== */
  const saveEdit = async (id) => {
    await fetch(`${BASE_URL}/api/sessions/${id}`, {

      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: editSubject,
        concepts: editConcepts.split(",").map(c => c.trim())
      })
    });

    fetchDayData(selectedDate);
    fetchHeatmap();
    setEditingId(null);
  };

  /* =====================
     DELETE COMMIT
     ===================== */
  const deleteCommit = async (id) => {
    if (!window.confirm("Delete this commit?")) return;

    await fetch(`${BASE_URL}/api/sessions/${id}`, {

      method: "DELETE"
    });

    fetchDayData(selectedDate);
    fetchHeatmap();
  };

  /* =====================
     CLOSE DAY PANEL
     ===================== */
  const closeDayPanel = () => {
    setSelectedDate(null);
    setDayData([]);
    setEditingId(null);
  };

  /* =====================
     GENERATE JAN (DEMO)
     ===================== */
  const days = [];
  for (let i = 1; i <= 31; i++) {
    const day = String(i).padStart(2, "0");
    const date = `2026-01-${day}`;
    const count = data[date] || 0;

    days.push(
      <div
        key={date}
        onClick={() => fetchDayData(date)}
        title={`${date}: ${count} concepts`}
        style={{
          width: 14,
          height: 14,
          margin: 2,
          backgroundColor: getColor(count),
          cursor: "pointer",
          borderRadius: 2
        }}
      />
    );
  }

  return (
    <div>
      <h4>January 2026</h4>

      <div style={{ display: "flex", flexWrap: "wrap", width: 120 }}>
        {days}
      </div>

      {/* =====================
         DAY DETAIL PANEL
         ===================== */}
      {selectedDate && (
        <div className="mt-4 p-3 border rounded">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0">Commits on {selectedDate}</h5>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={closeDayPanel}
            >
              ✕ Close
            </button>
          </div>

          {dayData.length === 0 && (
            <p className="text-muted">No commits for this day.</p>
          )}

          {dayData.map((s) => (
            <div key={s.id} className="mb-4">
              {editingId === s.id ? (
                <>
                  <input
                    className="form-control mb-2"
                    value={editSubject}
                    onChange={e => setEditSubject(e.target.value)}
                  />

                  <textarea
                    className="form-control mb-2"
                    value={editConcepts}
                    onChange={e => setEditConcepts(e.target.value)}
                  />

                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => saveEdit(s.id)}
                  >
                    Save
                  </button>

                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <strong>{s.subject}</strong>
                  <ul>
                    {s.concepts.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>

                  <small className="text-muted">
                    Last updated at{" "}
                    {new Date(s.createdAt).toLocaleTimeString()}
                  </small>

                  <div className="mt-2">
                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => {
                        setEditingId(s.id);
                        setEditSubject(s.subject);
                        setEditConcepts(s.concepts.join(", "));
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => deleteCommit(s.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Heatmap;
