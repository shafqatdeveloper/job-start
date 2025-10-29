import React from "react";
import { Tooltip, Typography } from "@mui/material";
import { useEmployees } from "../contexts/EmployeesContext";
import './AddEmployee.css'
import { Link } from "react-router-dom";
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';

export default function AddEmployee() {
    const {
        rows,
        isSubmitting,
        submitError,
        addRow,
        removeRow,
        updateField,
        updateFile,
        submitAll,
    } = useEmployees();

    return (
        <div className="card">
            <div className="card-header">
                <Link to={'/'} id="back-link">
                    <Tooltip title='Go Back'>
                        <ArrowBackIosNewIcon />
                    </Tooltip>
                </Link>
                <Typography variant="h6" className="card-title">Add Employees</Typography>
                <span style={{ opacity: 0 }}>
                </span>
            </div>

            <div className="rows-wrap">
                {rows.map((r, idx) => (
                    <div key={r.id} className="input-row">
                        <div className={`field ${r.errors.name ? "has-error" : ""}`}>
                            <input
                                type="text"
                                placeholder="name"
                                value={r.name}
                                onChange={(e) => updateField(r.id, "name", e.target.value)}
                            />
                            {r.errors.name && <span className="error">{r.errors.name}</span>}
                        </div>
                        <div className={`field ${r.errors.email ? "has-error" : ""}`}>
                            <input
                                type="email"
                                placeholder="e.g., abc@company.com"
                                value={r.email}
                                onChange={(e) => updateField(r.id, "email", e.target.value)}
                            />
                            {r.errors.email && <span className="error">{r.errors.email}</span>}
                        </div>
                        <div className={`field ${r.errors.phone ? "has-error" : ""}`}>
                            <input
                                type="tel"
                                placeholder="+92 3XX XXXXXXX"
                                value={r.phone}
                                onChange={(e) => updateField(r.id, "phone", e.target.value)}
                            />
                            {r.errors.phone && <span className="error">{r.errors.phone}</span>}
                        </div>
                        <div className={`field ${r.errors.designation ? "has-error" : ""}`}>
                            <input
                                type="text"
                                placeholder="e.g., Software Engineer"
                                value={r.designation}
                                onChange={(e) => updateField(r.id, "designation", e.target.value)}
                            />
                            {r.errors.designation && <span className="error">{r.errors.designation}</span>}
                        </div>
                        <div className={`field ${r.errors.department ? "has-error" : ""}`}>
                            <input
                                type="text"
                                placeholder="e.g., IT"
                                value={r.department}
                                onChange={(e) => updateField(r.id, "department", e.target.value)}
                            />
                            {r.errors.department && <span className="error">{r.errors.department}</span>}
                        </div>
                        <div className={`field ${r.errors.photo ? "has-error" : ""}`}>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => updateFile(r.id, e.target.files?.[0] || null)}
                            />
                            {r.errors.photo && <span className="error">{r.errors.photo}</span>}
                        </div>
                        <div className="row-actions">
                            <button type="button" className="btn add" onClick={addRow} title="Add row">＋</button>
                            <button
                                type="button"
                                className="btn remove"
                                onClick={() => removeRow(r.id)}
                                title="Remove row"
                                disabled={rows.length === 1}
                            >
                                −
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card-footer">
                {submitError && <div className="submit-error">{submitError}</div>}
                <button className="btn primary" disabled={isSubmitting} onClick={submitAll}>
                    {isSubmitting ? "Submitting..." : "Submit Employees"}
                </button>
            </div>
        </div>
    );
}
