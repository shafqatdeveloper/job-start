import React, { createContext, useContext, useMemo, useState } from "react";

const EmployeesContext = createContext(null);
export const useEmployees = () => useContext(EmployeesContext);

const emptyRow = (id) => ({
    id,
    name: "",
    email: "",
    phone: "",
    designation: "",
    department: "",
    photo: null,
    errors: {},
});

function validateRow(row) {
    const errors = {};
    if (!row.name.trim()) errors.name = "Name is required";
    if (!row.email.trim()) {
        errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) {
        errors.email = "Invalid email format";
    }
    if (!row.phone.trim()) {
        errors.phone = "Phone is required";
    } else if (row.phone.replace(/\D/g, "").length < 10) {
        errors.phone = "Phone must be at least 10 digits";
    }
    if (!row.designation.trim()) errors.designation = "Designation is required";
    if (!row.department.trim()) errors.department = "Department is required";

    if (row.photo) {
        const okTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!okTypes.includes(row.photo.type)) {
            errors.photo = "Photo must be JPG/PNG/WebP";
        }
        const maxMB = 2;
        if (row.photo.size > maxMB * 1024 * 1024) {
            errors.photo = `Max ${maxMB}MB allowed`;
        }
    }
    return errors;
}

export function EmployeesProvider({ children }) {
    const [rows, setRows] = useState([emptyRow(1)]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [allEmployees, setAllEmployees] = useState([]); // 👈 NEW STATE

    const addRow = () => {
        setRows((prev) => [
            ...prev,
            emptyRow(prev.length ? prev[prev.length - 1].id + 1 : 1),
        ]);
    };

    const removeRow = (id) => {
        setRows((prev) =>
            prev.length === 1 ? prev : prev.filter((r) => r.id !== id)
        );
    };

    const updateField = (id, field, value) => {
        setRows((prev) =>
            prev.map((r) =>
                r.id === id
                    ? { ...r, [field]: value, errors: { ...r.errors, [field]: "" } }
                    : r
            )
        );
    };

    const updateFile = (id, file) => {
        setRows((prev) =>
            prev.map((r) =>
                r.id === id
                    ? { ...r, photo: file, errors: { ...r.errors, photo: "" } }
                    : r
            )
        );
    };

    const validateAll = () => {
        let valid = true;
        const next = rows.map((r) => {
            const errors = validateRow(r);
            if (Object.keys(errors).length) valid = false;
            return { ...r, errors };
        });
        setRows(next);
        return valid;
    };

    const submitAll = async () => {
        setSubmitError("");
        if (!validateAll()) return;

        setIsSubmitting(true);
        try {
            const form = new FormData();
            const payload = rows.map(({ id, photo, errors, ...rest }) => rest);
            form.append("employees", JSON.stringify(payload));

            rows.forEach((r, idx) => {
                if (r.photo) form.append(`photos_${idx}`, r.photo);
            });

            const res = await fetch("http://localhost:5000/api/emp/add", {
                method: "POST",
                body: form,
            });

            if (res.status !== 201) {
                const msg = await res.text();
                throw new Error(msg || "Request failed");
            }

            setRows([emptyRow(1)]);
            alert("Employees saved successfully!");
            await fetchAllEmployees();
        } catch (err) {
            setSubmitError(err.message || "Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    };

    const fetchAllEmployees = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/emp/all");
            if (!res.ok) throw new Error("Failed to fetch employees");
            const data = await res.json();

            const formatted = data.employees.map((emp) => ({
                id: emp._id,
                name: emp.name,
                email: emp.email,
                phone: emp.phone,
                designation: emp.designation,
                department: emp.department,
                photo: emp.photo ? `http://localhost:5000/uploads/${emp.photo}` : null,
            }));

            setAllEmployees(formatted);
        } catch (err) {
            console.error("Error fetching employees:", err);
        }
    };


    const value = useMemo(
        () => ({
            rows,
            isSubmitting,
            submitError,
            allEmployees,
            addRow,
            removeRow,
            updateField,
            updateFile,
            submitAll,
            fetchAllEmployees,
        }),
        [rows, isSubmitting, submitError, allEmployees]
    );

    return (
        <EmployeesContext.Provider value={value}>
            {children}
        </EmployeesContext.Provider>
    );
}
