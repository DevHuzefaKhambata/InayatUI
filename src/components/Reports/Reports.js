
import React, { Component } from "react";
import "./Report.css";
import axios from "../../axios-api";
import { Card } from "primereact/card";
import { Toolbar } from "primereact/toolbar";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Calendar } from "primereact/calendar";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

class Reports extends Component {
  constructor(props) {
    super(props);

    this.state = {
      data: [],
      filterFromDate: null,
      filterToDate: null,
      selectedMazar: null,
      globalFilter: "",
    };
  }

  // DATE HELPER
componentDidMount = () => {
    this.getProjectReports();
};

getProjectReports = async () => {
    try {
        const response = await axios.get(
            "/Reports/getprojectreports",
            {
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            }
        );

        const rows = Array.isArray(response.data)
            ? response.data
            : [];

        const mappedData = rows.map((row) => ({
            reportId: row.reportID ?? row.ReportID,

            mazarId: row.mazarID ?? row.MazarID,
            mazarName: row.mazarName ?? row.MazarName,
            mazarStatus: row.mazarStatus ?? row.MazarStatus,

            projectId: row.projectID ?? row.ProjectID,
            projectName: row.projectName ?? row.ProjectName,
            projectStatus: row.projectStatus ?? row.ProjectStatus,
            totalProjectCost: row.totalProjectCost ?? row.TotalProjectCost,

            // inayatArazId: row.arazID ?? row.arazId ?? row.ArazID,

            inayatArazId: row.arazID ?? row.arazId ?? row.ArazID ?? null,

totalInayatArazEntries:
  row.totalInayatArazEntries ?? row.TotalInayatArazEntries ?? 0,
            amount: row.requestedAmount ?? row.RequestedAmount,
            requestedRemarks: row.requestedRemarks ?? row.RequestedRemarks,

            approvedAmount: row.approvedAmount ?? row.ApprovedAmount,
            approvedRemarks: row.approvedRemarks ?? row.ApprovedRemarks,

            disbursedAmount: row.disbursedAmount ?? row.DisbursedAmount,
            disbursedRemarks: row.disbursedRemarks ?? row.DisbursedRemarks,

            disbursementInitiatedAmount:
                row.disbursementInitiatedAmount ??
                row.DisbursementInitiatedAmount,

            disbursementInitiatedRemarks:
                row.disbursementInitiatedRemarks ??
                row.DisbursementInitiatedRemarks,

            submittedDate: row.createdOn ?? row.CreatedOn
        }));

        this.setState({ data: mappedData });

    } catch (error) {
        console.error("Error fetching reports:", error);
    }
};

  parseDate = (value) => {
    if (!value) return null;

    if (value instanceof Date) return value;

    const date = new Date(value);

    return isNaN(date.getTime()) ? null : date;
  };

  // CURRENCY FORMAT

  formatCurrency = (value) => {
    if (value === null || value === undefined || value === "") {
      return "-";
    }

    return `₹${Number(value).toLocaleString("en-IN")}`;
  };

  // TOTAL AMOUNT

  getAmountTotal = (records, field) => {
    const values = records
      .map((record) => record[field])
      .filter(
        (value) =>
          value !== null &&
          value !== undefined &&
          value !== "" &&
          Number.isFinite(Number(value))
      );

    if (!values.length) return null;

    return values.reduce(
      (total, value) => total + Number(value),
      0
    );
  };

  // FILTER DATA

  getFilteredData = () => {
    const {
      data,
      filterFromDate,
      filterToDate,
      selectedMazar,
      globalFilter,
    } = this.state;

    const search = globalFilter.trim().toLowerCase();

    return data.filter((row) => {
      const rowDate = this.parseDate(row.submittedDate);

      if (filterFromDate) {
        const from = new Date(filterFromDate);
        from.setHours(0, 0, 0, 0);

        if (!rowDate || rowDate < from) return false;
      }

      if (filterToDate) {
        const to = new Date(filterToDate);
        to.setHours(23, 59, 59, 999);

        if (!rowDate || rowDate > to) return false;
      }

      if (
        selectedMazar &&
        String(row.mazarId) !== String(selectedMazar)
      ) {
        return false;
      }

      if (search) {
        const searchable = [
          row.mazarName,
          row.mazarStatus,
          row.projectName,
          row.projectStatus,
          row.status,
          row.notes,
          row.inayatArazId,
          row.requestedRemarks,
          row.approvedRemarks,
          row.disbursedRemarks,
          row.disbursementInitiatedRemarks,
        ]
          .join(" ")
          .toLowerCase();

        if (!searchable.includes(search)) return false;
      }

      return true;
    });
  };

  // PROJECT-WISE ROWS

getProjectRows = () => {
  const records = this.getFilteredData();

  return records.map((record, index) => ({
    reportRowId: record.reportId ?? `${record.mazarId}_${record.projectId}_empty_${index}`,

    mazarId: record.mazarId,
    mazarName: record.mazarName,
    mazarStatus: record.mazarStatus,

    projectId: record.projectId,
    projectName: record.projectName,
    projectStatus: record.projectStatus,
    totalProjectCost: record.totalProjectCost,

    arazIds: record.inayatArazId ?? "-",
    totalEntries: record.totalInayatArazEntries ?? 0,

    requestedAmount: record.amount,
    requestedRemarks: record.requestedRemarks,

    approvedAmount: record.approvedAmount,
    approvedRemarks: record.approvedRemarks,

    disbursedAmount: record.disbursedAmount,
    disbursedRemarks: record.disbursedRemarks,

    disbursementInitiatedAmount: record.disbursementInitiatedAmount,
    disbursementInitiatedRemarks: record.disbursementInitiatedRemarks,
  }));
};
  // SUMMARY

  getSummary = () => {
    const records = this.getFilteredData();

    return {
      mazars: new Set(records.map((r) => r.mazarId)).size,
      projects: new Set(
        records.map((r) => `${r.mazarId}_${r.projectId}`)
      ).size,
      entries: records.length,
    };
  };

  // CLEAR FILTERS

  clearFilters = () => {
    this.setState({
      filterFromDate: null,
      filterToDate: null,
      selectedMazar: null,
      globalFilter: "",
    });
  };

  // EXPORT CSV

  exportReport = () => {
    const rows = this.getProjectRows();

    const headers = [
      "Mazar Name",
      "Mazar Status",
      "Project Name",
      "Project Status",
      "Total Project Cost",
      "Araz ID",
      "Total Inayat Araz Entries",
      "Requested Amount",
      "Requested Remarks",
      "Approved Amount",
      "Approved Remarks",
      "Disbursed Amount",
      "Disbursed Remarks",
      "Disbursement Initiated Amount",
      "Disbursement Initiated Remarks",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvRows = rows.map((row) => [
      row.mazarName,
      row.mazarStatus,
      row.projectName,
      row.projectStatus,
      row.totalProjectCost,
      row.arazIds,
      row.totalEntries,
      row.requestedAmount,
      row.requestedRemarks,
      row.approvedAmount,
      row.approvedRemarks,
      row.disbursedAmount,
      row.disbursedRemarks,
      row.disbursementInitiatedAmount,
      row.disbursementInitiatedRemarks,
    ]);

    const csv = [
      headers.map(escapeCSV).join(","),
      ...csvRows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "AMS_Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // LEFT TOOLBAR

  leftToolbarTemplate = () => {
    const summary = this.getSummary();

    return (
      <div className="report-toolbar-left">
        <h2>REPORTS</h2>

        <div className="report-toolbar-summary">
          <span>
            Mazars: <strong>{summary.mazars}</strong>
          </span>

          <span>
            Projects: <strong>{summary.projects}</strong>
          </span>

          <span>
            Entries: <strong>{summary.entries}</strong>
          </span>
        </div>
      </div>
    );
  };

  // RIGHT TOOLBAR

  rightToolbarTemplate = () => {
    const mazarOptions = [
      ...new Map(
        this.state.data.map((r) => [
          r.mazarId,
          {
            label: r.mazarName,
            value: r.mazarId,
          },
        ])
      ).values(),
    ];

    return (
      <div className="report-toolbar-right">
        <Calendar
          value={this.state.filterFromDate}
          onChange={(e) =>
            this.setState({ filterFromDate: e.value })
          }
          dateFormat="dd/mm/yy"
          placeholder="Start Date"
          showIcon
        />

        <Calendar
          value={this.state.filterToDate}
          onChange={(e) =>
            this.setState({ filterToDate: e.value })
          }
          dateFormat="dd/mm/yy"
          placeholder="End Date"
          showIcon
        />

        <Dropdown
          value={this.state.selectedMazar}
          options={mazarOptions}
          onChange={(e) =>
            this.setState({ selectedMazar: e.value })
          }
          placeholder="All Mazars"
          showClear
          filter
          className="report-mazar-dropdown"
        />

        <span className="p-input-icon-left report-search">
         

          <InputText
            value={this.state.globalFilter}
            onChange={(e) =>
              this.setState({ globalFilter: e.target.value })
            }
            placeholder="Search..."
          />
        </span>

        <Button
          label="Clear"
          icon="pi pi-times"
          outlined
          onClick={this.clearFilters}
        />

        <Button
          label="Export"
          icon="pi pi-file-excel"
          severity="success"
          onClick={this.exportReport}
        />
      </div>
    );
  };

  // MAIN TABLE

  render = () => {
    const projectRows = this.getProjectRows();

    return (
      <div className="reports-page">
        <Card className="reports-card">
          <Toolbar
            left={this.leftToolbarTemplate}
            right={this.rightToolbarTemplate}
            className="reports-toolbar"
          />

          <div className="report-table-actions">
            <span>Showing {projectRows.length} Projects</span>
          </div>

          <DataTable
            value={projectRows}
            dataKey="reportRowId"
            paginator
            rows={10}
            rowsPerPageOptions={[5, 10, 25, 50]}
            stripedRows
            showGridlines
            size="small"
            scrollable
            scrollHeight="650px"
            className="reports-main-table"
            emptyMessage="No report records found."
          >
            <Column
              field="mazarName"
              header="Mazar Name"
              sortable
              frozen
    style={{ minWidth: "220px", width: "220px" }}
            />

            <Column
              field="mazarStatus"
              header="Mazar Status"
              style={{ minWidth: "140px" }}
            />

            <Column
              field="projectName"
              header="Project Name"
              sortable
    style={{ minWidth: "310px", width: "310px" }}
            />

            <Column
              field="projectStatus"
              header="Project Status"
              style={{ minWidth: "150px" }}
            />

            <Column
              field="totalProjectCost"
              header="Total Project Cost"
              body={(row) => this.formatCurrency(row.totalProjectCost)}
              style={{ minWidth: "160px" }}
            />

            <Column
              field="arazIds"
              header="Araz ID"
              style={{ minWidth: "130px" }}
            />

            {/* <Column
              field="totalEntries"
              header="Total Inayat Araz Entries"
    style={{ minWidth: "280px", width: "280px" }}
            /> */}

            <Column
              field="requestedAmount"
              header="Requested Amount"
              body={(row) => this.formatCurrency(row.requestedAmount)}
              style={{ minWidth: "160px" }}
            />

            <Column
              field="requestedRemarks"
              header="Requested Remarks"
              style={{ minWidth: "200px" }}
            />

            <Column
              field="approvedAmount"
              header="Approved Amount"
              body={(row) => this.formatCurrency(row.approvedAmount)}
              style={{ minWidth: "160px" }}
            />

            <Column
              field="approvedRemarks"
              header="Approved Remarks"
              style={{ minWidth: "200px" }}
            />

           

            <Column
              field="disbursementInitiatedAmount"
              header="Disbursement Initiated Amount"
              body={(row) =>
                this.formatCurrency(row.disbursementInitiatedAmount)
              }
    style={{ minWidth: "280px", width: "280px" }}
            />

            <Column
              field="disbursementInitiatedRemarks"
              header="Disbursement Initiated Remarks"
    style={{ minWidth: "280px", width: "280px" }}
            />
             <Column
              field="disbursedAmount"
              header="Disbursed Amount"
              body={(row) => this.formatCurrency(row.disbursedAmount)}
              style={{ minWidth: "160px" }}
            />

            <Column
              field="disbursedRemarks"
              header="Disbursed Remarks"
              style={{ minWidth: "200px" }}
            />
          </DataTable>
        </Card>
      </div>
    );
  };
}

export default Reports;
