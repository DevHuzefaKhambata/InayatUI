import React, { Component } from "react";
import { Tag } from "primereact/tag";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Toast } from "primereact/toast";
import "./Admin.css";
import axios from "../../axios-api";

const STATUS = {
  PENDING: 101,
  APPROVED: 102,
  DISBURSEMENT_INITIATED: 103,
  REJECTED: 104,
  RESUBMITTED: 105,
  DISBURSED: 107,
  PARTIALLY_DISBURSED: 106,
};

const ADMIN_VIEWS = {
  LIST: "list",
  DETAIL: "detail",
};

//const VIEW_ALL_PROJECTS = 0;
const VIEW_ALL_MAZAR = 0;

const PROJECT_STATUS_OPTIONS = [
  { label: "Ongoing", value: 1 },
  { label: "Completed", value: 2 },
];

const SIGNATURE_STORAGE_KEY = "mazar_uploaded_signature";

class Admin extends Component {
  constructor(props) {
    super(props);
    this.printFormRef = React.createRef();
    this.toastRef = React.createRef();

    this.state = {
      projects: [],
      selectedProject: null,
      adminManageProjectRows: [],

      projectsLoading: false,
      adminManageProjectLoading: false,

      projectsError: "",
      adminManageProjectError: "",

      projectSearch: "",
      isMobile: window.innerWidth <= 768,
      adminView: ADMIN_VIEWS.LIST,
      // adminProjectFilter: props.viewAllProjects,
      adminStatusEditMode: false,
      adminMazarFilter: VIEW_ALL_MAZAR,
      adminProjectFilter: null,

      adminArazStatusDialogVisible: false,
      pendingAdminArazAction: null,
      departmentRemarks: "",
      adminViewDialogVisible: false,
      adminViewRecord: null,
      projectStatusDialogVisible: false,
      pendingProjectStatus: "",

      disbursementDialogVisible: false,
      disbursementRecord: null,
      disbursementDate: "",
      disbursementAmount: "",
      disbursementRemarks: "",
    };
  }

  componentDidMount = () => {
    this.loadProjects();
    window.addEventListener("resize", this.handleResize);
    const contentEl = document.querySelector(".Content");
    if (contentEl) {
      contentEl.classList.add("mobile-scroll-fix");
    }
  };

  componentWillUnmount = () => {
    window.removeEventListener("resize", this.handleResize);
    const contentEl = document.querySelector(".Content");
    if (contentEl) {
      contentEl.classList.remove("mobile-scroll-fix");
    }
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

  mapAdminManageProjectRow = (row) => {
    return {
      id: row.inayatarazid,
      arazId: row.inayatarazid,
      projectId: row.projectid,
      projectName: row.projectname,

      amount: Number(row.requestedamount) || 0,

      approvedAmount: Number(row.disbursedamount) || 0,

      disbursedAmount: Number(row.disbursedamount) || 0,

      status: row.status,
      statusId: Number(row.status_ID) || 0,

      submittedDate: row.submitteddate,

      projectStatus: row.projectstatus,

      projectStatusId: Number(row.ProjectStatus_ID) || 0,

      mazar: row.mazar,
      notes: row.notes,
      remarks: row.remarks,

      disbursements: [],
      submittedDateLabel: "",
    };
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
      projectStatusId: Number(project.ProjectStatus_ID) || 0,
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
    const response = await axios.get("/AdminProject/getprojects", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = response.data;
    const rows = Array.isArray(data)
      ? data
      : Array.isArray(data?.data)
        ? data.data
        : [];

    return rows.map(this.mapProject);
  };

  getAdminManageProject = async (projectId) => {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const response = await axios.get(
      "/AdminProject/adminmanageproject?projectid=" + projectId,
      config,
    );

    const data = response.data;
    const rows = Array.isArray(data)
      ? data
      : Array.isArray(data?.data)
        ? data.data
        : [];

    return rows.map(this.mapAdminManageProjectRow);
  };

  getSignature = async (its, signaturetype) => {
    const response = await axios.get(
      "/AdminProject/getsignature?its=" +
        its +
        "&signaturetype=" +
        encodeURIComponent(signaturetype),
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );

    return response.data;
  };

  updateInayatArazStatus = async (payload) => {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const response = await axios.post(
      "/AdminProject/updateinayatarazstatus",
      payload,
      config,
    );

    return response.data;
  };

  disburseInayatAraz = async (payload) => {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const response = await axios.post(
      "/AdminProject/disburseinayataraz",
      payload,
      config,
    );

    return response.data;
  };

  updateProjectStatus = async (payload) => {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const response = await axios.post(
      "/AdminProject/updateprojectstatus",
      payload,
      config,
    );

    return response.data;
  };

  getInayatArazById = async (projectId) => {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };

    const response = await axios.get(
      "/AdminProject/getinayatarazbyid?id=" + projectId,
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

  loadProjects = async () => {
    this.setState({
      projectsLoading: true,
      projectsError: "",
    });

    try {
      const projects = await this.getProjects();

      this.setState({
        projects,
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

  loadAdminManageProjectRows = async (mazar, projectId = null) => {
    this.setState({
      adminManageProjectLoading: true,
      adminManageProjectError: "",
    });

    try {
      const targetProjects =
        projectId != null && projectId !== VIEW_ALL_MAZAR
          ? this.state.projects.filter((project) => project.id === projectId)
          : mazar == null || mazar === VIEW_ALL_MAZAR
            ? this.state.projects
            : this.getProjectsByMazar(mazar);

      const rowsByProject = await Promise.all(
        targetProjects.map((project) => this.getAdminManageProject(project.id)),
      );
      const rows = rowsByProject.flat();

      this.setState({
        adminManageProjectRows: rows.map((row) => ({
          ...row,
          submittedDateLabel: this.formatDate(row.submittedDate),
        })),
        adminManageProjectLoading: false,
      });
    } catch (error) {
      console.error(error);

      this.setState({
        adminManageProjectRows: [],
        adminManageProjectLoading: false,
        adminManageProjectError:
          "Unable to load admin manage project data from AMS API.",
      });
    }
  };

  saveAdminArazStatusChange = async () => {
    const { viewAllProjects } = this.props;
    const { pendingAdminArazAction, selectedProject } = this.state;

    if (!pendingAdminArazAction) {
      return;
    }
    if (
      (pendingAdminArazAction.nextStatus === STATUS.REJECTED ||
        pendingAdminArazAction.nextStatus === STATUS.RESUBMITTED) &&
      !this.state.departmentRemarks.trim()
    ) {
      this.showToast({
        severity: "warn",
        summary: "Remarks required",
        detail: "Remarks are required.",
        life: 3000,
      });
      return;
    }

    try {
      await this.updateInayatArazStatus({
        inayatarazid: pendingAdminArazAction.arazId,
        status_ID: pendingAdminArazAction.nextStatus,
        DepartmentRemarks: this.state.departmentRemarks,
      });

      const adminRows = await this.getAdminManageProject(
        selectedProject ? selectedProject.id : viewAllProjects,
      );

      this.setState({
        adminManageProjectRows: adminRows.map((row) => ({
          ...row,
          submittedDateLabel: this.formatDate(row.submittedDate),
        })),
        adminArazStatusDialogVisible: false,
        pendingAdminArazAction: null,
        departmentRemarks: "",
      });

      this.showToast({
        severity: "success",
        summary: "Success",
        detail: "Status updated successfully.",
        life: 3000,
      });
    } catch (error) {
      console.error(error);

      this.showToast({
        severity: "error",
        summary: "Error",
        detail: "Unable to update status.",
        life: 3000,
      });
    }
  };

  // Navigation

  openAdminHome = () => {
    const { viewAllProjects } = this.props;

    this.setState({
      selectedProject: null,
      mobileMenuVisible: false,
      desktopMenuVisible: false,
    });
    this.setState({
      adminView: ADMIN_VIEWS.LIST,
      adminProjectFilter: VIEW_ALL_MAZAR,
      adminStatusEditMode: false,
      adminManageProjectRows: [],
      adminManageProjectError: "",
    });
  };

  openAdminProjectDetail = (project) => {
    this.setState({
      selectedProject: project,
      // mobileMenuVisible: false,
      // desktopMenuVisible: false,
    });

    this.setState(
      {
        adminView: ADMIN_VIEWS.DETAIL,
        adminMazarFilter: project.mazar || VIEW_ALL_MAZAR,
        adminProjectFilter: project.id,
        adminStatusEditMode: false,
      },
      () => {
        this.loadAdminManageProjectRows(
          project.mazar || VIEW_ALL_MAZAR,
          project.id,
        );
      },
    );
  };

  getAdminProjects = () => {
    return this.getFilteredProjects();
  };

  getAdminArazRequests = () => {
    return this.state.adminManageProjectRows;
  };

  getAdminMazarOptions = () => {
    const mazarNames = Array.from(
      new Set(
        this.state.projects
          .map((project) => project.mazar)
          .filter((mazar) => !!mazar),
      ),
    );

    const mazarOptions = mazarNames.map((mazar) => ({
      label: mazar,
      value: mazar,
    }));

    return [{ label: "All Mazar", value: VIEW_ALL_MAZAR }, ...mazarOptions];
  };

  getAdminProjectOptions = () => {
    const projects = this.getProjectsByMazar(this.state.adminMazarFilter);

    return [
      { label: "All Projects", value: VIEW_ALL_MAZAR },
      ...projects.map((project) => ({
        label: project.name,
        value: project.id,
      })),
    ];
  };

  handleAdminMazarFilterChange = (event) => {
    const selectedMazar = event.value;
    const matchingProjects =
      selectedMazar === VIEW_ALL_MAZAR
        ? []
        : this.getProjectsByMazar(selectedMazar);

    this.setState(
      {
        adminMazarFilter: selectedMazar,
        selectedProject:
          matchingProjects.length === 1 ? matchingProjects[0] : null,
      },
      () => {
        this.loadAdminManageProjectRows(selectedMazar);
      },
    );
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

  toggleAdminStatusEdit = () => {
    this.setState({
      adminStatusEditMode: !this.state.adminStatusEditMode,
    });
  };

  handleAdminProjectStatusChange = (event) => {
    const nextProjectStatus = event.value;
    const { selectedProject, projects } = this.state;

    if (!selectedProject) {
      return;
    }

    const updatedProjects = projects.map((project) =>
      project.id === selectedProject.id
        ? {
            ...project,
            status: nextProjectStatus,
          }
        : project,
    );

    const updatedSelectedProject =
      updatedProjects.find((project) => project.id === selectedProject.id) ||
      null;

    this.setState({
      projects: updatedProjects,
      selectedProject: updatedSelectedProject,
    });

    this.setState({
      adminStatusEditMode: false,
    });
  };

  getProjectStatusSeverity = (status) => {
    return status === "Completed" ? "success" : "warning";
  };

  getStatusSeverity = (status) => {
    switch (status) {
      case STATUS.APPROVED:
        return "success";

      case STATUS.DISBURSEMENT_INITIATED:
        return "info";

      case STATUS.DISBURSED:
        return "success";

      case STATUS.REJECTED:
        return "danger";

      case STATUS.RESUBMITTED:
        return "warning";

      case STATUS.PARTIALLY_DISBURSED:
        return "warning";

      case STATUS.PENDING:
      default:
        return "secondary";
    }
  };

  getStatusClassName = (status) => {
    switch (status) {
      case STATUS.APPROVED:
        return "status-approved";

      case STATUS.DISBURSEMENT_INITIATED:
        return "status-disbursement-initiated";

      case STATUS.DISBURSED:
        return "status-disbursed";

      case STATUS.REJECTED:
        return "status-rejected";

      case STATUS.RESUBMITTED:
        return "status-resubmitted";

      case STATUS.PARTIALLY_DISBURSED:
        return "status-partially-disbursed";

      case STATUS.PENDING:
      default:
        return "status-pending";
    }
  };

  // ====================================
  // Dialog Methods
  // ====================================

  showToast = (toastOptions) => {
    if (this.toastRef.current) {
      this.toastRef.current.show(toastOptions);
    }
  };

  openAdminArazStatusDialog = (rowData, nextStatus, actionLabel) => {
    this.setState({
      adminArazStatusDialogVisible: true,
      departmentRemarks: "",
      pendingAdminArazAction: {
        arazId: rowData.arazId,
        nextStatus,
        actionLabel,
      },
    });
  };

  hideAdminArazStatusDialog = () => {
    this.setState({
      adminArazStatusDialogVisible: false,
      pendingAdminArazAction: null,
      departmentRemarks: "",
    });
  };

  // openAdminViewDialog = (araz) => {
  //   this.setState({
  //     adminViewDialogVisible: true,
  //     adminViewRecord: araz,
  //   });
  // };
  openAdminViewDialog = async (araz) => {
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
        adminViewDialogVisible: true,

        adminViewRecord: {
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
  hideAdminViewDialog = () => {
    this.setState({
      adminViewDialogVisible: false,
      adminViewRecord: null,
    });
  };

  openProjectStatusDialog = (nextStatus) => {
    this.setState({
      projectStatusDialogVisible: true,
      pendingProjectStatus: nextStatus,
    });
  };

  hideProjectStatusDialog = () => {
    this.setState({
      projectStatusDialogVisible: false,
      pendingProjectStatus: "",
    });
  };

  saveProjectStatusChange = async () => {
    const { selectedProject, pendingProjectStatus } = this.state;

    if (!selectedProject) {
      return;
    }

    try {
      await this.updateProjectStatus({
        projectid: selectedProject.id,
        ProjectStatus_ID: pendingProjectStatus,
      });

      const projects = await this.getProjects();

      const updatedSelectedProject = projects.find(
        (project) => project.id === selectedProject.id,
      );

      this.setState({
        projects,
        selectedProject: updatedSelectedProject,
        projectStatusDialogVisible: false,
        pendingProjectStatus: "",
      });

      this.showToast({
        severity: "success",
        summary: "Success",
        detail: "Project status updated successfully.",
        life: 3000,
      });
    } catch (error) {
      console.error(error);

      this.showToast({
        severity: "error",
        summary: "Error",
        detail: "Unable to update project status.",
        life: 3000,
      });
    }
  };

  getDisbursementPendingAmount = () => {
    const { disbursementRecord } = this.state;

    if (!disbursementRecord) {
      return 0;
    }

    return Math.max(
      (disbursementRecord.amount || 0) -
        (disbursementRecord.disbursedAmount || 0),
      0,
    );
  };

  isFullDisbursement = () => {
    const enteredAmount = Number(this.state.disbursementAmount) || 0;

    return enteredAmount >= this.getDisbursementPendingAmount();
  };

  openDisbursementDialog = (rowData) => {
    const pendingAmount = Math.max(
      (rowData.amount || 0) - (rowData.disbursedAmount || 0),
      0,
    );

    this.setState({
      disbursementDialogVisible: true,
      disbursementRecord: rowData,
      disbursementDate: this.formatDateForInput(new Date()),
      disbursementAmount: pendingAmount,
      disbursementRemarks: "",
    });
  };

  hideDisbursementDialog = () => {
    this.setState({
      disbursementDialogVisible: false,
      disbursementRecord: null,
      disbursementDate: "",
      disbursementAmount: "",
      disbursementRemarks: "",
    });
  };

  saveDisbursement = async () => {
    const { viewAllProjects } = this.props;
    const {
      disbursementRecord,
      disbursementDate,
      disbursementRemarks,
      selectedProject,
    } = this.state;
    const enteredAmount = Number(this.state.disbursementAmount) || 0;
    const pendingAmount = this.getDisbursementPendingAmount();

    if (!disbursementRecord) {
      return;
    }

    if (enteredAmount <= 0 || enteredAmount > pendingAmount) {
      this.showToast({
        severity: "warn",
        summary: "Invalid amount",
        detail: "Enter an amount greater than 0 and up to the pending amount.",
        life: 3000,
      });
      return;
    }

    const nextStatus = this.isFullDisbursement()
      ? STATUS.DISBURSED
      : STATUS.PARTIALLY_DISBURSED;

    try {
      await this.disburseInayatAraz({
        inayatarazid: disbursementRecord.arazId,
        DisbursedAmount: enteredAmount,
        DisbursementDate: disbursementDate,
        Remarks: disbursementRemarks,
        Status_ID: nextStatus,
      });

      const adminRows = await this.getAdminManageProject(
        selectedProject ? selectedProject.id : viewAllProjects,
      );

      this.setState({
        adminManageProjectRows: adminRows.map((row) => ({
          ...row,
          submittedDateLabel: this.formatDate(row.submittedDate),
        })),
      });

      this.hideDisbursementDialog();

      this.showToast({
        severity: "success",
        summary: "Success",
        detail:
          nextStatus === STATUS.DISBURSED
            ? "Amount disbursed successfully."
            : "Partial disbursement recorded successfully.",
        life: 3000,
      });
    } catch (error) {
      console.error(error);

      this.showToast({
        severity: "error",
        summary: "Error",
        detail: "Unable to save disbursement.",
        life: 3000,
      });
    }
  };

  handleSignatureUpload = (stateKey, storageKey, event) => {
    const file = event.target.files && event.target.files[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const dataUrl = reader.result;

      this.setState({
        [stateKey]: dataUrl,
      });

      if (storageKey) {
        try {
          localStorage.setItem(storageKey, dataUrl);
        } catch (error) {
          console.error("Unable to persist signature to localStorage.", error);
        }
      }
    };

    reader.onerror = () => {
      this.showToast({
        severity: "error",
        summary: "Error",
        detail: "Unable to read the selected signature file.",
        life: 3000,
      });
    };

    reader.readAsDataURL(file);
  };

  syncSignaturePreview = () => {
    if (!this.state.signatureImage) {
      try {
        const storedSignature = localStorage.getItem(SIGNATURE_STORAGE_KEY);

        if (storedSignature) {
          this.setState({ signatureImage: storedSignature });
        }
      } catch (error) {
        console.error("Unable to read signature from localStorage.", error);
      }
    }
  };

  getProjectByAraz = (araz) => {
    if (!araz) {
      return null;
    }

    return (
      this.state.projects.find(
        (project) =>
          project.id === araz.projectId || project.name === araz.projectName,
      ) || null
    );
  };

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
  formatDateForInput = (value) => {
    const parsedDate = value ? new Date(value) : new Date();

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    const year = parsedDate.getFullYear();
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const day = String(parsedDate.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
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

  getAdminViewFormData = () => {
    const { adminViewRecord } = this.state;

    const {
      signatureImage,
      mazaarMasoolSignatureImage,
      sigatulMazaraatSignatureImage,
    } = this.state;

    const project = this.getProjectByAraz(adminViewRecord);
    const disbursements = adminViewRecord?.disbursements || [];
    const totalDisbursed = disbursements.reduce(
      (sum, disbursement) => sum + (disbursement?.amount || 0),
      0,
    );
    const totalProjectCost =
      project?.projectCost != null
        ? project.projectCost
        : project?.totalCost != null
          ? project.totalCost
          : adminViewRecord?.projectCost != null
            ? adminViewRecord.projectCost
            : 0;
    const inayatReceivedTillDate =
      project?.inayatReceivedTillDate != null
        ? project.inayatReceivedTillDate
        : project?.inayatApproved != null
          ? project.inayatApproved
          : adminViewRecord?.inayatReceivedTillDate != null
            ? adminViewRecord.inayatReceivedTillDate
            : adminViewRecord?.approvedAmount != null
              ? adminViewRecord.approvedAmount
              : 0;
    const inayatRequired =
      adminViewRecord?.inayatRequired != null
        ? adminViewRecord.inayatRequired
        : adminViewRecord?.amount != null
          ? adminViewRecord.amount
          : 0;
    const derivedBalance = Math.max(
      totalProjectCost - inayatReceivedTillDate,
      0,
    );
    const balance =
      project?.balance != null
        ? project.balance
        : adminViewRecord?.balance != null
          ? adminViewRecord.balance
          : derivedBalance;

    return {
      project: project,
      araz: adminViewRecord,
      mauze:
        project?.mauze ||
        adminViewRecord?.mauze ||
        project?.mazar ||
        adminViewRecord?.mazar ||
        "-",
      managerName: project?.managerName || adminViewRecord?.managerName || "-",
      projectName:
        project?.projectName ||
        project?.name ||
        adminViewRecord?.projectName ||
        "-",
      budgetId:
        project?.budgetId ||
        project?.projectId ||
        project?.id ||
        adminViewRecord?.budgetId ||
        adminViewRecord?.projectId ||
        "-",
      totalProjectCost: totalProjectCost,
      inayatReceivedTillDate: inayatReceivedTillDate,
      inayatRequired: inayatRequired,
      balance: balance,
      actualPaymentsDoneTillDate:
        project?.actualPaymentsDoneTillDate != null
          ? project.actualPaymentsDoneTillDate
          : adminViewRecord?.actualPaymentsDoneTillDate != null
            ? adminViewRecord.actualPaymentsDoneTillDate
            : totalDisbursed,
      completionStatusPercentage:
        project?.completionStatusPercentage != null
          ? project.completionStatusPercentage
          : project?.completionPercentage != null
            ? project.completionPercentage
            : adminViewRecord?.completionStatusPercentage != null
              ? adminViewRecord.completionStatusPercentage
              : adminViewRecord?.completionPercentage != null
                ? adminViewRecord.completionPercentage
                : "-",
      estimatedCompletionDate:
        project?.estimatedCompletionDate ||
        adminViewRecord?.estimatedCompletionDate ||
        "-",
      managerRemarks:
        adminViewRecord?.managerRemarks ||
        adminViewRecord?.notes ||
        project?.managerRemarks ||
        "-",
      departmentRemarks:
        adminViewRecord?.departmentRemarks ||
        adminViewRecord?.remarks ||
        project?.departmentRemarks ||
        "-",
      managerSignature:
        adminViewRecord?.managerSignature ||
        project?.managerSignature ||
        signatureImage ||
        "",
      mazaarMasoolSignature:
        adminViewRecord?.mazaarMasoolSignature ||
        project?.mazaarMasoolSignature ||
        mazaarMasoolSignatureImage ||
        "",
      sigatulMazaraatMasoolSignature:
        adminViewRecord?.sigatulMazaraatMasoolSignature ||
        project?.sigatulMazaraatMasoolSignature ||
        sigatulMazaraatSignatureImage ||
        "",
      projectPhotos: this.normalizeAttachmentItems(
        adminViewRecord?.projectPhotos || project?.projectPhotos || [],
        "Project Photo",
      ),
      cashFlowDocuments: this.normalizeAttachmentItems(
        adminViewRecord?.cashFlowDocuments || project?.cashFlowDocuments || [],
        "Cash Flow Document",
      ),
    };
  };

  getProjectsByMazar = (mazar) => {
    return this.state.projects.filter((project) => project.mazar === mazar);
  };

  renderPdfFormTemplate = () => {
    const { printFormData, signatureImage } = this.state;

    if (!printFormData) {
      return null;
    }

    return (
      <div className="pdf-form-stage" aria-hidden="true">
        <div
          className="pdf-form-container"
          ref={this.printFormRef}
          style={{
            width: "190mm",
            margin: "10mm auto",
            border: "2px solid #000",
            boxSizing: "border-box",
          }}
        >
          {/* INNER CONTENT (for spacing inside border) */}
          <div style={{ padding: "10px" }}>
            {/* HEADER */}
            <div className="pdf-form-header">
              {/* <div className="pdf-form-arabic-heading">(Arabic Heading)</div> */}
              <div className="pdf-form-title">
                INFRA- STRUCTURE DEVELOPMENT FORM
              </div>
              <div className="pdf-form-title">DISBURSEMENT OF FUNDS FORM</div>
              <div className="pdf-form-title">(SIGATUL MAZARAAT)</div>
            </div>

            <table
              className="pdf-form-table"
              style={{
                width: "100%",
                borderCollapse: "collapse",
                tableLayout: "fixed",
                fontSize: "11px",
              }}
            >
              <tbody>
                <tr>
                  <td className="pdf-label">MAUZE</td>
                  <td colSpan="4">{printFormData.mazar}</td>
                </tr>

                <tr>
                  <td className="pdf-label">MAZAAR MANAGER NAME</td>
                  <td colSpan="4">{printFormData.managerName}</td>
                </tr>

                <tr>
                  <td className="pdf-label">PROJECT NAME</td>
                  <td colSpan="4">{printFormData.projectName}</td>
                </tr>

                <tr>
                  <td className="pdf-label">BUDGET ID/PROJECT ID</td>
                  <td colSpan="4">{printFormData.budgetId}</td>
                </tr>

                <tr>
                  <td className="pdf-label" rowSpan="2">
                    FUNDING DETAILS
                  </td>
                  <td className="pdf-label pdf-center">TOTAL PROJECT COST</td>
                  <td className="pdf-label pdf-center">
                    INAYAT RECEIVED TILL DATE
                  </td>
                  <td className="pdf-label pdf-center">INAYAT REQUIRED</td>
                  <td className="pdf-label pdf-center">BALANCE</td>
                </tr>

                <tr className="pdf-medium-row">
                  <td>{printFormData.totalProjectCost}</td>
                  <td>{printFormData.inayatReceivedTillDate}</td>
                  <td>{printFormData.inayatRequired}</td>
                  <td>{printFormData.balance}</td>
                </tr>

                <tr>
                  <td className="pdf-label">ACTUAL PAYMENTS DONE TILL DATE</td>
                  <td colSpan="4">{printFormData.actualPaymentsDone}</td>
                </tr>

                <tr>
                  <td className="pdf-label">PROJECT COMPLETEION STATUS IN %</td>
                  <td colSpan="4">{printFormData.completionStatus}</td>
                </tr>

                <tr>
                  <td className="pdf-label">ESTIMATED COMPLETION DATE</td>
                  <td colSpan="4">{printFormData.estimatedCompletionDate}</td>
                </tr>

                <tr className="pdf-big-row">
                  <td className="pdf-label">MANAGER REMARKS</td>
                  <td colSpan="4">{printFormData.managerRemarks}</td>
                </tr>

                <tr className="pdf-medium-row">
                  <td className="pdf-label">MANGERS SIGNATURE</td>
                  <td className="pdf-signature-cell" colSpan="4">
                    <div className="pdf-signature-box">
                      <img
                        id="signaturePreview"
                        src={signatureImage || ""}
                        alt="Manager Signature"
                      />
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="pdf-section" colSpan="5">
                    FOR DEPARTMENT
                  </td>
                </tr>

                <tr className="pdf-big-row">
                  <td className="pdf-label">DEPARTMENT REMARKS</td>
                  <td colSpan="4">{printFormData.departmentRemarks}</td>
                </tr>
                <tr className="pdf-big-row">
                  <td className="pdf-center" colSpan="2">
                    SIGNATURE (MAZAAR MASOOL)
                    <div className="pdf-signature-box">
                      {printFormData.mazaarMasoolSignature ? (
                        <img
                          src={printFormData.mazaarMasoolSignature || ""}
                          alt="Mazaar Masool Signature"
                        />
                      ) : (
                        <span>No signature</span>
                      )}
                    </div>
                  </td>

                  <td className="pdf-center" colSpan="3">
                    SIGNATURE (SIGATUL MAZARAAT MASOOL)
                    <div className="pdf-signature-box">
                      {printFormData.sigatulMazaraatMasoolSignature ? (
                        <img
                          src={
                            printFormData.sigatulMazaraatMasoolSignature || ""
                          }
                          alt="Sigatul Mazaraat Masool Signature"
                        />
                      ) : (
                        <span>No signature</span>
                      )}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>

            {/* NOTE */}
            <div className="pdf-note">
              <strong>NOTE -</strong>
              <br />
              1- Attach at least 4 photographs of the project on a single A4
              size paper with this form.
              <br />
              2- Attach Cash Flow details of the project.
            </div>
          </div>
        </div>
      </div>
    );
  };

  buildPrintFormData = (araz) => {
    const project = this.getProjectByAraz(araz);
    const disbursements = araz.disbursements || [];
    const totalDisbursed = disbursements.reduce(
      (sum, disbursement) => sum + (disbursement.amount || 0),
      0,
    );
    const projectCost = project ? project.totalCost : 0;
    const receivedTillDate = project ? project.inayatApproved : 0;

    return {
      projectName: project ? project.name : araz.projectName || "-",
      mazar: project ? project.mazar : araz.mazar || "-",
      managerName: "Mazaar Manager",
      budgetId: project ? project.id : araz.projectId || "-",
      totalProjectCost: this.formatCurrency(projectCost),
      inayatReceivedTillDate: this.formatCurrency(receivedTillDate),
      inayatRequired: this.formatCurrency(araz.amount),
      balance: this.formatCurrency(Math.max(projectCost - receivedTillDate, 0)),
      actualPaymentsDone: this.formatCurrency(totalDisbursed),
      completionStatus: project ? project.status : "-",
      estimatedCompletionDate: "-",
      managerRemarks: araz.notes || "-",
      departmentRemarks: araz.remarks || "-",
    };
  };

  getPdfFileName = (printFormData) => {
    const safeProjectName = (printFormData.projectName || "project-form")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    return (safeProjectName || "project-form") + ".pdf";
  };

  // printProjectForm = (araz) => {
  //   const printFormData = this.buildPrintFormData(araz);

  //   this.setState({ printFormData }, () => {
  //     this.syncSignaturePreview();

  //     // Give React a moment to paint the signature image (if any)
  //     // into the hidden form before we trigger the print dialog.
  //     setTimeout(() => {
  //       window.print();
  //     }, 150);
  //   });
  // };

  printProjectForm = async (araz) => {
    try {
      const mazaarMasoolSignature = await this.getSignature(
        30376625,
        "MazaarMasool",
      );

      const sigatulMazaraatMasoolSignature = await this.getSignature(
        30376625,
        "SigatulMazaraatMasool",
      );

      const printFormData = {
        ...this.buildPrintFormData(araz),
        mazaarMasoolSignature,
        sigatulMazaraatMasoolSignature,
      };

      this.setState({ printFormData }, () => {
        this.syncSignaturePreview();

        setTimeout(() => {
          window.print();
        }, 150);
      });
    } catch (error) {
      console.error("Unable to load signatures for print.", error);
    }
  };

  renderMobileField = (label, value) => {
    return (
      <div className="mobile-card-field">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    );
  };

  renderProjectStatusBody = (rowData) => {
    return (
      <Tag
        value={rowData.status}
        severity={rowData.status === "Completed" ? "success" : "warning"}
        className="status-tag"
      />
    );
  };

  renderStatusBody = (rowData) => {
    return (
      <Tag
        value={rowData.status}
        severity={this.getStatusSeverity(rowData.statusId)}
        className={"status-tag " + this.getStatusClassName(rowData.statusId)}
      />
    );
  };

  renderMobileProjectCards = (projects, showManageProject) => {
    const { controller } = this.props;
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
              {/* <Button
                    label="View Araz"
                    icon="pi pi-eye"
                    size="small"
onClick={() => this.openAdminProjectDetail(project)}                  /> */}
              {showManageProject && (
                // <Button
                //   label="Manage Project"
                //   icon="pi pi-cog"
                //   size="small"
                //   onClick={() => this.openAdminProjectDetail(project)}
                // />
                <Button
                  label="Manage Project"
                  icon="pi pi-cog"
                  size="small"
                  className="admin-mobile-manage-project-btn"
                  onClick={() => this.openAdminProjectDetail(project)}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  renderManageProjectBody = (rowData) => {
    return (
      // <Button
      //   label="Manage Project"
      //   icon="pi pi-cog"
      //   size="small"
      //   onClick={() => this.openAdminProjectDetail(rowData)}
      // />
      <Button
        label="Manage Project"
        icon="pi pi-cog"
        size="small"
        className="admin-manage-project-btn"
        onClick={() => this.openAdminProjectDetail(rowData)}
      />
    );
  };

  renderMobileAdminRequestCards = (arazRequests) => {
    return (
      <div className="mobile-card-list">
        {arazRequests.map((araz) => (
          <div className="mobile-data-card" key={araz.arazId}>
            {this.renderMobileField("Project Name", araz.projectName)}
            {this.renderMobileField(
              "Requested Amount",
              this.formatCurrency(araz.amount),
            )}
            {this.renderMobileField(
              "Approved Amount",
              this.formatCurrency(araz.approvedAmount || 0),
            )}
            <div className="mobile-card-field">
              <span>Status</span>
              <div>{this.renderStatusBody(araz)}</div>
            </div>
            {this.renderMobileField(
              "Submitted Date",
              this.formatDate(araz.submittedDate),
            )}
            <div className="mobile-card-actions action-buttons">
              {this.renderAdminArazActionButtons(araz)}
            </div>
          </div>
        ))}
      </div>
    );
  };

  renderAdminArazStatusDialog = () => {
    const pendingAdminArazAction = this.state.pendingAdminArazAction;

    return (
      <Dialog
        header="Confirm Status Change"
        visible={this.state.adminArazStatusDialogVisible}
        onHide={this.hideAdminArazStatusDialog}
        className="form-dialog"
        style={{ width: "90vw", maxWidth: "420px" }}
        footer={
          <div className="dialog-footer">
            {/* <Button
              label="Cancel"
              severity="secondary"
              outlined
              className="status-dialog-cancel"
              onClick={this.hideAdminArazStatusDialog}
            /> */}
            <Button
              label="Cancel"
              className="admin-status-cancel-btn"
              onClick={this.hideAdminArazStatusDialog}
            />
            <Button
              label="Save"
              icon="pi pi-check"
              className="admin-status-save-btn"
              onClick={this.saveAdminArazStatusChange}
            />
            {/* <Button
              label="Save"
              icon="pi pi-check"
              onClick={this.saveAdminArazStatusChange}
            /> */}
          </div>
        }
      >
        <p>
          {/* Are you sure you want to mark this Araz as{" "} */}
          <strong>
            {pendingAdminArazAction &&
              (pendingAdminArazAction.nextStatus === STATUS.APPROVED ||
                pendingAdminArazAction.nextStatus === STATUS.REJECTED ||
                pendingAdminArazAction.nextStatus === STATUS.RESUBMITTED) && (
                <div style={{ marginTop: "1rem" }}>
                  <label>
                    Remarks <span style={{ color: "red" }}>*</span>
                  </label>

                  <InputTextarea
                    rows={4}
                    style={{ width: "100%" }}
                    value={this.state.departmentRemarks}
                    onChange={(e) =>
                      this.setState({
                        departmentRemarks: e.target.value,
                      })
                    }
                    placeholder="Enter remarks..."
                  />
                </div>
              )}{" "}
          </strong>
        </p>
      </Dialog>
    );
  };

  renderProjectStatusDialog = () => {
    const { selectedProject, pendingProjectStatus } = this.state;

    return (
      <Dialog
        header="Change Project Status"
        visible={this.state.projectStatusDialogVisible}
        onHide={this.hideProjectStatusDialog}
        style={{ width: "420px" }}
        footer={
          <div className="dialog-footer">
            <Button
              label="No"
              severity="secondary"
              outlined
              onClick={this.hideProjectStatusDialog}
            />

            <Button
              label="Yes, Save"
              icon="pi pi-check"
              onClick={this.saveProjectStatusChange}
            />
          </div>
        }
      >
        <div style={{ marginTop: "1rem" }}>
          <label>Current Status</label>

          <InputText
            value={selectedProject?.status}
            disabled
            className="w-full"
          />
        </div>

        <div style={{ marginTop: "1rem" }}>
          <label>New Status</label>

          <Dropdown
            value={pendingProjectStatus}
            options={PROJECT_STATUS_OPTIONS}
            onChange={(e) =>
              this.setState({
                pendingProjectStatus: e.value,
              })
            }
            className="w-full"
          />
          <br />
          <div style={{ marginTop: "40px", marginBottom: "0" }}></div>
          <p>Are you sure you want to change the project status?</p>
        </div>
      </Dialog>
    );
  };

  renderDisbursementDialog = () => {
    const { disbursementDate, disbursementAmount, disbursementRemarks } =
      this.state;
    const pendingAmount = this.getDisbursementPendingAmount();
    const isFull = this.isFullDisbursement();

    return (
      <Dialog
        header="Disburse Amount"
        visible={this.state.disbursementDialogVisible}
        onHide={this.hideDisbursementDialog}
        className="form-dialog"
        style={{ width: "90vw", maxWidth: "420px" }}
        footer={
          <div className="dialog-footer">
            <Button
              label="Cancel"
              severity="secondary"
              outlined
              onClick={this.hideDisbursementDialog}
            />
            <Button
              label={isFull ? "Disburse Amount" : "Partially Disburse"}
              icon="pi pi-check"
              onClick={this.saveDisbursement}
            />
          </div>
        }
      >
        <div style={{ marginBottom: "1rem" }}>
          <label>Date</label>
          <input
            type="date"
            className="p-inputtext p-component"
            style={{ width: "100%" }}
            value={disbursementDate}
            onChange={(e) =>
              this.setState({ disbursementDate: e.target.value })
            }
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>
            Amount to be Disbursed (Pending:{" "}
            {this.formatCurrency(pendingAmount)})
          </label>
          <InputText
            type="number"
            style={{ width: "100%" }}
            value={disbursementAmount}
            onChange={(e) =>
              this.setState({ disbursementAmount: e.target.value })
            }
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Remarks</label>
          <InputTextarea
            rows={3}
            style={{ width: "100%" }}
            value={disbursementRemarks}
            onChange={(e) =>
              this.setState({ disbursementRemarks: e.target.value })
            }
            placeholder="Enter remarks..."
          />
        </div>
      </Dialog>
    );
  };

  renderAdminArazActionButtons = (rowData) => {
    return (
      <>
        <div className="normal-action-buttons">
          <Button
            label="View"
            icon="pi pi-eye"
            size="small"
            className="admin-view-btn"
            onClick={() => this.openAdminViewDialog(rowData)}
          />

          <Button
            label="Print"
            icon="pi pi-print"
            size="small"
            className="admin-print-btn"
            onClick={() => this.printProjectForm(rowData)}
          />
        </div>
        <div className="status-action-buttons">
          {rowData.statusId === STATUS.PENDING && (
            <>
              <Button
                label="Approve"
                size="small"
                className="admin-approve-btn"
                onClick={() =>
                  this.openAdminArazStatusDialog(
                    rowData,
                    STATUS.APPROVED,
                    "Approve",
                  )
                }
              />
              <Button
                label="Reject"
                size="small"
                className="admin-reject-btn"
                onClick={() =>
                  this.openAdminArazStatusDialog(
                    rowData,
                    STATUS.REJECTED,
                    "Reject",
                  )
                }
              />
              <Button
                label="Resubmit"
                size="small"
                className="admin-resubmit-btn"
                onClick={() =>
                  this.openAdminArazStatusDialog(
                    rowData,
                    STATUS.RESUBMITTED,
                    "Resubmit",
                  )
                }
              />
            </>
          )}
          {rowData.statusId === STATUS.APPROVED && (
            <Button
              label="Initiate Disbursement"
              size="small"
              className="admin-initiate-disbursement-btn"
              onClick={() =>
                this.openAdminArazStatusDialog(
                  rowData,
                  STATUS.DISBURSEMENT_INITIATED,
                  "Disbursement Initiated",
                )
              }
            />
          )}
          {(rowData.statusId === STATUS.DISBURSEMENT_INITIATED ||
            rowData.statusId === STATUS.PARTIALLY_DISBURSED) && (
            <Button
              label="Disburse"
              size="small"
              className="admin-disburse-btn"
              onClick={() => this.openDisbursementDialog(rowData)}
            />
          )}
        </div>
      </>
    );
  };

  renderAdminArazActionBody = (rowData) => {
    return (
      <div className="action-buttons">
        {this.renderAdminArazActionButtons(rowData)}
      </div>
    );
  };

  renderAdminAttachmentSection = (sectionTitle, attachments, emptyMessage) => {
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

  renderAdminViewDialogFooter = () => {
    return (
      <div className="dialog-footer">
      <Button
  label="Cancel"
  className="admin-view-dialog-cancel-btn"
  onClick={this.hideAdminViewDialog}
/>
<Button
  label="Save"
  icon="pi pi-check"
  className="admin-view-dialog-save-btn"
  onClick={this.hideAdminViewDialog}
/>
      </div>
    );
  };

  renderAdminViewDialog = () => {
    const { adminViewDialogVisible } = this.state;
    const adminViewFormData = this.getAdminViewFormData();

    return (
      <Dialog
        header="View Details"
        visible={adminViewDialogVisible}
        onHide={this.hideAdminViewDialog}
        footer={this.renderAdminViewDialogFooter()}
        className="form-dialog admin-view-dialog"
        style={{ width: "90vw", maxWidth: "640px" }}
      >
        <div className="admin-view-form">
          <div className="admin-view-form-header">
            <h2>Infrastructure Development Fund Disbursement Form</h2>
            <p>
              Digital project details view for department review and
              verification.
            </p>
          </div>

          <div className="admin-view-section">
            <div className="admin-view-section-title">Basic Details</div>
            <div className="admin-view-field-grid">
              <div className="admin-view-field">
                <span>Mauze</span>
                <strong>{adminViewFormData?.mauze}</strong>
              </div>
              <div className="admin-view-field">
                <span>Mazaar Manager Name</span>
                <strong>{adminViewFormData?.managerName}</strong>
              </div>
              <div className="admin-view-field">
                <span>Project Name</span>
                <strong>{adminViewFormData?.projectName}</strong>
              </div>
              <div className="admin-view-field">
                <span>Budget ID / Project ID</span>
                <strong>{adminViewFormData?.budgetId}</strong>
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
                      {this.formatCurrency(adminViewFormData?.totalProjectCost)}
                    </td>
                    <td>
                      {this.formatCurrency(
                        adminViewFormData?.inayatReceivedTillDate,
                      )}
                    </td>
                    <td>
                      {this.formatCurrency(adminViewFormData?.inayatRequired)}
                    </td>
                    <td>{this.formatCurrency(adminViewFormData?.balance)}</td>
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
                    adminViewFormData?.actualPaymentsDoneTillDate,
                  )}
                </strong>
              </div>
              <div className="admin-view-field">
                <span>Project Completion Status in %</span>
                <strong>
                  {adminViewFormData?.completionStatusPercentage !== "-" &&
                  adminViewFormData?.completionStatusPercentage !== null &&
                  adminViewFormData?.completionStatusPercentage !== ""
                    ? adminViewFormData.completionStatusPercentage + "%"
                    : "-"}
                </strong>
              </div>
              <div className="admin-view-field full-width">
                <span>Estimated Completion Date</span>
                <strong>
                  {this.formatDate(adminViewFormData?.estimatedCompletionDate)}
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
                  <p>{adminViewFormData?.managerRemarks}</p>
                </div>
              </div>

              <div className="admin-view-form-row">
                <div className="admin-view-label-cell">Managers Signature</div>
                <div className="admin-view-content-cell admin-view-signature-preview-cell">
                  <div className="admin-view-signature-stack">
                    <div className="admin-signature-box wide-signature-box">
                      {adminViewFormData?.managerSignature ? (
                        <img
                          src={adminViewFormData.managerSignature}
                          alt="Manager Signature Preview"
                        />
                      ) : (
                        <div className="admin-signature-placeholder">
                          No signature uploaded
                        </div>
                      )}
                    </div>
                    <div className="admin-view-upload-row manager-upload-row">
                      {this.renderSignatureUploadControl(
                        "adminViewSignatureUpload",
                        "signatureImage",
                        SIGNATURE_STORAGE_KEY,
                        "Upload Signature",
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="admin-view-divider-row">FOR DEPARTMENT</div>

              <div className="admin-view-form-row">
                <div className="admin-view-label-cell">Department Remarks</div>
                <div className="admin-view-content-cell admin-view-text-cell">
                  <p>{adminViewFormData?.departmentRemarks}</p>
                </div>
              </div>

              <div className="admin-view-bottom-signature-row">
                <div className="admin-view-bottom-signature-cell">
                  <div className="admin-view-bottom-signature-title">
                    <div>Signature</div> <div>(Mazaar Masool)</div>{" "}
                  </div>
                  <div className="admin-signature-box">
                    {adminViewFormData?.mazaarMasoolSignature ? (
                      <img
                        src={adminViewFormData.mazaarMasoolSignature}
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
                    {adminViewFormData?.sigatulMazaraatMasoolSignature ? (
                      <img
                        src={adminViewFormData.sigatulMazaraatMasoolSignature}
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
            {this.renderAdminAttachmentSection(
              "Project Photos",
              adminViewFormData?.projectPhotos || [],
              "No project photos are available for this record.",
            )}
            {this.renderAdminAttachmentSection(
              "Cash Flow Documents",
              adminViewFormData?.cashFlowDocuments || [],
              "No cash flow documents are available for this record.",
            )}
          </div>

          <div className="admin-view-note">
            <strong>Note -</strong> Attach at least 4 project photographs and
            the project cash flow details with this form.
          </div>
        </div>
      </Dialog>
    );
  };

  renderSignatureUploadControl = (inputId, stateKey, storageKey, labelText) => {
    return (
      <div className="signature-upload-panel compact">
        <label className="signature-upload-label" htmlFor={inputId}>
          {labelText || "Upload Signature"}
        </label>
        <input
          id={inputId}
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          className="signature-upload-input"
          onChange={(event) =>
            this.handleSignatureUpload(stateKey, storageKey, event)
          }
        />
      </div>
    );
  };

  renderAdminProjectsTable = () => {
    const { controller } = this.props;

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

        <div className="project-table">
          {this.state.isMobile ? (
            this.renderMobileProjectCards(this.getAdminProjects(), true)
          ) : (
            <DataTable
              value={this.getProjectTableRows(this.getAdminProjects())}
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
              <Column
                header="Manage Project"
                body={this.renderManageProjectBody}
              />
            </DataTable>
          )}
        </div>
      </div>
    );
  };

  renderAdminDetail = () => {
    const { viewAllProjects } = this.props;

    const matchingMazarProjects =
      this.state.adminMazarFilter === VIEW_ALL_MAZAR
        ? []
        : this.getProjectsByMazar(this.state.adminMazarFilter);

    const currentProjectName =
      this.state.adminMazarFilter === VIEW_ALL_MAZAR
        ? "View All"
        : matchingMazarProjects.length
          ? matchingMazarProjects.map((project) => project.name).join(", ")
          : "View All";

    const currentProjectStatus = this.state.selectedProject
      ? this.state.selectedProject.status
      : "All Projects";

    return (
      <div className="section manage-project-section manage-project-page">
        {" "}
        <div className="toolbar-row admin-toolbar">
          {/* Back Button */}
          <div className="back-button-area">
            <Button
              label="Back"
              icon="pi pi-arrow-left"
              className="admin-back-btn"
              onClick={this.openAdminHome}
            />
          </div>
          <div className="admin-project-label">
            <span className="muted-text">Project Name</span>
            <Dropdown
              value={this.state.adminProjectFilter}
              options={this.getAdminProjectOptions()}
              optionLabel="label"
              optionValue="value"
              className="w-full"
              onChange={(e) => {
                const projectId = e.value;

                if (projectId === VIEW_ALL_MAZAR) {
                  this.setState(
                    {
                      adminProjectFilter: VIEW_ALL_MAZAR,
                      selectedProject: null,
                    },
                    () => {
                      this.loadAdminManageProjectRows(
                        this.state.adminMazarFilter,
                      );
                    },
                  );
                  return;
                }

                const project = this.state.projects.find(
                  (p) => p.id === projectId,
                );

                this.setState(
                  {
                    adminProjectFilter: projectId,
                    selectedProject: project || null,
                  },
                  () => {
                    this.loadAdminManageProjectRows(
                      this.state.adminMazarFilter,
                      projectId,
                    );
                  },
                );
              }}
            />
          </div>

          <div className="admin-project-label admin-status-label">
            <span className="muted-text">Project Status</span>
            {!!this.state.selectedProject &&
              !this.state.adminStatusEditMode && (
                <div className="inline-status-edit">
                  <strong>{currentProjectStatus}</strong>
                  {/* <Button
                    icon="pi pi-pencil"
                    rounded
                    text
                    size="small"
                    className="status-edit-button"
                    onClick={this.openProjectStatusDialog}
                  /> */}
                  <Button
                    icon="pi pi-pencil"
                    size="small"
                    className="admin-project-status-edit-btn"
                    onClick={this.openProjectStatusDialog}
                  />
                </div>
              )}

            {!this.state.selectedProject && (
              <strong>{currentProjectStatus}</strong>
            )}
          </div>
          <div className="admin-project-label">
            <span className="muted-text">Mazar</span>
            <Dropdown
              value={this.state.adminMazarFilter}
              options={this.getAdminMazarOptions()}
              onChange={this.handleAdminMazarFilterChange}
              optionLabel="label"
              optionValue="value"
              className="w-full"
            />
          </div>
        </div>
        {!!this.state.adminManageProjectError && (
          <div className="empty-message">
            {this.state.adminManageProjectError}
          </div>
        )}
        <div className="manage-project-table admin-table">
          {this.state.isMobile ? (
            this.renderMobileAdminRequestCards(this.getAdminArazRequests())
          ) : (
            <DataTable
              value={this.getAdminArazRequests()}
              dataKey="arazId"
              loading={this.state.adminManageProjectLoading}
              paginator
              rows={10}
              rowsPerPageOptions={[5, 10]}
              filterDisplay="menu"
              scrollable
              scrollHeight="flex"
              responsiveLayout="scroll"
              emptyMessage="No araz requests found."
            >
              <Column
                field="projectName"
                header="Project Name"
                sortable
                filter
              />
              <Column
                field="amount"
                header="Requested Amount"
                sortable
                filter
                body={(araz) => this.formatCurrency(araz.amount)}
              />
              <Column
                field="approvedAmount"
                header="Approved Amount"
                sortable
                filter
                body={(araz) => this.formatCurrency(araz.approvedAmount || 0)}
              />
              <Column
                field="status"
                header="Status"
                sortable
                filter
                body={(rowData) => this.renderStatusBody(rowData)}
              />
              <Column
                field="submittedDate"
                filterField="submittedDateLabel"
                header="Submitted Date"
                sortable
                filter
                body={(araz) => this.formatDate(araz.submittedDate)}
              />
              <Column header="Action" body={this.renderAdminArazActionBody} />
            </DataTable>
          )}
        </div>
      </div>
    );
  };

  render = () => {
    return (
      <>
        <Toast ref={this.toastRef} />

        {this.state.adminView === "list"
          ? this.renderAdminProjectsTable()
          : this.renderAdminDetail()}
        {this.renderAdminArazStatusDialog()}
        {this.renderProjectStatusDialog()}
        {this.renderAdminViewDialog()}
        {this.renderDisbursementDialog()}
        {this.renderPdfFormTemplate()}
      </>
    );
  };
}

export default Admin;
