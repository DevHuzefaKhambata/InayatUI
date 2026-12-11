import React, { Component } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { Tag } from 'primereact/tag';
import './Report.css';
import { getProjects } from '../../axios-api';

const STATUS = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  DISBURSEMENT_INITIATED: 'Disbursement Initiated',
  REJECTED: 'Rejected',
  RESUBMITTED: 'Resubmitted',
  PARTIAL: 'Partially Disbursed',
  DISBURSED: 'Disbursed'
};

class Reports extends Component {
 constructor(props) {
    super(props);

    this.state = {
    projects: [],
    projectsLoading: false,
    projectsError: '',
    isMobileView: false,

    reportsFilters: {
        dateRange: null,
        mazar: null,
        status: null
    }
};

    this.handleReportFilterChange = this.handleReportFilterChange.bind(this);

}

//  async loadProjects() {
//     this.setState({
//       projectsLoading: true,
//       projectsError: ''
//     });

//     try {
//       const projects = await getProjects();

//       this.setState({
//         projects: projects,
//         projectsLoading: false
//       });
//     } catch (error) {
//       this.setState({
//         projects: [],
//         projectsLoading: false,
//         projectsError: 'Unable to load projects from AMS API.'
//       });
//     }
//   }

//  componentDidMount() {
//     this.loadProjects();
//   }


      handleReportFilterChange(fieldName, value) {
    this.setState({
      reportsFilters: {
        ...this.state.reportsFilters,
        [fieldName]: value
      }
    });
  }  


  resetReportFilters() {
    this.setState({
      reportsFilters: {
        dateRange: null,
        mazar: null,
        status: null
      }
    });
  }

   getFilteredReportRows() {
    const { dateRange, mazar, status } = this.state.reportsFilters;

    return this.getAllArazRequests().filter((araz) => {
      const matchesMazar = !mazar || araz.mazar === mazar;
      const matchesStatus = !status || araz.status === status;
      const matchesDate = this.isDateInRange(araz.submittedDate, dateRange);

      return matchesMazar && matchesStatus && matchesDate;
    });
  }

 isDateInRange(dateValue, dateRange) {
    if (!dateRange || !dateRange[0]) {
      return true;
    }

    const startDate = dateRange[0];
    const endDate = dateRange[1] || dateRange[0];
    const valueTime = new Date(dateValue).setHours(0, 0, 0, 0);
    const startTime = new Date(startDate).setHours(0, 0, 0, 0);
    const endTime = new Date(endDate).setHours(23, 59, 59, 999);

    return valueTime >= startTime && valueTime <= endTime;
  }
getMazarOptions() {
    return this.state.projects
      .map((project) => ({
        label: project.mazar,
        value: project.mazar
      }))
      .filter((option) => option.value)
      .filter((option, index, options) => (
        options.findIndex((currentOption) => currentOption.value === option.value) === index
      ));
  }

    // ========================
    // HELPER METHODS
    // ========================

  formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 0
    }).format(value || 0);
  }

 formatDate(value) {
    if (!value) {
      return '-';
    }

    const parsedDate = new Date(value);

    if (Number.isNaN(parsedDate.getTime())) {
      return '-';
    }

    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(parsedDate);
  }

 getStatusSeverity(status) {
    if (status === STATUS.PENDING) {
      return 'warning';
    }

    if (status === STATUS.APPROVED) {
      return 'info';
    }

    if (status === STATUS.DISBURSEMENT_INITIATED) {
      return 'info';
    }

    if (status === STATUS.PARTIAL) {
      return 'info';
    }

    if (status === STATUS.RESUBMITTED) {
      return 'warning';
    }

    if (status === STATUS.REJECTED) {
      return 'danger';
    }

    if (status === STATUS.DISBURSED) {
      return 'info';
    }

    return 'secondary';
  }

getStatusClassName(status) {
    if (status === STATUS.PENDING) {
      return 'status-pending';
    }

    if (status === STATUS.APPROVED) {
      return 'status-approved';
    }

    if (status === STATUS.DISBURSEMENT_INITIATED) {
      return 'status-disbursement-initiated';
    }

    if (status === STATUS.PARTIAL) {
      return 'status-partial';
    }

    if (status === STATUS.RESUBMITTED) {
      return 'status-resubmitted';
    }

    if (status === STATUS.REJECTED) {
      return 'status-rejected';
    }

    if (status === STATUS.DISBURSED) {
      return 'status-disbursed';
    }

    return '';
  }
  getAllArazRequests() {
    const allRows = [];

    this.state.projects.forEach((project) => {
      (project.arazList || []).forEach((araz) => {
        allRows.push({
          id: araz.id,
          projectId: project.id,
          projectName: project.name,
          projectStatus: project.status,
          mazar: project.mazar,
          arazId: araz.id,
          amount: araz.amount,
          approvedAmount: araz.approvedAmount,
          status: araz.status,
          submittedDate: araz.submittedDate,
          submittedDateLabel: this.formatDate(araz.submittedDate),
          notes: araz.notes,
          remarks: araz.remarks,
          disbursements: araz.disbursements || []
        });
      });
    });

    return allRows;
  }
renderStatusBody(rowData) {
    return (
      <Tag
        value={rowData.status}
        severity={this.getStatusSeverity(rowData.status)}
        className={'status-tag ' + this.getStatusClassName(rowData.status)}
      />
    );
  }
   renderMobileField(label, value) {
    return (
      <div className="mobile-card-field">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    );
  }

renderMobileReportCards(reportRows) {
    return (
      <div className="mobile-card-list">
        {reportRows.map((araz) => (
          <div className="mobile-data-card" key={araz.arazId || araz.id}>
            {this.renderMobileField('Project', araz.projectName)}
            {this.renderMobileField('Mazar', araz.mazar)}
            {this.renderMobileField('Araz Amount', this.formatCurrency(araz.amount))}
            <div className="mobile-card-field">
              <span>Status</span>
              <div>{this.renderStatusBody(araz)}</div>
            </div>
            {this.renderMobileField('Date', this.formatDate(araz.submittedDate))}
          </div>
        ))}
      </div>
    );
  }

    // ========================
    // RENDER
    // ========================



  render() {
const { statusOptions } = this.props;
    return (
      <div className="section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Reports</h2>
          </div>
        </div>

        <div className="report-filters">
          <div className="form-field">
            <label>Date Range</label>
            <Calendar
value={this.state.reportsFilters.dateRange}
              onChange={(event) => this.handleReportFilterChange('dateRange', event.value)}
              selectionMode="range"
              readOnlyInput
              className="w-full"
            />
          </div>

          <div className="form-field">
            <label>Mazar</label>
            <Dropdown
              value={this.state.reportsFilters.mazar}
              options={this.getMazarOptions()}
              onChange={(event) => this.handleReportFilterChange('mazar', event.value)}
              placeholder="Select mazar"
              showClear
              className="w-full"
            />
          </div>

          <div className="form-field">
            <label>Status</label>
            <Dropdown
              value={this.state.reportsFilters.status}
              options={statusOptions}
              onChange={(event) => this.handleReportFilterChange('status', event.value)}
              placeholder="Select status"
              showClear
              className="w-full"
            />
          </div>

          <div className="filter-actions">
            <Button
              label="Clear Filters"
              icon="pi pi-filter-slash"
              severity="secondary"
              outlined
              onClick={this.resetReportFilters}
            />
          </div>
        </div>

        {!!this.state.projectsError && (
          <div className="empty-message">{this.state.projectsError}</div>
        )}

        <div className="report-table">
          {this.state.isMobileView ? 
          this.renderMobileReportCards(this.getFilteredReportRows()) : (
            <DataTable
              value={this.getFilteredReportRows()}
              loading={this.state.projectsLoading}
              paginator
              rows={5}
              rowsPerPageOptions={[5, 10]}
              filterDisplay="menu"
              scrollable
              scrollHeight="flex"
              responsiveLayout="scroll"
              emptyMessage="No report rows match the selected filters."
            >
              <Column field="projectName" header="Project" sortable filter />
              <Column field="mazar" header="Mazar" sortable filter />
              <Column
                field="amount"
                header="Araz Amount"
                sortable
                filter
                body={(araz) => this.formatCurrency(araz.amount)}
              />
              <Column
                field="status"
                header="Status"
                sortable
                filter
                body={this.renderStatusBody.bind(this)}
              />
              <Column
                field="submittedDate"
                filterField="submittedDateLabel"
                header="Date"
                sortable
                filter
                body={(araz) => this.formatDate(araz.submittedDate)}
              />
            </DataTable>
          )}
        </div>
      </div>
    );
  }
}

export default Reports;
