import React, { useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Typography } from "@mui/material";
import "./AllPersons.css";
import { Link } from "react-router-dom";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import { useEmployees } from "../contexts/EmployeesContext";

const columns = [
    {
        field: "photo",
        headerName: "Profile",
        flex: 0.6,
        sortable: false,
        filterable: false,
        renderCell: (params) =>
            params.row.photo ? (
                <img
                    src={params.row.photo}
                    alt={params.row.name}
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        marginTop: "4px",
                        objectFit: "cover",
                    }}
                />
            ) : (
                <div
                    style={{
                        width: 40,
                        marginTop: "4px",
                        height: 40,
                        borderRadius: "50%",
                        background: "#ccc",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 12,
                        color: "#fff",
                    }}
                >
                    N/A
                </div>
            ),
    },
    { field: "name", headerName: "Name", flex: 1 },
    { field: "email", headerName: "Email", flex: 1.5 },
    { field: "phone", headerName: "Phone", flex: 1 },
    { field: "designation", headerName: "Designation", flex: 1.2 },
    { field: "department", headerName: "Department", flex: 1 },
];

const ALLPersonsTable = () => {
    const { allEmployees, fetchAllEmployees } = useEmployees();

    useEffect(() => {
        fetchAllEmployees();
    }, []);

    return (
        <div className="table-container">
            <div className="table-header">
                <span style={{ opacity: 0 }}></span>
                <Typography variant="h6" className="table-title">
                    Employee Data
                </Typography>
                <Link to={"/add-person"} id="add-link">
                    <PersonAddAlt1Icon /> Add Employee
                </Link>
            </div>

            <div className="custom-table">
                <DataGrid
                    rows={allEmployees}
                    columns={columns}
                    pageSize={5}
                    disableColumnMenu
                    disableColumnFilter
                    disableColumnSorting
                    hideFooter
                    disableColumnResize
                    disableRowSelectionOnClick
                    sx={{
                        border: "none",
                        "& .MuiDataGrid-cell:focus": { outline: "none" },
                        "& .MuiDataGrid-columnHeader:focus": { outline: "none" },
                    }}
                />
            </div>
        </div>
    );
};

export default ALLPersonsTable;
