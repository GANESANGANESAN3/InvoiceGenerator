import { useState } from "react";
import { Link } from "react-router-dom";

function Maincontent() {
  const steps = ["Add Invoice Details"];
  const [step, setStep] = useState(0);
  const progress = ((step + 1) / steps.length) * 100;

  const [showDue, setShowDue] = useState(false);

  return (
    <>
      {/* Top bar (keep yours if you already have one) */}
      <nav className="bg-primary text-white py-3">
        <div className="container d-flex justify-content-between align-items-center">
          <h1 className="h5 m-0">Invoice Generator</h1>
          <div className="d-flex gap-2">
            <Link to="/history" className="btn btn-outline-light btn-sm px-2">History</Link>
            <Link to="/about" className="btn btn-outline-light btn-sm px-2">About</Link>
          </div>
        </div>
      </nav>

      {/* Page title */}
      <div className="container text-center my-4">
        <h1 className="display-6 fw-semibold">
          Invoice generator (add invoice details, customize and share)
        </h1>
      </div>

      {/* Stepper + progress */}
      <div className="container mb-3">
        <div className="d-flex align-items-center gap-3 flex-wrap">
          {steps.map((s, i) => (
            <div key={s} className="d-flex align-items-center">
              <div
                className={`step-circle me-2 ${i <= step ? "active" : ""}`}
                aria-hidden
              >
                {i + 1}
              </div>
              <span className="me-3">{s}</span>
              {i < steps.length - 1 && <span className="text-secondary">&rsaquo;</span>}
            </div>
          ))}
        </div>
        <div className="progress mt-2" role="progressbar" aria-label="wizard progress">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Main card */}
      <div className="container mb-5">
        <div className="card shadow-sm">
          <div className="card-body">
            {/* Editable title */}
            <div className="d-flex justify-content-center">
              <div className="position-relative d-inline-block">
                <input
                  type="text"
                  defaultValue="Invoice"
                  className="title-input"
                  aria-label="Invoice title"
                />
                <i className="bi bi-pencil pencil-icon" aria-hidden="true"></i>
              </div>
            </div>

            {/* Two-column header area */}
            <div className="row g-4 mt-4">
              {/* Left: invoice meta */}
              <div className="col-12 col-lg-6">
                <div className="mb-3">
                  <label className="form-label fw-semibold">Invoice No<span className="text-danger">*</span></label>
                  <input type="text" defaultValue="A00001"
                         className="form-control form-control-underline" />
                </div>

                <div className="mb-2">
                  <label className="form-label fw-semibold">Invoice Date<span className="text-danger">*</span></label>
                  <div className="position-relative">
                    <input type="date" className="form-control form-control-underline pe-5"/>
                    <i className="bi bi-calendar calendar-icon" />
                  </div>
                </div>

                {!showDue ? (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary mt-2"
                    onClick={() => setShowDue(true)}
                  >
                    <i className="bi bi-plus-lg me-1"></i>Add due date
                  </button>
                ) : (
                  <div className="mt-2">
                    <label className="form-label fw-semibold">Due Date</label>
                    <div className="position-relative">
                      <input type="date" className="form-control form-control-underline pe-5"/>
                      <i className="bi bi-calendar calendar-icon" />
                    </div>
                  </div>
                )}

                <button type="button" className="btn btn-sm btn-outline-secondary mt-2">
                  <i className="bi bi-plus-lg me-1"></i>Add More Fields
                </button>
              </div>

              {/* Right: logo upload */}
              <div className="col-12 col-lg-6">
                <label className="form-label fw-semibold d-block">Business Logo</label>
                <label className="upload-box w-100">
                  <input type="file" accept="image/png,image/jpeg" className="d-none" />
                  <div className="text-center p-4">
                    <i className="bi bi-image fs-2 d-block mb-2"></i>
                    <div className="fw-semibold">Add Business Logo</div>
                    <small className="text-secondary d-block">
                      Resolution up to 1080x1080px. PNG or JPEG file.
                    </small>
                  </div>
                </label>
              </div>
            </div>

            {/* Billed By / Billed To */}
            <div className="row g-4 mt-4">
              <div className="col-12 col-lg-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-header bg-body-tertiary">
                    <strong>Billed By</strong> <span className="text-secondary">Your Details</span>
                  </div>
                  <div className="card-body">
                    <input className="form-control form-control-underline mb-3" placeholder="Business / Your name" />
                    <input className="form-control form-control-underline mb-3" placeholder="Address" />
                    <input className="form-control form-control-underline mb-3" placeholder="Email" />
                    <input className="form-control form-control-underline" placeholder="Phone" />
                  </div>
                </div>
              </div>

              <div className="col-12 col-lg-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-header bg-body-tertiary">
                    <strong>Billed To</strong> <span className="text-secondary">Client's Details</span>
                  </div>
                  <div className="card-body">
                    <input className="form-control form-control-underline mb-3" placeholder="Client name" />
                    <input className="form-control form-control-underline mb-3" placeholder="Address" />
                    <input className="form-control form-control-underline mb-3" placeholder="Email" />
                    <input className="form-control form-control-underline" placeholder="Phone" />
                  </div>
                </div>
              </div>
            </div>

            {/* Step nav (demo) */}
            <div className="d-flex justify-content-end gap-2 mt-4">
              <button className="btn btn-outline-secondary" disabled={step===0} onClick={()=>setStep(s=>Math.max(0,s-1))}>Back</button>
              <button className="btn btn-primary" disabled={step===steps.length-1} onClick={()=>setStep(s=>Math.min(steps.length-1,s+1))}>Next</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Maincontent;
