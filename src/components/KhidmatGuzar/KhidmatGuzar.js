import React, { Component } from "react";
import axios from "../../axios-api";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Tag } from "primereact/tag";
import "./KhidmatGuzar.css";
import "../Admin/Admin.css";
import { toast } from "react-toastify";

const USER_VIEWS = {
  LIST: "list",
  DETAIL: "detail",
};

const STATUS = {
  PENDING: "Pending",
  APPROVED: "Approved",
  DISBURSEMENT_INITIATED: "Disbursement Initiated",
  REJECTED: "Rejected",
  RESUBMITTED: "Resubmitted",
  PARTIAL: "Partially Disbursed",
  DISBURSED: "Disbursed",
};

class User extends Component {
  constructor(props) {
    super(props);

    this.state = {
      projects: [],
      projectsLoading: false,
      projectsError: "",
      projectSearch: "",

      selectedProject: null,

      arazList: [],
      arazError: "",
      arazLoading: false,

      userView: USER_VIEWS.LIST,
      dialogMode: "",
      selectedAraz: null,

      userViewDialogVisible: false,
      userViewRecord: null,

      formData: {
        id: null,
        amount: null,
        notes: "",
      },
      isSubmittingAraz: false,
      arazFormMessage: "",
      arazFormMessageType: "",

      isMobile: window.innerWidth <= 768,
    };
  }

  componentDidMount = () => {
    this.loadProjects();
    window.addEventListener("resize", this.handleResize);
  };

  componentWillUnmount = () => {
    window.removeEventListener("resize", this.handleResize);
  };

  handleResize = () => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile !== this.state.isMobile) {
      this.setState({ isMobile });
    }
  };

  getValue = (source, keys, fallback) => {
    for (let index = 0; index < keys.length; index += 1) {
      const key = keys[index];

      if (source && source[key] != null) {
        return source[key];
      }
    }

    return fallback;
  };

  mapProject = (project) => {
    return {
      id: project.projectid,
      value: project.projectid,
      name: project.projectname,
      totalCost: Number(project.totalprojectcost) || 0,
      inayatApproved: Number(project.inayatapproved) || 0,
      inayatDisbursed: Number(project.inayatdisbursed) || 0,
      arazPendingWithManager: Number(project.arazpendingwithmanager) || 0,
      arazPendingWithIdara: Number(project.arazpendingwithidara) || 0,
      status: project.projectstatus,
      mazar: project.mazarname,
      mauze: project.mauze,
      managerName: project.managername,
      budgetId: project.budgetid,
      arazList: [],
    };
  };

  mapInayatArazRow = (row) => {
    return {
      id: row.inayatarazid,
      arazId: row.inayatarazid,
      projectId: row.projectid,
      amount: Number(row.amount) || 0,
      approvedAmount: Number(row.approvedamount) || 0,
      notes: row.notes,
      status: row.status,
      submittedDate: row.submitteddate,
      remarks: row.remarks,
      disbursements: [],
      submittedDateLabel: "",
    };
  };

  getProjects = async () => {
    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.token}`,
      },
    };

    const response = await axios.get("/KGProject/getprojects", config);
    const data = response.data;
    const rows = Array.isArray(data)
      ? data
      : Array.isArray(data?.data)
        ? data.data
        : [];

    return rows.map(this.mapProject);
  };

  getSignature = async (its, signaturetype) => {
    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.token}`,
      },
    };

    const response = await axios.get(
      "/KGProject/getsignature?its=" +
        its +
        "&signaturetype=" +
        encodeURIComponent(signaturetype),
      config,
    );

    return response.data;
  };

  getInayatArazById = async (projectId) => {
    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.token}`,
      },
    };
    const response = await axios.get(
      "/KGProject/getinayatarazbyid?id=" + projectId,
      config,
    );

    const data = response.data;
    const rows = Array.isArray(data)
      ? data
      : Array.isArray(data?.data)
        ? data.data
        : [];

    return rows.map(this.mapInayatArazRow);
  };

  addInayatAraz = async (payload) => {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const response = await axios.post(
      "/KGProject/addinayataraz",
      payload,
      config,
    );
    return response.data;
  };

  editInayatAraz = async (payload) => {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const response = await axios.post(
      "/KGProject/editinayataraz",
      payload,
      config,
    );
    return response.data;
  };

  loadProjects = async () => {
    this.setState({
      projectsLoading: true,
      projectsError: "",
    });

    try {
      const projects = await this.getProjects();

      this.setState({
        projects: projects,
        projectsLoading: false,
      });
    } catch (error) {
      this.setState({
        projects: [],
        projectsLoading: false,
        projectsError: "Unable to load projects from AMS API.",
      });
    }
  };

  loadInayatArazByProjectId = async (projectId) => {
    this.setState({
      arazLoading: true,
      arazError: "",
    });

    try {
      const rows = await this.getInayatArazById(projectId);

      this.setState({
        arazList: rows.map((row) => ({
          ...row,
          submittedDateLabel: this.formatDate(row.submittedDate),
        })),
        arazLoading: false,
      });
    } catch (error) {
      this.setState({
        arazList: [],
        arazLoading: false,
        arazError: "Unable to load Inayat Araz records from AMS API.",
      });
    }
  };

  // Open project and load its Araz list
  openArazDialog = (project) => {
    this.setState({
      userView: USER_VIEWS.DETAIL,
      selectedProject: project,
      arazList: [],
      arazError: "",
    });

    if (project && project.id != null) {
      this.loadInayatArazByProjectId(project.id);
    }
  };

  hideArazDialog = () => {
    this.setState({
      userView: USER_VIEWS.LIST,
      selectedProject: null,
      arazList: [],
      arazError: "",
    });
  };
  // ====================================
  // Search & Filtering
  // ====================================

  handleProjectSearchChange = (event) => {
    this.setState({
      projectSearch: event.target.value,
    });
  };

  getFilteredProjects = () => {
    const searchText = this.state.projectSearch.trim().toLowerCase();

    if (!searchText) {
      return this.state.projects;
    }

    return this.state.projects.filter(
      (project) =>
        (project.name || "").toLowerCase().indexOf(searchText) !== -1 ||
        (project.mazar || "").toLowerCase().indexOf(searchText) !== -1 ||
        (project.status || "").toLowerCase().indexOf(searchText) !== -1 ||
        String(project.totalCost).indexOf(searchText) !== -1 ||
        String(project.inayatApproved).indexOf(searchText) !== -1 ||
        String(this.getProjectDisbursedAmount(project)).indexOf(searchText) !==
          -1 ||
        String(this.getArazPendingWithManager(project)).indexOf(searchText) !==
          -1 ||
        String(this.getArazPendingWithIdara(project)).indexOf(searchText) !==
          -1,
    );
  };

  openAddArazDialog = () => {
    this.setState({
      dialogMode: "add",
      selectedAraz: null,
      arazFormMessage: "",
      arazFormMessageType: "",
      formData: {
        id: null,
        amount: null,
        notes: "",
      },
    });
  };

  openEditArazDialog = (araz) => {
    this.setState({
      dialogMode: "edit",
      selectedAraz: araz,
      arazFormMessage: "",
      arazFormMessageType: "",
      formData: {
        id: araz.id,
        amount: araz.amount,
        notes: araz.notes,
      },
    });
  };

  openViewArazDialog = (araz) => {
    this.setState({
      dialogMode: "view",
      selectedAraz: araz,
      arazFormMessage: "",
      arazFormMessageType: "",
      formData: {
        id: araz.id,
        amount: araz.amount,
        notes: araz.notes,
      },
    });
  };

  hideFormDialog = () => {
    this.setState({
      dialogMode: "",
      selectedAraz: null,
      isSubmittingAraz: false,
      arazFormMessage: "",
      arazFormMessageType: "",
      formData: {
        id: null,
        amount: null,
        notes: "",
      },
    });
  };

  openUserViewDialog = async (araz) => {
    try {
      const managerSignature = await this.getSignature(30376625, "Manager");

      const mazaarMasoolSignature = await this.getSignature(
        30376625,
        "MazaarMasool",
      );

      const sigatulMazaraatMasoolSignature = await this.getSignature(
        30376625,
        "SigatulMazaraatMasool",
      );

      this.setState({
        userViewDialogVisible: true,
        userViewRecord: {
          ...araz,
          managerSignature,
          mazaarMasoolSignature,
          sigatulMazaraatMasoolSignature,
        },
      });
    } catch (error) {
      console.error("Unable to load signatures.", error);
    }
  };

  hideUserViewDialog = () => {
    this.setState({
      userViewDialogVisible: false,
      userViewRecord: null,
    });
  };

  normalizeAttachmentItems = (items, fallbackPrefix) => {
    if (!Array.isArray(items)) {
      return [];
    }

    return items.map((attachment, index) => {
      if (typeof attachment === "string") {
        return {
          id: fallbackPrefix + "-" + index,
          name: fallbackPrefix + " " + (index + 1),
          url: attachment,
          type: "",
        };
      }

      return {
        ...attachment,
        id: attachment?.id || fallbackPrefix + "-" + index,
        name:
          attachment?.name ||
          attachment?.fileName ||
          fallbackPrefix + " " + (index + 1),
        url:
          attachment?.url ||
          attachment?.path ||
          attachment?.preview ||
          attachment?.fileUrl ||
          "",
        type: attachment?.type || attachment?.mimeType || "",
      };
    });
  };

  handleFormAmountChange = (event) => {
    this.setState({
      formData: {
        ...this.state.formData,
        amount: event.value,
      },
    });
  };

  handleFormNotesChange = (event) => {
    this.setState({
      formData: {
        ...this.state.formData,
        notes: event.target.value,
      },
    });
  };

  submitArazForm = async () => {
    const { selectedProject } = this.state;
    const { formData, dialogMode } = this.state;

    if (!selectedProject || !formData.amount) {
      this.setState({
        arazFormMessage: "Please enter a valid amount before submitting.",
        arazFormMessageType: "error",
      });
      return;
    }

    this.setState({
      isSubmittingAraz: true,
      arazFormMessage: "",
      arazFormMessageType: "",
    });

    try {
      if (dialogMode === "add") {
        await this.addInayatAraz({
          projectid: selectedProject.id,
          amount: formData.amount,
          notes: formData.notes,
        });
      } else {
        await this.editInayatAraz({
          inayatarazid: formData.id,
          amount: formData.amount,
          notes: formData.notes,
        });
      }

      const refreshedProjects = await this.getProjects();

      const refreshedSelectedProject =
        refreshedProjects.find(
          (project) => project.id === selectedProject.id,
        ) || null;

      const refreshedRows = await this.getInayatArazById(selectedProject.id);

      this.setState({
        projects: refreshedProjects,
        selectedProject: refreshedSelectedProject,
      });

      this.setState({
        arazList: refreshedRows.map((row) => ({
          ...row,
          submittedDateLabel: this.formatDate(row.submittedDate),
        })),
        dialogMode: "",
        selectedAraz: null,
        isSubmittingAraz: false,
        arazFormMessage: "",
        arazFormMessageType: "",
        formData: {
          id: null,
          amount: null,
          notes: "",
        },
      });

      toast.success(
        dialogMode === "add"
          ? "Araz added successfully!"
          : "Araz updated successfully!",
      );
    } catch (error) {
      toast.error(
        dialogMode === "edit"
          ? "Unable to save changes."
          : "Unable to add Araz.",
      );
    }
  };

  // Helper Methods

  getProjectDisbursedAmount = (project) => {
    if (!project) {
      return 0;
    }

    if (project.inayatDisbursed != null) {
      return project.inayatDisbursed;
    }

    if (!project.arazList) {
      return 0;
    }

    return project.arazList.reduce(
      (projectTotal, araz) =>
        projectTotal +
        (araz.disbursements || []).reduce(
          (disbursementTotal, disbursement) =>
            disbursementTotal + (disbursement.amount || 0),
          0,
        ),
      0,
    );
  };

  getArazPendingWithManager = (project) => {
    return project && project.arazPendingWithManager != null
      ? project.arazPendingWithManager
      : 0;
  };

  getArazPendingWithIdara = (project) => {
    return project && project.arazPendingWithIdara != null
      ? project.arazPendingWithIdara
      : 0;
  };

  getProjectTableRows = (projects) => {
    return projects.map((project) => ({
      ...project,
      inayatDisbursed: this.getProjectDisbursedAmount(project),
      arazPendingWithManager: this.getArazPendingWithManager(project),
      arazPendingWithIdara: this.getArazPendingWithIdara(project),
    }));
  };

  formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 0,
    }).format(value || 0);
  };

  formatDate = (value) => {
    if (!value) {
      return "-";
    }

    const parsedDate = new Date(value);

    if (Number.isNaN(parsedDate.getTime())) {
      return "-";
    }

    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(parsedDate);
  };

  getProjectStatusSeverity = (status) => {
    return status === "Completed" ? "success" : "warning";
  };

  getStatusSeverity = (status) => {
    if (status === STATUS.PENDING) {
      return "warning";
    }

    if (status === STATUS.APPROVED) {
      return "info";
    }

    if (status === STATUS.DISBURSEMENT_INITIATED) {
      return "info";
    }

    if (status === STATUS.PARTIAL) {
      return "info";
    }

    if (status === STATUS.RESUBMITTED) {
      return "warning";
    }

    if (status === STATUS.REJECTED) {
      return "danger";
    }

    if (status === STATUS.DISBURSED) {
      return "info";
    }

    return "secondary";
  };

  getStatusClassName = (status) => {
    if (status === STATUS.PENDING) {
      return "status-pending";
    }

    if (status === STATUS.APPROVED) {
      return "status-approved";
    }

    if (status === STATUS.DISBURSEMENT_INITIATED) {
      return "status-disbursement-initiated";
    }

    if (status === STATUS.PARTIAL) {
      return "status-partial";
    }

    if (status === STATUS.RESUBMITTED) {
      return "status-resubmitted";
    }

    if (status === STATUS.REJECTED) {
      return "status-rejected";
    }

    if (status === STATUS.DISBURSED) {
      return "status-disbursed";
    }

    return "";
  };

  getUserArazRows = (arazList) => {
    return arazList.map((araz) => ({
      ...araz,
      submittedDateLabel: this.formatDate(araz.submittedDate),
    }));
  };

  renderMobileField = (label, value) => {
    return (
      <div className="mobile-card-field">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    );
  };

  renderStatusBody = (rowData) => {
    return (
      <Tag
        value={rowData.status}
        severity={this.getStatusSeverity(rowData.status)}
        className={"status-tag " + this.getStatusClassName(rowData.status)}
      />
    );
  };

  renderProjectStatusBody = (rowData) => {
    return (
      <Tag
        value={rowData.status}
        severity={this.getProjectStatusSeverity(rowData.status)}
        className="status-tag"
      />
    );
  };

  renderMobileProjectCards = (projects, showManageProject) => {
    return (
      <div className="mobile-card-list">
        {projects.map((project) => (
          <div className="mobile-data-card" key={project.id}>
            {this.renderMobileField("Project Name", project.name)}
            {this.renderMobileField(
              "Total Project Cost",
              this.formatCurrency(project.totalCost),
            )}
            {this.renderMobileField(
              "Inayat Approved",
              this.formatCurrency(project.inayatApproved),
            )}
            {this.renderMobileField(
              "Araz Pending with Manager",
              this.getArazPendingWithManager(project),
            )}
            {this.renderMobileField(
              "Araz Pending with Idara",
              this.getArazPendingWithIdara(project),
            )}
            {this.renderMobileField(
              "Inayat Disbursed",
              this.formatCurrency(this.getProjectDisbursedAmount(project)),
            )}
            <div className="mobile-card-field">
              <span>Project Status</span>
              <div>{this.renderProjectStatusBody(project)}</div>
            </div>
            <div className="mobile-card-actions">
              <Button
                label="View Araz"
                icon="pi pi-eye"
                size="small"
                onClick={() => this.openArazDialog(project)}
              />

              {showManageProject && (
                <Button
                  label="Manage Project"
                  icon="pi pi-cog"
                  size="small"
                  onClick={() => this.openAdminProjectDetail(project)}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  renderProjectActionBody = (rowData) => {
    return (
      <Button
        label="View Araz"
        icon="pi pi-eye"
        size="small"
        className="khidmatguzar-view-araz-btn"
        onClick={() => this.openArazDialog(rowData)}
      />
    );
  };

  renderUserArazActionBody = (rowData) => {
    return (
      <div className="khidmatguzar-action-buttons">
        {/* <Button
          label="View"
          icon="pi pi-search"
          size="small"
          outlined

          onClick={() => this.openViewArazDialog(rowData)}
        />
       
        <Button
          label="View Details"
          icon="pi pi-eye"
          size="small"
          className="khidmatguzar-araz-view-details-btn"
          onClick={() => this.openUserViewDialog(rowData)}
        />

        {(rowData.status === STATUS.PENDING ||
          rowData.status === STATUS.RESUBMITTED) && (
        
          <Button
            label="Edit"
            icon="pi pi-pencil"
            size="small"
            className="khidmatguzar-araz-edit-btn"
            onClick={() => this.openEditArazDialog(rowData)}
          /> */}
        <Button
          type="button"
          label="View"
          icon="pi pi-search"
          size="small"
          className="khidmatguzar-araz-view-btn"
          onClick={() => this.openViewArazDialog(rowData)}
        />
        <Button
          type="button"
          label="View Details"
          icon="pi pi-eye"
          size="small"
          className="khidmatguzar-araz-view-details-btn"
          onClick={() => this.openUserViewDialog(rowData)}
        />
        {(rowData.status === STATUS.PENDING ||
          rowData.status === STATUS.RESUBMITTED) && (
          <Button
            type="button"
            label="Edit"
            icon="pi pi-pencil"
            size="small"
            className="khidmatguzar-araz-edit-btn"
            onClick={() => this.openEditArazDialog(rowData)}
          />
        )}
      </div>
    );
  };

  renderMobileUserArazCards = (arazList) => {
    return (
      <div className="mobile-card-list">
        {arazList.map((araz) => (
          <div className="mobile-data-card" key={araz.id}>
            {this.renderMobileField("Amount", this.formatCurrency(araz.amount))}
            <div className="mobile-card-field">
              <span>Status</span>
              <div>{this.renderStatusBody(araz)}</div>
            </div>
            {this.renderMobileField(
              "Submitted Date",
              this.formatDate(araz.submittedDate),
            )}
            <div className="mobile-card-actions">
              <Button
                label="View"
                icon="pi pi-search"
                size="small"
                outlined
                onClick={() => this.openViewArazDialog(araz)}
              />

              <Button
                label="View Details"
                icon="pi pi-eye"
                size="small"
                onClick={() => this.openUserViewDialog(araz)}
              />

              {(araz.status === STATUS.PENDING ||
                araz.status === STATUS.RESUBMITTED) && (
                <Button
                  label="Edit"
                  icon="pi pi-pencil"
                  size="small"
                  severity="warning"
                  onClick={() => this.openEditArazDialog(araz)}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  renderFormDialogFooter = () => {
    const { dialogMode, isSubmittingAraz } = this.state;

    return (
      <div className="dialog-footer">
        <Button
          label="Cancel"
          severity="secondary"
          outlined
          onClick={this.hideFormDialog}
          disabled={isSubmittingAraz}
        />
        {dialogMode !== "view" && (
          <Button
            label={dialogMode === "edit" ? "Resubmit / Save Changes" : "Submit"}
            icon="pi pi-check"
            onClick={this.submitArazForm}
            loading={isSubmittingAraz}
            disabled={isSubmittingAraz}
          />
        )}
      </div>
    );
  };

  renderFormDialog = () => {
    const {
      dialogMode,
      formData,
      selectedAraz,
      arazFormMessage,
      arazFormMessageType,
    } = this.state;
    const isViewMode = dialogMode === "view";
    const dialogTitle =
      dialogMode === "edit"
        ? "Edit Inayat Araz"
        : dialogMode === "view"
          ? "View Inayat Araz"
          : "Add disburnsment request";

    return (
      <Dialog
        header={dialogTitle}
        visible={!!dialogMode}
        onHide={this.hideFormDialog}
        footer={this.renderFormDialogFooter()}
        className="form-dialog"
        style={{ width: "90vw", maxWidth: "560px" }}
      >
        <div className="form-grid">
          <div className="form-field">
            <label>Amount</label>
            <InputNumber
              value={formData.amount}
              onValueChange={this.handleFormAmountChange}
              mode="decimal"
              locale="en-US"
              className="w-full"
              disabled={isViewMode}
            />
          </div>

          <div className="form-field">
            <label>Notes</label>
            <textarea
              value={formData.notes}
              onChange={this.handleFormNotesChange}
              className="notes-textarea"
              placeholder="Enter notes"
              disabled={isViewMode}
            />
          </div>

          {selectedAraz && (
            <div className="muted-text">
              Current status: <strong>{selectedAraz.status}</strong>
            </div>
          )}

          {!!arazFormMessage && (
            <div className={"form-feedback-message " + arazFormMessageType}>
              {arazFormMessage}
            </div>
          )}
        </div>
      </Dialog>
    );
  };
  getProjectByAraz = (araz) => {
    if (!araz) {
      return null;
    }

    return (
      this.state.projects.find((project) => project.id === araz.projectId) ||
      null
    );
  };

  isImageAttachment = (attachment) => {
    const attachmentValue = (
      attachment?.type ||
      attachment?.url ||
      attachment?.name ||
      ""
    ).toLowerCase();

    return (
      attachmentValue.indexOf("image") > -1 ||
      /\.(png|jpe?g|gif|bmp|webp|svg)$/.test(attachmentValue)
    );
  };

  getUserViewFormData = () => {
    const { userViewRecord } = this.state;

    const {
      signatureImage,
      mazaarMasoolSignatureImage,
      sigatulMazaraatSignatureImage,
    } = this.state;

    const project = this.getProjectByAraz(userViewRecord);
    const disbursements = userViewRecord?.disbursements || [];
    const totalDisbursed = disbursements.reduce(
      (sum, disbursement) => sum + (disbursement?.amount || 0),
      0,
    );

    const totalProjectCost =
      project?.projectCost != null
        ? project.projectCost
        : project?.totalCost != null
          ? project.totalCost
          : userViewRecord?.projectCost != null
            ? userViewRecord.projectCost
            : 0;

    const inayatReceivedTillDate =
      project?.inayatReceivedTillDate != null
        ? project.inayatReceivedTillDate
        : project?.inayatApproved != null
          ? project.inayatApproved
          : userViewRecord?.inayatReceivedTillDate != null
            ? userViewRecord.inayatReceivedTillDate
            : userViewRecord?.approvedAmount != null
              ? userViewRecord.approvedAmount
              : 0;

    const inayatRequired =
      userViewRecord?.inayatRequired != null
        ? userViewRecord.inayatRequired
        : userViewRecord?.amount != null
          ? userViewRecord.amount
          : 0;

    const derivedBalance = Math.max(
      totalProjectCost - inayatReceivedTillDate,
      0,
    );

    const balance =
      project?.balance != null
        ? project.balance
        : userViewRecord?.balance != null
          ? userViewRecord.balance
          : derivedBalance;

    return {
      project,
      araz: userViewRecord,

      mauze:
        project?.mauze ||
        userViewRecord?.mauze ||
        project?.mazar ||
        userViewRecord?.mazar ||
        "-",

      managerName: project?.managerName || userViewRecord?.managerName || "-",

      projectName:
        project?.projectName ||
        project?.name ||
        userViewRecord?.projectName ||
        "-",

      budgetId:
        project?.budgetId ||
        project?.projectId ||
        project?.id ||
        userViewRecord?.budgetId ||
        userViewRecord?.projectId ||
        "-",

      totalProjectCost,
      inayatReceivedTillDate,
      inayatRequired,
      balance,

      actualPaymentsDoneTillDate:
        project?.actualPaymentsDoneTillDate != null
          ? project.actualPaymentsDoneTillDate
          : userViewRecord?.actualPaymentsDoneTillDate != null
            ? userViewRecord.actualPaymentsDoneTillDate
            : totalDisbursed,

      completionStatusPercentage:
        project?.completionStatusPercentage != null
          ? project.completionStatusPercentage
          : project?.completionPercentage != null
            ? project.completionPercentage
            : userViewRecord?.completionStatusPercentage != null
              ? userViewRecord.completionStatusPercentage
              : userViewRecord?.completionPercentage != null
                ? userViewRecord.completionPercentage
                : "-",

      estimatedCompletionDate:
        project?.estimatedCompletionDate ||
        userViewRecord?.estimatedCompletionDate ||
        "-",

      managerRemarks:
        userViewRecord?.managerRemarks ||
        userViewRecord?.notes ||
        project?.managerRemarks ||
        "-",

      departmentRemarks:
        userViewRecord?.departmentRemarks ||
        userViewRecord?.remarks ||
        project?.departmentRemarks ||
        "-",

      managerSignature:
        userViewRecord?.managerSignature ||
        project?.managerSignature ||
        signatureImage ||
        "",

      mazaarMasoolSignature:
        userViewRecord?.mazaarMasoolSignature ||
        project?.mazaarMasoolSignature ||
        mazaarMasoolSignatureImage ||
        "",

      sigatulMazaraatMasoolSignature:
        userViewRecord?.sigatulMazaraatMasoolSignature ||
        project?.sigatulMazaraatMasoolSignature ||
        sigatulMazaraatSignatureImage ||
        "",

      projectPhotos: this.normalizeAttachmentItems(
        userViewRecord?.projectPhotos || project?.projectPhotos || [],
        "Project Photo",
      ),

      cashFlowDocuments: this.normalizeAttachmentItems(
        userViewRecord?.cashFlowDocuments || project?.cashFlowDocuments || [],
        "Cash Flow Document",
      ),
    };
  };

  renderUserAttachmentSection = (sectionTitle, attachments, emptyMessage) => {
    return (
      <div className="admin-view-subsection">
        <div className="admin-view-subsection-title">{sectionTitle}</div>
        {!attachments.length && (
          <div className="empty-message compact-empty-message">
            {emptyMessage}
          </div>
        )}
        {!!attachments.length && (
          <div className="attachment-grid">
            {attachments.map((attachment) => (
              <div className="attachment-card" key={attachment.id}>
                <div className="attachment-preview">
                  {this.isImageAttachment(attachment) && attachment.url ? (
                    <img src={attachment.url} alt={attachment.name} />
                  ) : (
                    <div className="attachment-doc-placeholder">
                      <i className="pi pi-file" />
                    </div>
                  )}
                </div>
                <div className="attachment-name" title={attachment.name}>
                  {attachment.name}
                </div>
                <div className="attachment-card-footer">
                  {attachment.url ? (
                    <a
                      className="p-button p-component p-button-outlined p-button-sm attachment-action-link"
                      href={attachment.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="p-button-icon p-c pi pi-eye" />
                      <span className="p-button-label p-c">
                        {this.isImageAttachment(attachment)
                          ? "View"
                          : "Download"}
                      </span>
                    </a>
                  ) : (
                    <Button
                      label="Unavailable"
                      icon="pi pi-ban"
                      size="small"
                      outlined
                      disabled
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  renderUserViewDialogFooter = () => {
    return (
      <div className="dialog-footer">
        <Button
          label="Close"
          icon="pi pi-times"
          onClick={this.hideUserViewDialog}
        />
      </div>
    );
  };

  renderUserViewDialog = () => {
    if (!this.state.userViewDialogVisible) {
      return null;
    }

    const userViewFormData = this.getUserViewFormData();

    return (
      <Dialog
        header="View Details"
        visible={this.state.userViewDialogVisible}
        onHide={this.hideUserViewDialog}
        footer={this.renderUserViewDialogFooter()}
        className="form-dialog admin-view-dialog"
        style={{ width: "90vw", maxWidth: "640px" }}
      >
        <div className="admin-view-form">
          <div className="admin-view-form-header">
            <h2>Infrastructure Development Fund Disbursement Form</h2>
            <p>Digital project details view for reference.</p>
          </div>

          <div className="admin-view-section">
            <div className="admin-view-section-title">Basic Details</div>
            <div className="admin-view-field-grid">
              <div className="admin-view-field">
                <span>Mauze</span>
                <strong>{userViewFormData?.mauze}</strong>
              </div>
              <div className="admin-view-field">
                <span>Mazaar Manager Name</span>
                <strong>{userViewFormData?.managerName}</strong>
              </div>
              <div className="admin-view-field">
                <span>Project Name</span>
                <strong>{userViewFormData?.projectName}</strong>
              </div>
              <div className="admin-view-field">
                <span>Budget ID / Project ID</span>
                <strong>{userViewFormData?.budgetId}</strong>
              </div>
            </div>
          </div>

          <div className="admin-view-section">
            <div className="admin-view-section-title">Funding Details</div>
            <div className="admin-view-table-wrapper">
              <table className="admin-view-funding-table">
                <thead>
                  <tr>
                    <th>Total Project Cost</th>
                    <th>Inayat Received Till Date</th>
                    <th>Inayat Required</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      {this.formatCurrency(userViewFormData?.totalProjectCost)}
                    </td>
                    <td>
                      {this.formatCurrency(
                        userViewFormData?.inayatReceivedTillDate,
                      )}
                    </td>
                    <td>
                      {this.formatCurrency(userViewFormData?.inayatRequired)}
                    </td>
                    <td>{this.formatCurrency(userViewFormData?.balance)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="admin-view-section">
            <div className="admin-view-section-title">
              Project Status Details
            </div>
            <div className="admin-view-field-grid">
              <div className="admin-view-field">
                <span>Actual Payments Done Till Date</span>
                <strong>
                  {this.formatCurrency(
                    userViewFormData?.actualPaymentsDoneTillDate,
                  )}
                </strong>
              </div>
              <div className="admin-view-field">
                <span>Project Completion Status in %</span>
                <strong>
                  {userViewFormData?.completionStatusPercentage !== "-" &&
                  userViewFormData?.completionStatusPercentage !== null &&
                  userViewFormData?.completionStatusPercentage !== ""
                    ? userViewFormData.completionStatusPercentage + "%"
                    : "-"}
                </strong>
              </div>
              <div className="admin-view-field full-width">
                <span>Estimated Completion Date</span>
                <strong>
                  {this.formatDate(userViewFormData?.estimatedCompletionDate)}
                </strong>
              </div>
            </div>
          </div>

          <div className="admin-view-section">
            <div className="admin-view-section-title">Remarks</div>
            <div className="admin-view-form-table">
              <div className="admin-view-form-row">
                <div className="admin-view-label-cell">Manager Remarks</div>
                <div className="admin-view-content-cell admin-view-text-cell">
                  <p>{userViewFormData?.managerRemarks}</p>
                </div>
              </div>

              <div className="admin-view-form-row">
                <div className="admin-view-label-cell">Managers Signature</div>
                <div className="admin-view-content-cell admin-view-signature-preview-cell">
                  <div className="admin-signature-box wide-signature-box">
                    {userViewFormData?.managerSignature ? (
                      <img
                        src={userViewFormData.managerSignature}
                        alt="Manager Signature Preview"
                      />
                    ) : (
                      <div className="admin-signature-placeholder">
                        No signature uploaded
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="admin-view-divider-row">FOR DEPARTMENT</div>

              <div className="admin-view-form-row">
                <div className="admin-view-label-cell">Department Remarks</div>
                <div className="admin-view-content-cell admin-view-text-cell">
                  <p>{userViewFormData?.departmentRemarks}</p>
                </div>
              </div>

              <div className="admin-view-bottom-signature-row">
                <div className="admin-view-bottom-signature-cell">
                  <div className="admin-view-bottom-signature-title">
                    Signature (Mazaar
                    <br />
                    Masool)
                  </div>
                  <div className="admin-signature-box">
                    {userViewFormData?.mazaarMasoolSignature ? (
                      <img
                        src={userViewFormData.mazaarMasoolSignature}
                        alt="Mazaar Masool Signature Preview"
                      />
                    ) : (
                      <div className="admin-signature-placeholder">
                        No signature uploaded
                      </div>
                    )}
                  </div>
                </div>

                <div className="admin-view-bottom-signature-cell">
                  <div className="admin-view-bottom-signature-title">
                    Signature (Sigatul Mazaraat Masool)
                  </div>
                  <div className="admin-signature-box">
                    {userViewFormData?.sigatulMazaraatMasoolSignature ? (
                      <img
                        src={userViewFormData.sigatulMazaraatMasoolSignature}
                        alt="Sigatul Mazaraat Masool Signature Preview"
                      />
                    ) : (
                      <div className="admin-signature-placeholder">
                        No signature uploaded
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="admin-view-section">
            <div className="admin-view-section-title">Attachments</div>
            {this.renderUserAttachmentSection(
              "Project Photos",
              userViewFormData?.projectPhotos || [],
              "No project photos are available for this record.",
            )}
            {this.renderUserAttachmentSection(
              "Cash Flow Documents",
              userViewFormData?.cashFlowDocuments || [],
              "No cash flow documents are available for this record.",
            )}
          </div>
        </div>
      </Dialog>
    );
  };

  renderProjectsTable = () => {
    return (
      <div className="section">
        <div className="capex-toolbar">
          <span className="capex-title">CAPEX</span>

          <div className="toolbar-row toolbar-row-opposite">
            <span className="p-input-icon-left search-box">
              <InputText
                value={this.state.projectSearch}
                onChange={this.handleProjectSearchChange}
                placeholder="Search projects"
                className="w-full"
              />
            </span>
          </div>
        </div>

        {!!this.state.projectsError && (
          <div className="empty-message">{this.state.projectsError}</div>
        )}

        <div className="khidmatguzar-project-table">
          {this.state.isMobile ? (
            this.renderMobileProjectCards(this.getFilteredProjects(), false)
          ) : (
            <DataTable
              value={this.getProjectTableRows(this.getFilteredProjects())}
              loading={this.state.projectsLoading}
              paginator
              rows={10}
              rowsPerPageOptions={[5, 10]}
              filterDisplay="menu"
              scrollable
              scrollHeight="flex"
              responsiveLayout="scroll"
              emptyMessage="No projects found."
            >
              <Column field="name" header="Project Name" sortable filter />

              <Column field="mazar" header="Mazar" sortable filter />

              <Column
                field="totalCost"
                header="Total Project Cost"
                sortable
                filter
                body={(project) => this.formatCurrency(project.totalCost)}
              />
              <Column
                field="inayatApproved"
                header="Inayat Approved"
                sortable
                filter
                body={(project) => this.formatCurrency(project.inayatApproved)}
              />
              <Column
                field="inayatApproved"
                header="Disburnsment request approved "
                sortable
                filter
                body={(project) => this.formatCurrency(project.inayatApproved)}
              />
              <Column
                field="inayatDisbursed"
                header="Inayat Disbursed"
                sortable
                filter
                body={(project) => this.formatCurrency(project.inayatDisbursed)}
              />
              <Column
                field="arazPendingWithManager"
                header="Araz Pending with Manager"
                sortable
                filter
              />
              <Column
                field="arazPendingWithIdara"
                header="Araz Pending with Idara"
                sortable
                filter
              />

              <Column
                field="status"
                header="Project Status"
                sortable
                filter
                body={(rowData) => this.renderProjectStatusBody(rowData)}
              />
              <Column header="Action" body={this.renderProjectActionBody} />
            </DataTable>
          )}
        </div>
      </div>
    );
  };

  renderUserArazPage = () => {
    const { selectedProject } = this.state;
    const { arazList, arazError, arazLoading } = this.state;

    if (!selectedProject) {
      return null;
    }

    return (
      <>
        <div className="project-header">
          <div className="project-grid">
            {/* LEFT */}
            <div className="back-button-area">
              {/* <Button
                label="Back"
                icon="pi pi-arrow-left"
                className="back-button"
                onClick={this.hideArazDialog}
              /> */}
              <Button
                label="Back"
                icon="pi pi-arrow-left"
                className="khidmatguzar-back-btn"
                onClick={this.hideArazDialog}
              />
            </div>

            {/* CENTER */}
            <div className="project-details-center">
              <div className="detail-item detail-item-project-name">
                <div className="detail-label">Project Name</div>
                <div className="detail-value">{selectedProject.name}</div>
              </div>

              <div className="detail-item">
                <div className="detail-label">Project Status</div>

                <Tag
                  value={selectedProject.status}
                  severity={this.getProjectStatusSeverity(
                    selectedProject.status,
                  )}
                  className="project-status-tag"
                />
              </div>

              <div className="detail-item">
                <div className="detail-label">Mazar</div>
                <div className="detail-value">{selectedProject.mazar}</div>
              </div>
            </div>

            <div className="button-area">
              {/* <Button
                label="Add Inayat Araz"
                icon="pi pi-plus"
                className="project-add-btn"
                onClick={this.openAddArazDialog}
              /> */}
              <Button
                label="Add disburnsment request"
                icon="pi pi-plus"
                className="khidmatguzar-add-inayat-araz-btn"
                onClick={this.openAddArazDialog}
              />
            </div>
          </div>
        </div>
        {!!arazError && <div className="empty-message">{arazError}</div>}

        <div className="araz-table">
          {this.state.isMobile ? (
            this.renderMobileUserArazCards(this.getUserArazRows(arazList))
          ) : (
            <DataTable
              value={this.getUserArazRows(arazList)}
              loading={arazLoading}
              paginator
              rows={5}
              rowsPerPageOptions={[5, 10]}
              filterDisplay="menu"
              scrollable
              //scrollHeight="52vh"
              responsiveLayout="scroll"
              emptyMessage="No araz requests available."
            >
              <Column
                field="amount"
                header="Amount"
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
                header="Submitted Date"
                sortable
                filter
                body={(araz) => this.formatDate(araz.submittedDate)}
              />

              <Column header="Action" body={this.renderUserArazActionBody} />
            </DataTable>
          )}
        </div>
      </>
    );
  };

  render = () => {
    return (
      <div
        className={
          this.state.userView === USER_VIEWS.LIST
            ? "user-page user-page-list"
            : "user-page user-page-detail"
        }
      >
        {this.state.userView === USER_VIEWS.LIST && this.renderProjectsTable()}

        {this.state.userView === USER_VIEWS.DETAIL && this.renderUserArazPage()}

        {this.renderFormDialog()}
        {this.renderUserViewDialog()}
      </div>
    );
  };
}

export default User;
