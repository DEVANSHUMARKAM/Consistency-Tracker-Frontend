import { useState } from "react";
import BASE_URL from "../api";

function AddLearningModal({ onClose, onSaved }) {
  const [subject, setSubject] = useState("");
  const [conceptInput, setConceptInput] = useState("");
  const [concepts, setConcepts] = useState([]);
  const [saving, setSaving] = useState(false);

  const addConcept = () => {
    if (conceptInput.trim()) {
      setConcepts([...concepts, conceptInput.trim()]);
      setConceptInput("");
    }
  };

  const removeConcept = (i) => {
    setConcepts(concepts.filter((_, idx) => idx !== i));
  };

  const saveLearning = async () => {
    if (!subject || concepts.length === 0) return;

    setSaving(true);

    await fetch(`${BASE_URL}/api/session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: new Date().toISOString().split("T")[0],
        subject,
        concepts
      })
    });

    setSaving(false);
    onSaved();
  };

  return (
    <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.7)" }}>
      <div className="modal-dialog modal-dialog-centered modal-fullscreen-sm-down">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Add Learning</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Subject</label>
              <input
                className="form-control"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Concept</label>
              <div className="d-flex">
                <input
                  className="form-control"
                  value={conceptInput}
                  onChange={(e) => setConceptInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addConcept()}
                />
                <button className="btn btn-secondary ms-2" onClick={addConcept}>
                  Add
                </button>
              </div>
            </div>

            <div className="mb-2">
              {concepts.map((c, i) => (
                <span
                  key={i}
                  className="badge bg-success me-2 mb-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => removeConcept(i)}
                >
                  {c} ×
                </span>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button
              className="btn btn-success"
              onClick={saveLearning}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddLearningModal;
