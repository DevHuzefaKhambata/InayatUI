//import { CustomerService } from '../Datagrid/CustomerService';
import "primeicons/primeicons.css";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";

//import "../../index.css";
//import ReactDOM from "react-dom";

import React, { Component } from "react";
import { classNames } from "primereact/utils";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
//import { Calendar } from "primereact/calendar";
import { MultiSelect } from "primereact/multiselect";
//import { ProgressBar } from "primereact/progressbar";
//import { Tooltip } from 'primereact/tooltip';
import Tippy from "tippy.js";
import axios from "../../axios-api";
import { toast } from "react-toastify";
import Spinner from "../UI/Spinner/Spinner";
// import { InputTextarea } from "primereact/inputtextarea";
// import { RadioButton } from "primereact/radiobutton";
// import { InputNumber } from "primereact/inputnumber";
import { FileUpload } from "primereact/fileupload";
import { Dialog } from "primereact/dialog";
import { Timeline } from "primereact/timeline";
import { Card } from "primereact/card";
//import TicketHistory from "./TicketHistory";
import "./TicketSupport.css";

const test = require("../../styles/img/user.png"); //require("./xuxuefeng.png")
let config = { headers: { Authorization: `Bearer ${localStorage.token}` } };
const body = document.body,
  html = document.documentElement;

let pheight = Math.max(
  body.scrollHeight,
  body.offsetHeight,
  html.clientHeight,
  html.scrollHeight,
  html.offsetHeight
);
// let pwidth = Math.max( body.scrollWidth, body.offsetWidth,
//                    html.clientWidth, html.scrollWidth, html.offsetWidth );
pheight = (pheight - 365).toString() + "px";
let mazarITListOpenedFor = 0;
let regionalListOpenedFor = 0;
let statusListOpenedFor = 0;

class TicketSupport extends Component {
  constructor(props) {
    super(props);
    this.state = {
      basicData: {},
      basicDataonLoad: {},
      applicationList: [],
      applicationID: 1,
      ticketTypeList: [],
      ticketTypeID: 1,
      ticketStatusList: [],
      ticketStatusListForApproval: [],
      statusListLoginWise: [],
      closeStatusList: [{ statusID: 7, statusName: "Closed" }],
      deleteticket: {},
      showdeleteDialog: false,
      showcommentDialog: false,
      showstatuscommentDialog: false,
      loading: true,
      showAddPopup: false,
      showEditPopup: false,
      tickeTitle: "",
      ticketDescription: "",
      fileList: [],
      ticketList: [],
      selectedApp: null,
      selectedtype: null,
      selectedStatus: null,
      editTicketData: {},
      ticketlistfilter: "O",
      headerdata: {},
      mazarlist: [],
      mazarListID: 0,
      tickethistorydata: [],
      tickethistoryevents: [],
      newstatusid: 0,
      approvalstatusid: 3,
      editrowdata: {},
      comments: "",
      isApprove: "",
      //mazarID: 2,
      selectedmazars: null,
      globalFilter: "",
      selectedRepresentatives: null,
      dateFilter: null,

      regionalITCoordinatorList: [],
      statuses: [],
      rowsPerPageOptionsList: [],
      MazarWiseKhidmatguzarList: [],
      totalRecords: 0,
      totalFilteredValue: 0,
      editCommentEnable: false,

      //temppic: "",
    };

    //new body cells
    this.ticketNoBodyTemplate = this.ticketNoBodyTemplate.bind(this);
    this.ticketTitleBodyTemplate = this.ticketTitleBodyTemplate.bind(this);

    this.applicationBodyTemplate = this.applicationBodyTemplate.bind(this);
    this.appItemTemplate = this.appItemTemplate.bind(this);
    this.onAppFilterChange = this.onAppFilterChange.bind(this);

    this.typeBodyTemplate = this.typeBodyTemplate.bind(this);
    this.typeItemTemplate = this.typeItemTemplate.bind(this);
    this.onTypeFilterChange = this.onTypeFilterChange.bind(this);

    this.mazarBodyTemplate = this.mazarBodyTemplate.bind(this);
    this.raisedByBodyTemplate = this.raisedByBodyTemplate.bind(this);
    this.updatedByBodyTemplate = this.updatedByBodyTemplate.bind(this);
    this.zonalCoByBodyTemplate = this.zonalCoByBodyTemplate.bind(this);

    this.statusBodyTemplate = this.statusBodyTemplate.bind(this);
    this.statusItemTemplate = this.statusItemTemplate.bind(this);
    this.onStatusFilterChange = this.onStatusFilterChange.bind(this);
    this.onStatusFilterChangeForApproval =
      this.onStatusFilterChangeForApproval.bind(this);
    this.actionBodyTemplate = this.actionBodyTemplate.bind(this);
    this.confirmDelete = this.confirmDelete.bind(this);
    this.deleteTicket = this.deleteTicket.bind(this);
    // this.managerBodyTemplate = this.managerBodyTemplate.bind(this);
    //this.regionalITBodyTemplate = this.regionalITBodyTemplate.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.exportExcel = this.exportExcel.bind(this);
    this.reset = this.reset.bind(this);

    this.downloadFile = this.downloadFile.bind(this);
    this.deleteFile = this.deleteFile.bind(this);

    //new filters
    //this.onRegionalITFilterChange = this.onRegionalITFilterChange.bind(this);
    //body cells

    //filters

    this.openNew = this.openNew.bind(this);
    this.openEditTicket = this.openEditTicket.bind(this);
    this.hideDialog = this.hideDialog.bind(this);
    this.hideDeleteDialog = this.hideDeleteDialog.bind(this);
    this.hideEditDialog = this.hideEditDialog.bind(this);
    this.hidecommentDialog = this.hidecommentDialog.bind(this);
    this.hidestatuscommentDialog = this.hidestatuscommentDialog.bind(this);
    this.onUpload = this.onUpload.bind(this);
    this.AddTicket = this.AddTicket.bind(this);
    this.EditTicket = this.EditTicket.bind(this);
    this.UpdateComment = this.UpdateComment.bind(this);
    //this.upload = this.upload.bind(this);

    this.events1 = [
      {
        status: "Ordered",
        date: "15/10/2020 10:30",
        icon: "pi pi-shopping-cart",
        color: "#9C27B0",
        image: "game-controller.jpg",
      },
      {
        status: "Processing",
        date: "15/10/2020 14:00",
        icon: "pi pi-cog",
        color: "#673AB7",
      },
      {
        status: "Shipped",
        date: "15/10/2020 16:15",
        icon: "pi pi-shopping-cart",
        color: "#FF9800",
      },
      {
        status: "Delivered",
        date: "16/10/2020 10:00",
        icon: "pi pi-check",
        color: "#607D8B",
      },
    ];
  }

  componentDidMount() {
    config = { headers: { Authorization: `Bearer ${localStorage.token}` } };
    //this.customerService.getCustomersLarge().then(data => this.setState({mazarlist: data}));
    axios
      .get("/Ticket/GetNewTicketData", config)
      .then((res) => {
        //const dataList = res.data;
        let list = [];
        if (res.data.statusTypeList.length > 0) {
          for (let i in res.data.statusTypeList) {
            if (
              res.data.statusTypeList[i].statusID !== 1 &&
              res.data.statusTypeList[i].statusID !== 2 &&
              res.data.statusTypeList[i].statusID !== 7
            )
              list.push(res.data.statusTypeList[i]);
          }
        }
        this.setState({
          basicData: res.data.result,
          basicDataonLoad: res.data.result,
          applicationList: res.data.applicationList,
          ticketTypeList: res.data.ticketTypeList,
          ticketStatusList: res.data.statusTypeList,
          ticketStatusListForApproval: list,
          statusListLoginWise: res.data.statusListLoginWise,
          loading: false,
          mazarlist: res.data.mazarListLoginWise,
          mazarListID:
            res.data.mazarListLoginWise.length > 0
              ? res.data.mazarListLoginWise[0].mazarID
              : 0,
          //temppic: res.data.result.zonalCoPhoto
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    const Param2 = {
      SearchKey: this.state.ticketlistfilter,
    };
    axios
      .post("/Ticket/GetTicketList", Param2, config)
      .then((res) => {
        //const dataList = res.data;
        this.setState({
          ticketList: res.data.result.ticketList,
          headerdata: res.data.result.headerdata,
          loading: false,
        });
        if (res.data.result.ticketList.length < 1) {
          toast.warn("No Data available");
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
    document.getElementById("listheight").style.maxHeight = pheight;
  }

  renderHeader() {
    return (
      <div className="table-header">
        <div className="dash dashadd" onClick={this.openNew}>
          <span className="dashnumberfont pi pi-plus"></span>
          <span className="dashtextfont">Add Ticket</span>
        </div>

        <div
          className="dash dash1"
          onClick={(event) => this.TicketList(event, "T")}
        >
          <span className="dashnumberfont">
            {this.state.headerdata.totalTicket === undefined
              ? 0
              : this.state.headerdata.totalTicket}
          </span>
          <span className="dashtextfont">Total Ticket</span>
          {this.state.ticketlistfilter === "T" ? (
            <span className="ml-2 pi pi-check tick"></span>
          ) : null}
        </div>
        <div
          className="dash dash2"
          onClick={(event) => this.TicketList(event, "O")}
        >
          <span className="dashnumberfont">
            {this.state.headerdata.openTicket === undefined
              ? 0
              : this.state.headerdata.openTicket}
          </span>
          <span className="dashtextfont">Open</span>
          {this.state.ticketlistfilter === "O" ? (
            <span className="ml-2 pi pi-check tick"></span>
          ) : null}
        </div>
        <div
          className="dash dash3"
          onClick={(event) => this.TicketList(event, "C")}
        >
          <span className="dashnumberfont">
            {this.state.headerdata.closedTicket === undefined
              ? 0
              : this.state.headerdata.closedTicket}
          </span>
          <span className="dashtextfont">Closed</span>
          {this.state.ticketlistfilter === "C" ? (
            <span className="ml-2 pi pi-check tick"></span>
          ) : null}
        </div>

        <div
          className="dash dash4"
          onClick={(event) => this.TicketList(event, "P")}
        >
          <span className="dashnumberfont">
            {this.state.headerdata.pendingWith === undefined
              ? 0
              : this.state.headerdata.pendingWith}
          </span>
          <span className="dashtextfont">Pending With Me</span>
          {this.state.ticketlistfilter === "P" ? (
            <span className="ml-2 pi pi-check tick"></span>
          ) : null}
        </div>

        <span className="p-input-icon-left">
          <i className="pi pi-search" />
          <InputText
            type="search"
            value={this.state.globalFilter}
            onChange={(e) => this.setState({ globalFilter: e.target.value })}
            placeholder="Global Search"
          />

          <Button
            type="button"
            icon="pi pi-file-excel"
            onClick={this.exportExcel}
            className="p-button-success p-mr-2 ml-2"
            data-pr-tooltip="XLS"
          />
          <Button
            type="button"
            label="Clear"
            className="p-button-outlined ml-2"
            icon="pi pi-filter-slash"
            onClick={this.reset}
          />
        </span>
      </div>
    );
  }

  TicketList(event, data) {
    event.preventDefault();
    this.setState({ loading: true });
    const Param2 = {
      SearchKey: data,
    };
    axios
      .post("/Ticket/GetTicketList", Param2, config)
      .then((res) => {
        //const dataList = res.data;
        this.setState({
          ticketList: res.data.result.ticketList,
          headerdata: res.data.result.headerdata,
          loading: false,
          ticketlistfilter: data,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  openNew() {
    //this.setState({ showAddPopup: true });
    this.setState({
      showAddPopup: true,
      applicationID: 1,
      ticketTypeID: 1,
      tickeTitle: "",
      ticketDescription: "",
      editTicketData: {},
    });
  }

  openEditTicket(event, rowData) {
    debugger;
    event.preventDefault();
    this.setState({
      showEditPopup: true,
      applicationID: rowData.applicationID,
      ticketTypeID: rowData.ticketTypeID,
      tickeTitle: rowData.title,
      ticketDescription: rowData.description,
      mazarListID: rowData.mazarID,
      editTicketData: rowData,
    });
  }

  opencommenthistory(ticketID, rowData) {
    debugger;

    const Param = {
      TicketID: parseInt(ticketID),
    };
    axios
      .post("/Ticket/GetTicketHistoryByID", Param, config)
      .then((res) => {
        //const dataList = res.data;
        // status: "Ordered",
        // date: "15/10/2020 10:30",
        // icon: "pi pi-shopping-cart",
        // color: "#9C27B0",
        // image: "game-controller.jpg",
        if (res.data.result.length > 0) {
          let tempData = [];
          const templist = res.data.result;
          for (let i in templist) {
            tempData.push({
              status: templist[i].statusName,
              date: templist[i].createdOn,
              image: templist[i].photo,
              comment: templist[i].comment,
              statusID: templist[i].statusID,
              itsName: templist[i].itsName,
              rowno: templist[i].rowno,
              zonalconame: templist[i].zonalconame,
              zonalcophoto: templist[i].zonalcophoto,
              mazarName: templist[i].mazarName,
              applicationName: templist[i].applicationName,
              ticketType: templist[i].ticketType,
              sthid: templist[i].sthid,
              iscommenteditable: templist[i].iscommenteditable,
            });
          }
          tempData[0].filelist = rowData.filelist;
          this.setState({
            tickethistorydata: res.data.result,
            tickethistoryevents: tempData,
            loading: false,
          });
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
    this.setState({ showcommentDialog: true });
  }

  hideDialog() {
    this.setState({
      showAddPopup: false,
      basicData: this.state.basicDataonLoad,
      mazarListID: 0,
    });
  }

  hideEditDialog() {
    this.setState({ showEditPopup: false, editTicketData: {} });
  }

  hideDeleteDialog() {
    this.setState({ showdeleteDialog: false });
  }

  hidecommentDialog() {
    this.setState({ showcommentDialog: false });
  }

  hidestatuscommentDialog() {
    this.setState({
      showstatuscommentDialog: false,
      isApprove: "",
      comments: "",
    });
  }

  exportExcel() {
    if (this.dt) {
      let filteredData = this.dt.processData();
      let TempList = [];
      for (let i in filteredData) {
        TempList.push({
          Sr: parseInt(i) + 1,
          "Ticket No.": filteredData[i].ticketNumber,
          Title: filteredData[i].title,
          Application: filteredData[i].applicationName,
          "Ticket Type": filteredData[i].ticketType,
          "Ticket Status": filteredData[i].statusName,
          Mazar: filteredData[i].mazarName,
          "Raised By": filteredData[i].createdByName,
          "Raised On": filteredData[i].createdOn,
          "Zonal Co.": filteredData[i].zonalCoName,
          "Last Updated By": filteredData[i].lmodByName,
          "Last Updated On": filteredData[i].lmodOn,
        });
      }

      import("xlsx").then((xlsx) => {
        const worksheet = xlsx.utils.json_to_sheet(TempList);
        const workbook = { Sheets: { data: worksheet }, SheetNames: ["data"] };
        const excelBuffer = xlsx.write(workbook, {
          bookType: "xlsx",
          type: "array",
        });
        this.saveAsExcelFile(excelBuffer, "Ticket Status");
      });
    }
  }

  saveAsExcelFile(buffer, fileName) {
    import("file-saver").then((FileSaver) => {
      let EXCEL_TYPE =
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
      let EXCEL_EXTENSION = ".xlsx";
      const data = new Blob([buffer], {
        type: EXCEL_TYPE,
      });
      FileSaver.saveAs(data, fileName + EXCEL_EXTENSION);
    });
  }

  // nameBodyTemplate(rowData) {
  //     return (
  //         <React.Fragment>
  //             <span className="p-column-title">Name</span>
  //             {rowData.name}
  //         </React.Fragment>
  //     );
  // }

  ticketNoBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <span className="p-column-title">Name</span>
        <b title={rowData.title}>{rowData.ticketNumber}</b>
      </React.Fragment>
    );
  }

  ticketTitleBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Name</span> */}
        <div className="ellipsis" title={rowData.title}>
          <b>{rowData.title}</b>
        </div>
      </React.Fragment>
    );
  }

  applicationBodyTemplate(rowData) {
    return (
      <React.Fragment>
        <span className="p-column-title">Application</span>
        <div className="ellipsis">
          <span
            title={rowData.applicationName}
            className={classNames(
              "customer-badge",
              "app-" + rowData.applicationID,
              "ellipsis"
            )}
          >
            {rowData.applicationName === "" ? "-" : rowData.applicationName}
          </span>
        </div>
      </React.Fragment>
    );
  }

  renderAppFilter() {
    return (
      // <Dropdown value={this.state.selectedStatus} options={this.state.statuses} onChange={this.onStatusFilterChange}
      //             itemTemplate={this.statusItemTemplate} showClear placeholder="Select a Status" optionLabel="mazarStatusName" optionValue="mazarStatusName" className="p-column-filter"/>

      <MultiSelect
        className="p-column-filter"
        value={this.state.selectedApp}
        options={this.state.applicationList}
        onChange={this.onAppFilterChange}
        itemTemplate={this.appItemTemplate}
        placeholder="All"
        optionLabel="applicationName"
        optionValue="applicationName"
      />
    );
  }

  onAppFilterChange(event) {
    this.dt.filter(event.value, "applicationName", "in");
    this.setState({ selectedApp: event.value });
  }

  appItemTemplate(option) {
    return (
      <span
        className={classNames("customer-badge", "app-" + option.applicationID)}
      >
        {option.applicationName}
      </span>
    );
  }

  typeBodyTemplate(rowData) {
    return (
      <React.Fragment>
        <span className="p-column-title">Ticket Type</span>
        <span
          title={rowData.ticketType}
          className={classNames(
            "customer-badge",
            "type-" + rowData.ticketTypeID,
            "ellipsis"
          )}
        >
          {rowData.ticketType === "" ? "-" : rowData.ticketType}
        </span>
      </React.Fragment>
    );
  }

  renderTypeFilter() {
    return (
      // <Dropdown value={this.state.selectedStatus} options={this.state.statuses} onChange={this.onStatusFilterChange}
      //             itemTemplate={this.statusItemTemplate} showClear placeholder="Select a Status" optionLabel="mazarStatusName" optionValue="mazarStatusName" className="p-column-filter"/>

      <MultiSelect
        className="p-column-filter"
        value={this.state.selectedtype}
        options={this.state.ticketTypeList}
        onChange={this.onTypeFilterChange}
        itemTemplate={this.typeItemTemplate}
        placeholder="All"
        optionLabel="ticketType"
        optionValue="ticketType"
      />
    );
  }

  onTypeFilterChange(event) {
    this.dt.filter(event.value, "ticketType", "in");
    this.setState({ selectedtype: event.value });
  }

  typeItemTemplate(option) {
    return (
      <span
        className={classNames("customer-badge", "type-" + option.ticketTypeID)}
      >
        {option.ticketType}
      </span>
    );
  }

  statusBodyTemplate(rowData) {
    return (
      <React.Fragment>
        <span className="p-column-title">Status</span>
        <div className="row">
          <span
            title={rowData.statusName}
            className={classNames(
              "customer-badge",
              "status-" + rowData.statusID,
              ""
            )}
          >
            {rowData.statusName === "" ? "-" : rowData.statusName}
          </span>
          {rowData.statusID != 7 ? (
            <span className="p-row-editor-init-icon pi pi-fw pi-pencil p-clickable mt-1"></span>
          ) : null}
        </div>
      </React.Fragment>
    );
  }

  renderStatusFilter() {
    return (
      // <Dropdown value={this.state.selectedStatus} options={this.state.statuses} onChange={this.onStatusFilterChange}
      //             itemTemplate={this.statusItemTemplate} showClear placeholder="Select a Status" optionLabel="mazarStatusName" optionValue="mazarStatusName" className="p-column-filter"/>

      <MultiSelect
        className="p-column-filter"
        value={this.state.selectedStatus}
        options={this.state.ticketStatusList}
        onChange={this.onStatusFilterChange}
        itemTemplate={this.statusItemTemplate}
        placeholder="All"
        optionLabel="statusName"
        optionValue="statusName"
      />
    );
  }

  statusItemTemplate(option) {
    return (
      <span
        className={classNames("customer-badge", "status-" + option.statusID)}
      >
        {option.statusName}
      </span>
    );
  }

  onStatusFilterChange(event) {
    this.dt.filter(event.value, "statusName", "in");
    this.setState({ selectedStatus: event.value });
  }

  onStatusFilterChangeForApproval(event) {
    //this.dt.filter(event.value, "statusName", "in");
    this.setState({ approvalstatusid: event.value });
  }

  mazarBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <span className="p-column-title">Name</span>
        <div style={{ textAlign: "center" }}>{rowData.mazarName}</div>
      </React.Fragment>
    );
  }

  raisedByBodyTemplate(rowData) {
    const src = rowData.raisedByphoto;
    return (
      <React.Fragment>
        <div className="ellipsis">
          <Tippy
            placement="right-start"
            content={
              <img
                alt=""
                src={"data:image/png;base64," + src}
                onError={(e) => (e.target.src = test)}
                width="110"
                height="110"
              />
            }
          >
            <img
              alt={rowData.createdByName}
              src={"data:image/png;base64," + src}
              onError={(e) => (e.target.src = test)}
              width="32"
              style={{ verticalAlign: "middle", borderRadius: "2rem" }}
            />
          </Tippy>
          <span className="khName" title={rowData.createdByName}>
            {rowData.createdByName}
          </span>
        </div>
        <span className="khPhn">
          {rowData.createdOn === "" ? "-" : "" + rowData.createdOn + ""}
        </span>
      </React.Fragment>
    );
  }

  zonalCoByBodyTemplate(rowData) {
    const src = rowData.zonalCoPhoto;
    return (
      <React.Fragment>
        <div className="ellipsis">
          <Tippy
            placement="right-start"
            content={
              <img
                alt=""
                src={"data:image/png;base64," + src}
                onError={(e) => (e.target.src = test)}
                width="110"
                height="110"
              />
            }
          >
            <img
              alt={rowData.zonalCoName}
              src={"data:image/png;base64," + src}
              onError={(e) => (e.target.src = test)}
              width="32"
              style={{ verticalAlign: "middle", borderRadius: "2rem" }}
            />
          </Tippy>
          <span className="khName" title={rowData.zonalCoName}>
            {rowData.zonalCoName}
          </span>
        </div>
        {/* <span className="khPhn">
          {rowData.createdOn === "" ? "-" : "( " + rowData.createdOn + " )"}
        </span> */}
      </React.Fragment>
    );
  }

  updatedByBodyTemplate(rowData) {
    const src = rowData.updatedByphoto;
    return (
      <React.Fragment>
        <div className="ellipsis">
          <Tippy
            placement="right-start"
            content={
              <img
                alt=""
                src={"data:image/png;base64," + src}
                onError={(e) => (e.target.src = test)}
                width="110"
                height="110"
              />
            }
          >
            <img
              alt={rowData.lmodByName}
              src={"data:image/png;base64," + src}
              onError={(e) => (e.target.src = test)}
              width="32"
              style={{ verticalAlign: "middle", borderRadius: "2rem" }}
            />
          </Tippy>
          <span className="khName" title={rowData.lmodByName}>
            {rowData.lmodByName}
          </span>
        </div>
        <span className="khPhn">
          {rowData.lmodOn === "" ? "-" : "" + rowData.lmodOn + ""}
        </span>
      </React.Fragment>
    );
  }

  actionBodyTemplate(rowData) {
    return (
      <React.Fragment>
        {rowData.statusID != 7 ? (
          <div>
            {rowData.showApproval === 1 ? (
              <>
              <Button
                title="Approve"
                icon="pi pi-thumbs-up"
                className="p-button-rounded p-button-approve mr-1 mb-1"
                onClick={(event) =>
                  this.openconfirmstatuschange(event, rowData, "a")
                }
              />
               <Button
                title="Reject"
                icon="pi pi-thumbs-down"
                className="p-button-rounded p-button-reject mr-1 mb-1"
                onClick={(event) =>
                  this.openconfirmstatuschange(event, rowData, "r")
                }
              />
              </>
            ) : null}
            <Button
              title="Comments"
              icon="pi pi-comments"
              className="p-button-rounded p-button-comments mr-1 mb-1"
              onClick={() => this.opencommenthistory(rowData.ticketID, rowData)}
            />
            <Button
              title="View/Edit Ticket"
              icon="pi pi-eye"
              className="p-button-rounded mr-1 mb-1"
              onClick={(event) => this.openEditTicket(event, rowData)}
            />
            <Button
              title="Delete"
              icon="pi pi-trash"
              className="p-button-rounded p-button-delete mb-1"
              onClick={() => this.confirmDelete(rowData)}
            />
          </div>
        ) : (
          <div>
            <Button
              title="Comments"
              icon="pi pi-comments"
              className="p-button-rounded p-button-comments mr-1 mb-1"
              onClick={(event) =>
                this.opencommenthistory(rowData.ticketID, rowData)
              }
            />
            <Button
              title="View Ticket"
              icon="pi pi-eye"
              className="p-button-rounded mr-1 mb-1"
              onClick={(event) => this.openEditTicket(event, rowData)}
            />
          </div>
        )}
      </React.Fragment>
    );
  }

  approveTicket(event, statusID, rowData) {
    event.preventDefault();
    this.setState({ loading: true });
    const Param = {
      TicketID: rowData.ticketID,
      ID: this.state.isApprove !== "r"?statusID:7,
      SearchKey: "Rejection Reason : "+ this.state.comments,
    };
    axios
      .post("/Ticket/ChangeTicketStatus", Param, config)
      .then((res) => {
        //const dataList = res.data;
        if (res.data.result === 1) {
          const Param2 = {
            SearchKey: this.state.ticketlistfilter,
          };
          axios
            .post("/Ticket/GetTicketList", Param2, config)
            .then((res) => {
              //const dataList = res.data;
              this.setState({
                ticketList: res.data.result.ticketList,
                headerdata: res.data.result.headerdata,
                isApprove: "",
                editrowdata: {},
                showstatuscommentDialog: false,
                comments: "",
                loading: false,
                approvalstatusid: 3,
              });
            })
            .catch((err) => {
              toast.error("Error in accessing data");
              this.setState({ loading: false });
            });
          toast.success("Status updated successfully");
        } else if (res.data.result === 2) {
          toast.error("Same status selected");
          this.setState({ loading: false });
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  confirmDelete(rowData) {
    this.setState({
      deleteticket: rowData,
      showdeleteDialog: true,
    });
  }

  deleteTicket() {
    this.setState({ loading: true });
    const Param = {
      ID: this.state.deleteticket.ticketID,
    };
    axios
      .post("/Ticket/DeleteTicket", Param, config)
      .then((res) => {
        //const dataList = res.data;
        if (res.data.result === 1) {
          // let TicketList = this.state.ticketList.filter(
          //   (val) => val.ticketID !== this.state.deleteticket.ticketID
          // );
          const Param2 = {
            SearchKey: this.state.ticketlistfilter,
          };
          axios
            .post("/Ticket/GetTicketList", Param2, config)
            .then((res) => {
              //const dataList = res.data;
              this.setState({
                ticketList: res.data.result.ticketList,
                headerdata: res.data.result.headerdata,
                loading: false,
              });
            })
            .catch((err) => {
              toast.error("Error in accessing data");
              this.setState({ loading: false });
            });
          this.setState({
            //ticketList: TicketList,
            showdeleteDialog: false,
            deleteticket: {},
          });
          toast.success("Ticket deleted successfully");
        } else {
          toast.error("Ticket not deleted");
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    //this.toast.show({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
  }

  onIndexTemplate(data, props) {
    return <React.Fragment>{props.rowIndex + 1}</React.Fragment>;
  }

  reset() {
    this.setState({
      globalFilter: "",
      selectedRepresentatives: [],
      selectedStatus: [],
      selectedApp: [],
      selectedtype: [],
      totalFilteredValue: this.state.totalRecords,
    });

    this.dt.reset();
  }
  setFilters(e) {
    if (this.dt) {
      let filteredData = this.dt.processData();

      if (filteredData && filteredData.length !== this.state.totalFilteredValue)
        this.setState({
          totalFilteredValue: filteredData ? filteredData.length : 0,
        });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.dt) {
      let filteredData = this.dt.processData();

      if (filteredData && filteredData.length !== this.state.totalFilteredValue)
        this.setState({
          totalFilteredValue: filteredData ? filteredData.length : 0,
        });
    }
  }

  CloseNav = () => {
    if (
      document.getElementsByClassName("navbar-toggler")[0].className !==
      "navbar-toggler collapsed"
    ) {
      document.querySelector(".navbar-toggler").click();
    }
  };

  ApplicationSelectChange = (event) => {
    this.setState({ applicationID: parseInt(event.target.value) });
  };

  MazarSelectChange = (event) => {
    const Param2 = {
      ID: parseInt(event.target.value),
    };
    axios
      .post("/Ticket/GetMazarDetailsForNewTicket", Param2, config)
      .then((res) => {
        //const dataList = res.data;
        let TempData = this.state.editTicketData;
        TempData.zonalCoMob = res.data.result.zonalCoMob;
        TempData.zonalCoName = res.data.result.zonalCoName;
        TempData.zonalCoPhoto = res.data.result.zonalCoPhoto;
        TempData.mazarCoMob = res.data.result.mazarCoMob;
        TempData.mazarCoName = res.data.result.mazarCoName;
        TempData.mazarCoPhoto = res.data.result.mazarCoPhoto;
        TempData.mazarID = res.data.result.mazarID;
        TempData.mazarName = res.data.result.mazarName;

        this.setState({
          basicData: res.data.result,
          editTicketData: TempData,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
    this.setState({ mazarListID: parseInt(event.target.value) });
  };

  TicketTypeSelectChange = (event) => {
    this.setState({ ticketTypeID: parseInt(event.target.value) });
  };

  ticketTitleChange = (event) => {
    this.setState({ tickeTitle: event.target.value });
  };

  ticketDescriptionChange = (event) => {
    this.setState({ ticketDescription: event.target.value });
  };

  commentsChange = (event) => {
    this.setState({ comments: event.target.value });
  };

  onUpload(event) {
    this.setState({ fileList: event.files });
    //toast.success("Files uploaded and ready to save");
  }

  AddTicket() {
    if (this.state.tickeTitle === "") {
      toast.error("Ticket subject required");
    } else if (
      this.fileUploaderRef.state.files.length > 0 &&
      this.fileUploaderRef.state.files.length !== this.state.fileList.length
    ) {
      toast.warning("Please click Upload before saving");
    } else {
      const formData = new FormData();
      for (var i = 0; i < this.state.fileList.length; i++) {
        formData.append("formFile", this.state.fileList[i]);
      }
      //formData.append("formFile",event.files);
      //formData.append("fileName",event.files[0].name);

      const Param = {
        ticketTitle: this.state.tickeTitle,
        ticketDescription: this.state.ticketDescription,
        applicationID: this.state.applicationID,
        ticketTypeID: this.state.ticketTypeID,
        mazarID: this.state.mazarListID,
      };
      formData.append("metadata", JSON.stringify(Param));
      axios
        .post("/Ticket/AddImage", formData, config)
        .then((res) => {
          if (res.data.dataStatus === 1) {
            //this.setState({ mazarlist: mazarlist });
            toast.success("Data added successfully");
            this.setState({
              tickeTitle: "",
              ticketDescription: "",
              fileList: [],
              applicationID: 1,
              ticketTypeID: 1,
              mazarListID: 0,
            });
            const Param2 = {
              SearchKey: this.state.ticketlistfilter,
            };
            axios
              .post("/Ticket/GetTicketList", Param2, config)
              .then((res) => {
                //const dataList = res.data;
                this.setState({
                  ticketList: res.data.result.ticketList,
                  headerdata: res.data.result.headerdata,
                  loading: false,
                });
              })
              .catch((err) => {
                toast.error("Error in accessing data");
                this.setState({ loading: false });
              });
          } else if (res.data.dataStatus !== 1 && res.data.fileStatus === -1) {
            toast.error(res.data.filemsg);
          } else if (res.data.dataStatus !== 1) {
            toast.error("Error in accessing data");
          }
          if (res.data.fileStatus === 1) {
            //this.setState({ mazarlist: mazarlist });
            toast.success("File(s) saved successfully");
          } else {
            toast.error(res.data.filemsg);
          }
          this.setState({ showAddPopup: false });
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
      this.fileUploaderRef.clear();
    }
  }

  EditTicket() {
    if (this.state.tickeTitle === "") {
      toast.error("Ticket subject required");
    }
    // else if (
    //   this.fileUploaderRef.state.files.length > 0 &&
    //   this.fileUploaderRef.state.files.length !== this.state.fileList.length
    // ) {
    //   toast.warning("Please click Upload before saving");
    // }
    else {
      const formData = new FormData();
      for (var i = 0; i < this.state.fileList.length; i++) {
        formData.append("formFile", this.state.fileList[i]);
      }
      //formData.append("formFile",event.files);
      //formData.append("fileName",event.files[0].name);

      const Param = {
        ticketTitle: this.state.tickeTitle,
        ticketDescription: this.state.ticketDescription,
        applicationID: this.state.applicationID,
        ticketTypeID: this.state.ticketTypeID,
        ticketID: this.state.editTicketData.ticketID,
        mazarID: this.state.mazarListID,
      };
      formData.append("metadata", JSON.stringify(Param));
      axios
        .post("/Ticket/EditTicket", formData, config)
        .then((res) => {
          if (res.data.dataStatus === 1) {
            //this.setState({ mazarlist: mazarlist });
            toast.success("Data added successfully");
            this.setState({
              tickeTitle: "",
              ticketDescription: "",
              fileList: [],
              applicationID: 1,
              ticketTypeID: 1,
              mazarListID: 0,
              editTicketData: {},
            });
            const Param2 = {
              SearchKey: this.state.ticketlistfilter,
            };
            axios
              .post("/Ticket/GetTicketList", Param2, config)
              .then((res) => {
                //const dataList = res.data;
                this.setState({
                  ticketList: res.data.result.ticketList,
                  headerdata: res.data.result.headerdata,
                  loading: false,
                });
              })
              .catch((err) => {
                toast.error("Error in accessing data");
                this.setState({ loading: false });
              });
          } else if (res.data.dataStatus !== 1 && res.data.fileStatus === -1) {
            toast.error(res.data.filemsg);
          } else if (res.data.dataStatus !== 1) {
            toast.error("Error in accessing data");
          }
          if (res.data.fileStatus === 1) {
            //this.setState({ mazarlist: mazarlist });
            toast.success("File(s) saved successfully");
          } else {
            toast.error(res.data.filemsg);
          }
          this.setState({ showEditPopup: false });
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
      this.fileUploaderRef.clear();
    }
  }

  EditCommentEnableHandler(event, item) {
    this.setState({ editCommentEnable: true, comments: item.comment });
  }

  UpdateComment(event, item) {
    const Param = {
      ID: parseInt(item.sthid),
      SearchKey: this.state.comments,
    };
    axios
      .post("/Ticket/UpdateTicketComments", Param, config)
      .then((res) => {
        //const dataList = res.data;
        if (res.data.result === 1) {
          const tempindex = this.state.tickethistoryevents.findIndex(
            (x) => x.sthid === item.sthid
          );
          let templist = [];
          if (tempindex !== -1) {
            item.comment = this.state.comments;
            templist = this.state.tickethistoryevents;
            templist[tempindex] = item;
          }

          this.setState({
            comments: "",
            editCommentEnable: false,
            tickethistoryevents: templist,
            loading: false,
          });
          toast.success("Data updated successfully");
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  deleteFile = (items) => {
    const Param = {
      ID: items.fileID,
    };
    axios
      .post("/Ticket/DeleteFile", Param, config)
      .then((res) => {
        //const dataList = res.data;
        //let TicketList = this.state.ticketList.filter(val => val.ticketID !== this.state.deleteticket.ticketID);
        if (res.data.result === 1) {
          let TempfileList = this.state.editTicketData.filelist;
          const fileIndex = TempfileList.findIndex(
            (x) => x.fileID === items.fileID
          );
          if (fileIndex > -1) {
            TempfileList.splice(fileIndex, 1);
          }
          let EditRow = this.state.editTicketData;
          EditRow.filelist = TempfileList;
          let rowDataIndex = this.state.ticketList.findIndex(
            (x) => x.ticketID === this.state.editTicketData.ticketID
          );
          let TempTicketList = this.state.ticketList;
          TempTicketList[rowDataIndex] = EditRow;
          this.setState({ ticketList: TempTicketList });
          toast.success("File deleted successfully");
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  };

  downloadFile = (items) => {
    const filename = items.filename;
    const Param = {
      ID: items.ticketID,
      SearchKey: filename,
    };
    axios
      .post("/Ticket/download", Param, {
        headers: { Authorization: `Bearer ${localStorage.token}` },
        responseType: "blob", //arraybuffer
      })
      .then((res) => {
        let blob = new Blob([res.data], { type: "octet/stream" });
        let a = document.createElement("a");
        let url = window.URL.createObjectURL(blob);
        a.href = url;
        a.download = filename;
        a.click();
        window.URL.revokeObjectURL(url);
        toast.success("File downloaded successfully");
      });
  };

  statusEditor(props) {
    statusListOpenedFor = props.rowData["ticketID"];
    return props.rowData["statusID"] != 7 ? (
      <Dropdown
        value={props.rowData["statusID"]}
        options={
          props.rowData["statusID"] === 1 || props.rowData["statusID"] === 2
            ? this.state.closeStatusList
            : this.state.statusListLoginWise
        }
        optionLabel="statusName"
        optionValue="statusID"
        onChange={
          (e) => this.openconfirmstatuschange(e.value, props.rowData, "") //props.rowData["statusID"]
        }
        style={{ width: "100%" }}
        placeholder="Select Status"
        itemTemplate={(option) => {
          return (
            <div className="p-multiselect-representative-option">
              <span
                className={classNames(
                  "customer-badge",
                  "status-" + option.statusID
                )}
              >
                {option.statusName}
              </span>
            </div>
          );
        }}
      />
    ) : (
      <div style={{ textAlign: "left" }}>
        <span
          className={classNames(
            "customer-badge",
            "status-" + props.rowData["statusID"]
          )}
        >
          {props.rowData["statusName"]}
        </span>
      </div>
      // <Dropdown
      //   value={props.rowData["statusID"]}
      //   // options={
      //   //   props.rowData["statusID"] === 1 || props.rowData["statusID"] === 2
      //   //     ? this.state.closeStatusList
      //   //     : this.state.statusListLoginWise
      //   // }
      //   optionLabel="statusName"
      //   optionValue="statusID"
      //   // onChange={(e) =>
      //   //   this.onstatusEditorValueChange(e.value, props.rowData["statusID"])
      //   // }
      //   style={{ width: "100%" }}
      //   placeholder={props.rowData["statusName"]}

      //   // itemTemplate={(option) => {
      //   //   return (
      //   //     <div className="p-multiselect-representative-option">
      //   //       <span
      //   //         className={classNames(
      //   //           "customer-badge",
      //   //           "status-" + option.statusID
      //   //         )}
      //   //       >
      //   //         {option.statusName}
      //   //       </span>
      //   //     </div>
      //   //   );
      //   // }}
      // />
    );
  }

  onstatusEditorValueChange(event, value, statusid) {
    
    event.preventDefault();
    const ticketIDIndex = this.state.ticketList.findIndex(
      (x) => x.ticketID === statusListOpenedFor
    );
    let statusIDIndex = -1;

    if (statusid === 1 || statusid === 2) {
      statusIDIndex = this.state.closeStatusList.findIndex(
        (x) => x.statusID === value
      );
      statusid = this.state.closeStatusList[statusIDIndex]["statusID"];
    } else {
      statusIDIndex = this.state.ticketStatusList.findIndex(
        (x) => x.statusID === value
      );
      statusid = this.state.ticketStatusList[statusIDIndex]["statusID"];
    }

    const Param = {
      TicketID: statusListOpenedFor,
      ID: statusid,
      SearchKey: this.state.comments,
    };
    axios
      .post("/Ticket/ChangeTicketStatus", Param, config)
      .then((res) => {
        //const dataList = res.data;
        if (res.data.result === 1) {
          const Param2 = {
            SearchKey: this.state.ticketlistfilter,
          };
          axios
            .post("/Ticket/GetTicketList", Param2, config)
            .then((res) => {
              //const dataList = res.data;
              this.setState({
                ticketList: res.data.result.ticketList,
                headerdata: res.data.result.headerdata,
                editrowdata: {},
                showstatuscommentDialog: false,
                comments: "",
                loading: false,
              });
            })
            .catch((err) => {
              toast.error("Error in accessing data");
              this.setState({ loading: false });
            });
          toast.success("Status updated successfully");
        } else if (res.data.result === 2) {
          toast.error("Same status selected");
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  openconfirmstatuschange(value, rowData, isApprove) {
    
    this.setState({
      editrowdata: rowData,
      showstatuscommentDialog: true,
      newstatusid: value,
      isApprove: isApprove,
    });
  }

  render() {
    const header = this.renderHeader();
    const appFilter = this.renderAppFilter();
    const typeFilter = this.renderTypeFilter();
    const statusFilter = this.renderStatusFilter();

    const ticketFooter = (
      <React.Fragment>
        <div className="row">
          <div className="col-6">
            <Button
              label="Save"
              icon="pi pi-check"
              className="p-button-text ticketFooter"
              onClick={this.AddTicket}
            />
            <Button
              label="Cancel"
              icon="pi pi-times"
              className="p-button-text ticketFooter"
              onClick={this.hideDialog}
            />
          </div>
        </div>
      </React.Fragment>
    );

    const editticketFooter = (
      <React.Fragment>
        <div className="row">
          <div className="col-6">
            <Button
              label="Save"
              icon="pi pi-check"
              className="p-button-text ticketFooter"
              onClick={this.EditTicket}
            />
            <Button
              label="Cancel"
              icon="pi pi-times"
              className="p-button-text ticketFooter"
              onClick={this.hideEditDialog}
            />
          </div>
        </div>
      </React.Fragment>
    );

    const deleteFooter = (
      <React.Fragment>
        <Button
          label="Yes"
          icon="pi pi-check"
          className="p-button-text ticketFooter"
          onClick={this.deleteTicket}
        />
        <Button
          label="No"
          icon="pi pi-times"
          className="p-button-text ticketFooter"
          onClick={this.hideDeleteDialog}
        />
      </React.Fragment>
    );

    const editstatusFooter = (
      <React.Fragment>
        <Button
          label="Yes"
          icon="pi pi-check"
          className="p-button-text ticketFooter"
          onClick={
            this.state.isApprove === "a" || this.state.isApprove === "r"
              ? (event) =>
                  this.approveTicket(
                    event,
                    this.state.approvalstatusid,
                    this.state.editrowdata
                  )
              : (event) =>
                  this.onstatusEditorValueChange(
                    event,
                    this.state.newstatusid,
                    this.state.editrowdata["statusID"]
                  )
          }
        />
        <Button
          label="No"
          icon="pi pi-times"
          className="p-button-text ticketFooter"
          onClick={this.hidestatuscommentDialog}
        />
      </React.Fragment>
    );

    const ticketHistoryHeader = (
      <React.Fragment>
        {this.state.tickethistorydata.length > 0 ? (
          <h5 className="ml-1 mt-1">
            {this.state.tickethistorydata[0].ticketNumber} :-{" "}
            {this.state.tickethistorydata[0].title}
          </h5>
        ) : null}
      </React.Fragment>
    );

    const customizedMarker = (item) => {
      return (
        <span>
          {item.rowno === 0 ? (
            <Button
              icon="pi pi-ticket"
              className="p-button-rounded p-button-edit noHover"
            />
          ) : (
            <Tippy
              placement="right-start"
              content={
                <img
                  alt=""
                  src={"data:image/png;base64," + item.image}
                  onError={(e) => (e.target.src = test)}
                  width="110"
                  height="110"
                />
              }
            >
              <img
                alt=""
                src={"data:image/png;base64," + item.image}
                onError={(e) => (e.target.src = test)}
                width="32"
                style={{ verticalAlign: "middle", borderRadius: "2rem" }}
              />
            </Tippy>
          )}
        </span>

        // <span
        //   className="custom-marker p-shadow-2"
        //   style={{ backgroundColor: item.color }}
        // >
        //   <i className={item.icon}></i>
        // </span>
      );
    };

    const customizedContent = (item) => {
      return (
        <>
          {item.rowno === 0 ? null : (
            <div className="mt-2 mb-1">
              Status Changed By : <b>{item.itsName}</b> to
            </div>
          )}
          <div className="p-card p-component">
            <div className="p-card-body">
              <div
                className={classNames(
                  "p-card-title",
                  "ticketHistoryStatus",
                  "customer-badge",
                  "status-" + item.statusID
                )}
              >
                {item.rowno === 0
                  ? item.status
                  : item.rowno + ". " + item.status}
              </div>
              {/* <div class="p-card-title ticketHistoryStatus">{item.status}</div> */}
              <div className="p-card-subtitle">{item.date}</div>
              {item.rowno === 0 ? (
                <div className="p-card-content">
                  <div className=" mb-2">
                    <b>Mazar :</b>
                    <span className="khName ml-1" title={item.mazarName}>
                      {item.mazarName}
                    </span>
                  </div>
                  <div className=" mb-2">
                    <b>Application :</b>
                    <span className="khName ml-1" title={item.applicationName}>
                      {item.applicationName}
                    </span>
                  </div>
                  <div className=" mb-2">
                    <b>Ticket Type :</b>
                    <span className="khName ml-1" title={item.ticketType}>
                      {item.ticketType}
                    </span>
                  </div>
                  <div className="">
                    <b>Ticket Raised By :</b>
                    <Tippy
                      placement="right-start"
                      content={
                        <img
                          alt=""
                          src={"data:image/png;base64," + item.image}
                          onError={(e) => (e.target.src = test)}
                          width="110"
                          height="110"
                        />
                      }
                    >
                      <img
                        alt={item.itsName}
                        src={"data:image/png;base64," + item.image}
                        onError={(e) => (e.target.src = test)}
                        width="32"
                        className="ml-1 mr-1 mb-1"
                        style={{
                          verticalAlign: "middle",
                          borderRadius: "2rem",
                        }}
                      />
                    </Tippy>
                    <span className="khName" title={item.itsName}>
                      {item.itsName}
                    </span>
                  </div>
                  <div className="">
                    <b>Zonal Co :</b>
                    <Tippy
                      placement="right-start"
                      content={
                        <img
                          alt=""
                          src={"data:image/png;base64," + item.zonalcophoto}
                          onError={(e) => (e.target.src = test)}
                          width="110"
                          height="110"
                        />
                      }
                    >
                      <img
                        alt={item.zonalconame}
                        src={"data:image/png;base64," + item.zonalcophoto}
                        onError={(e) => (e.target.src = test)}
                        width="32"
                        className="ml-1 mr-1"
                        style={{
                          verticalAlign: "middle",
                          borderRadius: "2rem",
                        }}
                      />
                    </Tippy>
                    <span className="khName" title={item.zonalconame}>
                      {item.zonalconame}
                    </span>
                  </div>
                  {item.filelist !== undefined && item.filelist.length > 0
                    ?<><div><b>Files :</b></div> {item.filelist.map((items) => (
                        <div className="p-fileupload-row mt-1">
                          <div>{items.filename}</div>
                          <div>
                            <Button
                              title="Download"
                              icon="pi pi-download"
                              className="p-button-rounded p-button-edit mr-1"
                              onClick={() => this.downloadFile(items)}
                            />
                          </div>
                        </div>
                      ))}</>
                    : null}
                </div>
              ) : (
                <div className="p-card-content">
                  {item.comment === "" ? null : (
                    <>
                      {" "}
                      <h5 style={{ textAlign: "start" }}>
                        Comments{" "}
                        {item.iscommenteditable === 1 ? (
                          // <span title="Edit" style={{cursor:"pointer"}} className="p-row-editor-init-icon pi pi-fw pi-pencil p-clickable mt-1"></span>
                          <Button
                            title="Edit"
                            icon="pi pi-pencil"
                            className="p-button-rounded p-button-edit mr-1 mb-1"
                            style={{ float: "left" }}
                            onClick={(event) =>
                              this.EditCommentEnableHandler(event, item)
                            }
                          />
                        ) : null}
                      </h5>
                      <textarea
                        value={
                          this.state.editCommentEnable
                            ? this.state.comments
                            : item.comment
                        }
                        disabled={
                          item.iscommenteditable === 1 &&
                          this.state.editCommentEnable
                            ? false
                            : true
                        }
                        className="textareaTicketHistory textarea"
                        onChange={(event) => this.commentsChange(event)}
                      />
                      {item.iscommenteditable === 1 &&
                      this.state.editCommentEnable ? (
                        <Button
                          label="Save"
                          icon="pi pi-check"
                          className="p-button-text ticketFooter"
                          onClick={(event) => this.UpdateComment(event, item)}
                        />
                      ) : null}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      );
    };

    // const customizedoppositeContent = (item) => {
    //   return (
    //     <div className="mt-2">{item.itsName}</div>
    //   );
    // };

    return (
      <section onClick={() => this.CloseNav()} className="middleContainer">
        {this.state.loading === true ? <Spinner /> : null}
        <div className="onlieStatusPageContainer samplesize">
          <div className="container-fluid h-100">
            <div className="row h-100">
              <div className="col-12 h-100">
                {/* <div className=""> */}
                <div id="listheight" className="datatable-doc-demo">
                  <div className="card">
                    <DataTable
                      ref={(el) => (this.dt = el)}
                      value={this.state.ticketList}
                      scrollable
                      scrollHeight={pheight}
                      onValueChange={() => this.setFilters()}
                      header={header}
                      className="p-datatable-customers p-datatable-striped p-datatable-sm"
                      dataKey="id"
                      rowHover
                      globalFilter={this.state.globalFilter}
                      paginator
                      rows={50}
                      emptyMessage="No data found"
                      currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
                      paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                      rowsPerPageOptions={[
                        10,
                        25,
                        50,
                        this.state.ticketList.length > 50
                          ? this.state.ticketList.length
                          : 100,
                      ]}
                    >
                      <Column
                        body={this.onIndexTemplate}
                        headerStyle={{ width: "3em", textAlign: "center" }}
                        bodyStyle={{
                          textAlign: "center",
                          overflow: "visible",
                        }}
                      />
                      <Column
                        field="ticketNumber"
                        header="Ticket"
                        headerStyle={{ width: "7em" }}
                        body={this.ticketNoBodyTemplate}
                        sortable
                        filter
                        filterMatchMode="contains"
                        filterPlaceholder=""
                      />
                      <Column
                        field="title"
                        header="Title"
                        body={this.ticketTitleBodyTemplate}
                        sortable
                        filter
                        filterMatchMode="contains"
                        filterPlaceholder=""
                      />

                      <Column
                        sortField="applicationName"
                        filterField="applicationName"
                        header="Application"
                        bodyStyle={{
                          textAlign: "center",
                          overflow: "visible",
                        }}
                        body={this.applicationBodyTemplate}
                        sortable
                        filter
                        filterElement={appFilter}
                        filterMatchMode="contains"
                      />

                      <Column
                        sortField="ticketType"
                        filterField="ticketType"
                        header="Ticket Type"
                        bodyStyle={{
                          textAlign: "center",
                          overflow: "visible",
                        }}
                        body={this.typeBodyTemplate}
                        sortable
                        filter
                        filterElement={typeFilter}
                        filterMatchMode="contains"
                      />

                      <Column
                        sortField="statusName"
                        filterField="statusName"
                        header="Ticket Status"
                        bodyStyle={{
                          textAlign: "center",
                          overflow: "visible",
                          cursor: "pointer",
                        }}
                        body={this.statusBodyTemplate}
                        editor={(props) => this.statusEditor(props)}
                        sortable
                        filter
                        filterElement={statusFilter}
                        filterMatchMode="contains"
                      />

                      <Column
                        field="mazarName"
                        header="Mazar"
                        body={this.mazarBodyTemplate}
                        sortable
                        filter
                        filterMatchMode="contains"
                        filterPlaceholder="Search by Mazar"
                      />

                      <Column
                        sortField="createdByName"
                        filterField="createdByName"
                        header="Raised By"
                        body={this.raisedByBodyTemplate}
                        sortable
                        filter
                        filterMatchMode="contains"
                        filterPlaceholder="Search by Name"
                      />

                      <Column
                        sortField="zonalCoName"
                        filterField="zonalCoName"
                        header="Zonal Co"
                        body={this.zonalCoByBodyTemplate}
                        sortable
                        filter
                        filterMatchMode="contains"
                        filterPlaceholder="Search by Name"
                      />

                      <Column
                        sortField="lmodByName"
                        filterField="lmodByName"
                        header="Last Updated By"
                        body={this.updatedByBodyTemplate}
                        sortable
                        filter
                        filterMatchMode="contains"
                        filterPlaceholder="Search by Name"
                      />

                      <Column
                        bodyStyle={{
                          textAlign: "center",
                          overflow: "visible",
                        }}
                        body={this.actionBodyTemplate}
                      />
                    </DataTable>
                  </div>
                  <Dialog
                    visible={this.state.showAddPopup}
                    style={{ width: "70%" }}
                    header="Raise New Ticket"
                    modal
                    className="p-fluid"
                    footer={ticketFooter}
                    onHide={this.hideDialog}
                    dismissableMask={true}
                  >
                    <div className="row ml-1">
                      <div className="col-6">
                        <div className="form-row">
                          {this.state.mazarlist.length > 0 ? (
                            <div className="form-group col-md-3">
                              <label className="formFont">Mazar</label>
                              <select
                                className="form-control inputBorder"
                                value={this.state.mazarListID}
                                onChange={(event) =>
                                  this.MazarSelectChange(event)
                                }
                              >
                                {this.state.mazarlist.map((items) => (
                                  <option
                                    key={items.mazarID}
                                    value={items.mazarID}
                                  >
                                    {items.mazarName}
                                  </option>
                                ))}
                              </select>
                            </div>
                          ) : null}
                          <div className="form-group col-md-6">
                            <label className="formFont">Application</label>
                            <select
                              className="form-control inputBorder"
                              value={this.state.applicationID}
                              onChange={(event) =>
                                this.ApplicationSelectChange(event)
                              }
                            >
                              {this.state.applicationList.map((items) => (
                                <option
                                  key={items.applicationID}
                                  value={items.applicationID}
                                >
                                  {items.applicationName}
                                </option>
                              ))}
                            </select>
                          </div>
                          {/* {JSON.parse(localStorage.getItem("role")).findIndex(
                              (x) => x.roleName === "Khidmatguzar"
                            ) === -1 ? ( */}
                          <div className="form-group col-md-3">
                            <label className="formFont">Ticket Type</label>
                            <select
                              className="form-control inputBorder"
                              value={this.state.ticketTypeID}
                              onChange={(event) =>
                                this.TicketTypeSelectChange(event)
                              }
                            >
                              {this.state.ticketTypeList.map((items) => (
                                <option
                                  key={items.ticketTypeID}
                                  value={items.ticketTypeID}
                                >
                                  {items.ticketType}
                                </option>
                              ))}
                            </select>
                          </div>
                          {/* ) : null} */}
                        </div>
                        <div className="form-row mt-2">
                          <div className="form-group col-md-10">
                            <label className="formFont">
                              Ticket Title
                              <span style={{ color: "red" }}>*</span>
                            </label>
                            <input
                              value={this.state.tickeTitle}
                              //disabled
                              autoFocus
                              type="text"
                              className="form-control inputBorder"
                              //id
                              placeholder=""
                              onChange={(event) =>
                                this.ticketTitleChange(event)
                              }
                            />
                          </div>
                        </div>
                        <div className="form-row mt-2">
                          <div className="form-group col-md-12">
                            <label className="formFont">Description</label>
                            <textarea
                              value={this.state.ticketDescription}
                              //disabled
                              //type="text"
                              className="form-control inputBorder textarea"
                              //id
                              placeholder=""
                              onChange={(event) =>
                                this.ticketDescriptionChange(event)
                              }
                            />
                          </div>
                        </div>
                        <div className="form-row mt-2">
                          <div className="form-group col-md-12">
                            <FileUpload
                              name="demo[]"
                              //mode="basic"
                              auto
                              url="./upload"
                              customUpload
                              uploadHandler={this.onUpload}
                              //onUpload={this.onUpload}
                              multiple
                              accept=".gif, .jpg, .png, .jpeg, .msg"
                              maxFileSize={5000000}
                              emptyTemplate={
                                <p className="p-m-0">
                                  Drag and drop files here to upload.
                                </p>
                              }
                              ref={(el) => (this.fileUploaderRef = el)}
                              //ref={ref => { this.fileUploaderRef = ref}}
                              // chooseOptions={chooseOptions}
                              // uploadOptions={uploadOptions}
                              // cancelOptions={cancelOptions}
                            />
                          </div>
                        </div>
                        <div> (.png, .jpg, .jpeg, .pdf, .msg only)</div>
                      </div>
                      <div className="col-6 borderL">
                        <div className="form-row">
                          <div className="form-group col-md-12">
                            {this.state.basicData.mazarID === 0 ? null : (
                              <div className="formFont">Mazar</div>
                            )}
                            <div
                              className="divAlignCenter"
                              title={this.state.basicData.mazarName}
                            >
                              {this.state.basicData.mazarID === 0
                                ? "Badri Mahal"
                                : this.state.basicData.mazarName}
                            </div>
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group col-md-12 mb-5"></div>
                        </div>
                        <div className="form-row">
                          <div className="form-group col-md-12">
                            <div className="formFont">IT Coordinator</div>
                            {/* <div className="form-row"> */}
                            <div className="divAlignCenter">
                              <Tippy
                                placement="right-start"
                                content={
                                  <img
                                    alt=""
                                    src={
                                      "data:image/png;base64," +
                                      this.state.basicData.mazarCoPhoto
                                    }
                                    onError={(e) => (e.target.src = test)}
                                    width="110"
                                    height="110"
                                  />
                                }
                              >
                                <img
                                  alt={this.state.basicData.mazarCoName}
                                  src={
                                    "data:image/png;base64," +
                                    this.state.basicData.mazarCoPhoto
                                  }
                                  onError={(e) => (e.target.src = test)}
                                  width="32"
                                  style={{
                                    verticalAlign: "middle",
                                    borderRadius: "2rem",
                                  }}
                                />
                              </Tippy>
                            </div>
                            {/* <span> */}
                            <div
                              className="divAlignCenter"
                              title={this.state.basicData.mazarCoName}
                            >
                              {this.state.basicData.mazarCoName}
                            </div>
                            <div
                              className="divAlignCenter"
                              title={this.state.basicData.mazarCoMob}
                            >
                              {this.state.basicData.mazarCoMob}
                            </div>
                            {/* </span> */}
                            {/* </div> */}
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group col-md-12 mb-5"></div>
                        </div>
                        <div className="form-row">
                          <div className="form-group col-md-12">
                            <div className="formFont">Zonal Coordinator</div>
                            {/* <div className="form-row"> */}
                            <div className="divAlignCenter">
                              <Tippy
                                placement="right-start"
                                content={
                                  <img
                                    alt=""
                                    src={
                                      "data:image/png;base64," +
                                      this.state.basicData.zonalCoPhoto
                                    }
                                    onError={(e) => (e.target.src = test)}
                                    width="110"
                                    height="110"
                                  />
                                }
                              >
                                <img
                                  alt={this.state.basicData.zonalCoName}
                                  src={
                                    "data:image/png;base64," +
                                    this.state.basicData.zonalCoPhoto
                                  }
                                  onError={(e) => (e.target.src = test)}
                                  width="32"
                                  style={{
                                    verticalAlign: "middle",
                                    borderRadius: "2rem",
                                  }}
                                />
                              </Tippy>
                            </div>
                            {/* <span> */}
                            <div
                              className="divAlignCenter"
                              title={this.state.basicData.zonalCoName}
                            >
                              {this.state.basicData.zonalCoName}
                            </div>
                            <div
                              className="divAlignCenter"
                              title={this.state.basicData.zonalCoMob}
                            >
                              {this.state.basicData.zonalCoMob}
                            </div>
                            {/* </span> */}
                            {/* </div> */}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Dialog>
                  <Dialog
                    visible={this.state.showdeleteDialog}
                    style={{ width: "450px" }}
                    header="Confirm"
                    modal
                    footer={deleteFooter}
                    onHide={this.hideDeleteDialog}
                    dismissableMask={true}
                  >
                    <div className="confirmation-content">
                      {/* <i
                          className="pi pi-exclamation-triangle p-mr-3"
                          style={{ fontSize: "2rem" }}
                        /> */}
                      <span>
                        Are you sure you want to delete Ticket -{" "}
                        <b>{this.state.deleteticket.ticketNumber}</b>?
                      </span>
                      <div>
                        Title :- <b>{this.state.deleteticket.title}</b>
                      </div>
                    </div>
                  </Dialog>
                  <Dialog
                    visible={this.state.showstatuscommentDialog}
                    style={{ width: "450px" }}
                    header="Confirm"
                    modal
                    footer={editstatusFooter}
                    onHide={this.hidestatuscommentDialog}
                    dismissableMask={true}
                  >
                    <div className="confirmation-content">
                      {/* <i
                          className="pi pi-exclamation-triangle p-mr-3"
                          style={{ fontSize: "2rem" }}
                        /> */}
                        {this.state.isApprove === "a"?
                         <span>
                         Are you sure you want to <b>Approve</b> Ticket -{" "}
                         <b>{this.state.editrowdata.ticketNumber}</b>?
                       </span>
                       :
                       this.state.isApprove === "r"?
                         <span>
                         Are you sure you want to <b>Reject</b> Ticket -{" "}
                         <b>{this.state.editrowdata.ticketNumber}</b>?
                       </span>
                       :
                       <span>
                         Are you sure you want to <b>change status</b> of Ticket -{" "}
                         <b>{this.state.editrowdata.ticketNumber}</b>?
                       </span>
                      } 
                      {/* <span>
                        Are you sure you want to change status of Ticket -{" "}
                        <b>{this.state.editrowdata.ticketNumber}</b>?
                      </span> */}
                      <div className="mt-1">
                        Title :- <b>{this.state.editrowdata.title}</b>
                      </div>
                      {this.state.editrowdata.statusID === 2 && this.state.isApprove === "a" ? (
                        <>
                          <div className="mt-1">Change Status to :-</div>
                          <Dropdown
                            className="p-column-filter"
                            value={this.state.approvalstatusid}
                            options={this.state.ticketStatusListForApproval}
                            onChange={this.onStatusFilterChangeForApproval}
                            itemTemplate={this.statusItemTemplate}
                            placeholder="All"
                            optionLabel="statusName"
                            optionValue="statusID"
                          />
                        </>
                      ) : null}
                      <div>
                        <label className="formFont">Comments (Optional)</label>
                        <textarea
                          value={this.state.comments}
                          //disabled
                          //type="text"
                          className="form-control inputBorder textarea"
                          //id
                          placeholder=""
                          onChange={(event) => this.commentsChange(event)}
                        />
                      </div>
                    </div>
                  </Dialog>
                  <Dialog
                    visible={this.state.showEditPopup}
                    style={{ width: "70%" }}
                    header={
                      (this.state.editTicketData.statusID === 7
                        ? "Ticket : "
                        : "Edit Ticket : ") +
                      this.state.editTicketData.ticketNumber
                    }
                    modal
                    className="p-fluid"
                    footer={
                      this.state.editTicketData.statusID != undefined &&
                      this.state.editTicketData.statusID === 7
                        ? null
                        : editticketFooter
                    }
                    onHide={this.hideEditDialog}
                    dismissableMask={true}
                  >
                    <div className="row ml-1">
                      <div className="col-6">
                        <div className="form-row">
                          {this.state.mazarlist.length > 0 ? (
                            <div className="form-group col-md-3">
                              <label className="formFont">Mazar</label>
                              <select
                                className="form-control inputBorder"
                                value={this.state.mazarListID}
                                onChange={(event) =>
                                  this.MazarSelectChange(event)
                                }
                              >
                                {this.state.mazarlist.map((items) => (
                                  <option
                                    key={items.mazarID}
                                    value={items.mazarID}
                                  >
                                    {items.mazarName}
                                  </option>
                                ))}
                              </select>
                            </div>
                          ) : null}
                          <div className="form-group col-md-6">
                            <label className="formFont">Application</label>
                            <select
                              className="form-control inputBorder"
                              value={this.state.applicationID}
                              onChange={(event) =>
                                this.ApplicationSelectChange(event)
                              }
                            >
                              {this.state.applicationList.map((items) => (
                                <option
                                  key={items.applicationID}
                                  value={items.applicationID}
                                >
                                  {items.applicationName}
                                </option>
                              ))}
                            </select>
                          </div>
                          {/* {JSON.parse(localStorage.getItem("role")).findIndex(
                              (x) => x.roleName === "Khidmatguzar"
                            ) === -1 ? ( */}
                          <div className="form-group col-md-3">
                            <label className="formFont">Ticket Type</label>
                            <select
                              className="form-control inputBorder"
                              value={this.state.ticketTypeID}
                              onChange={(event) =>
                                this.TicketTypeSelectChange(event)
                              }
                            >
                              {this.state.ticketTypeList.map((items) => (
                                <option
                                  key={items.ticketTypeID}
                                  value={items.ticketTypeID}
                                >
                                  {items.ticketType}
                                </option>
                              ))}
                            </select>
                          </div>
                          {/* ) : null} */}
                        </div>
                        <div className="form-row mt-2">
                          <div className="form-group col-md-10">
                            <label className="formFont">
                              Ticket Title
                              <span style={{ color: "red" }}>*</span>
                            </label>
                            <input
                              value={this.state.tickeTitle}
                              //disabled
                              //autoFocus
                              type="text"
                              className="form-control inputBorder"
                              //id
                              placeholder=""
                              onChange={(event) =>
                                this.ticketTitleChange(event)
                              }
                            />
                          </div>
                        </div>
                        <div className="form-row mt-2">
                          <div className="form-group col-md-12">
                            <label className="formFont">Description</label>
                            <textarea
                              value={this.state.ticketDescription}
                              className="form-control inputBorder textarea"
                              placeholder=""
                              onChange={(event) =>
                                this.ticketDescriptionChange(event)
                              }
                            />
                          </div>
                        </div>
                        <div className="form-row mt-2">
                          <div className="form-group col-md-10">
                            <label className="formFont">
                              Files Uploaded
                              {/* <span style={{ color: "red" }}>*</span> */}
                            </label>
                            <div className="p-fileupload-files">
                              {this.state.editTicketData.filelist !=
                                undefined &&
                              this.state.editTicketData.filelist.length > 0
                                ? this.state.editTicketData.filelist.map(
                                    (items) => (
                                      <div className="p-fileupload-row mt-1">
                                        <div>{items.filename}</div>
                                        <div>
                                          <Button
                                            title="Download"
                                            icon="pi pi-download"
                                            className="p-button-rounded p-button-edit mr-1"
                                            onClick={() =>
                                              this.downloadFile(items)
                                            }
                                          />
                                          {this.state.editTicketData.statusID !=
                                          7 ? (
                                            <Button
                                              title="Delete"
                                              icon="pi pi-trash"
                                              className="p-button-rounded p-button-delete"
                                              onClick={() =>
                                                this.deleteFile(items)
                                              }
                                            />
                                          ) : null}
                                        </div>
                                      </div>
                                    )
                                  )
                                : null}
                            </div>
                            {/* <input
                                value={this.state.editTicketData.title}
                                //disabled
                                //autoFocus
                                type="text"
                                className="form-control inputBorder"
                                //id
                                placeholder=""
                                onChange={(event) =>
                                  this.ticketTitleChange(event)
                                }
                              /> */}
                          </div>
                        </div>
                        <div className="form-row mt-2">
                          <div className="form-group col-md-12">
                            <FileUpload
                              name="demo[]"
                              //mode="basic"
                              auto
                              url="./upload"
                              customUpload
                              uploadHandler={this.onUpload}
                              //onUpload={this.onUpload}
                              multiple
                              accept=".gif, .jpg, .png, .jpeg, .msg"
                              maxFileSize={5000000}
                              emptyTemplate={
                                <p className="p-m-0">
                                  Drag and drop files here to upload.
                                </p>
                              }
                              ref={(el) => (this.fileUploaderRef = el)}
                            />
                          </div>
                        </div>
                        <div> (.png, .jpg, .jpeg, .pdf, .msg only)</div>
                      </div>
                      <div className="col-6 borderL">
                        <div className="form-row">
                          <div className="form-group col-md-12">
                            {this.state.editTicketData.mazarName ===
                            "Badri Mahal" ? null : (
                              <div className="formFont">Mazar</div>
                            )}
                            <div
                              className="divAlignCenter"
                              title={this.state.editTicketData.mazarName}
                            >
                              {this.state.editTicketData.mazarName}
                            </div>
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group col-md-12 mb-5"></div>
                        </div>
                        <div className="form-row">
                          <div className="form-group col-md-12">
                            <div className="formFont">IT Coordinator</div>

                            <div className="divAlignCenter">
                              <Tippy
                                placement="right-start"
                                content={
                                  <img
                                    alt=""
                                    src={
                                      "data:image/png;base64," +
                                      this.state.editTicketData.mazarCoPhoto
                                    }
                                    onError={(e) => (e.target.src = test)}
                                    width="110"
                                    height="110"
                                  />
                                }
                              >
                                <img
                                  alt={this.state.editTicketData.mazarCoName}
                                  src={
                                    "data:image/png;base64," +
                                    this.state.editTicketData.mazarCoPhoto
                                  }
                                  onError={(e) => (e.target.src = test)}
                                  width="32"
                                  style={{
                                    verticalAlign: "middle",
                                    borderRadius: "2rem",
                                  }}
                                />
                              </Tippy>
                            </div>

                            <div
                              className="divAlignCenter"
                              title={this.state.editTicketData.mazarCoName}
                            >
                              {this.state.editTicketData.mazarCoName}
                            </div>
                            <div
                              className="divAlignCenter"
                              title={this.state.editTicketData.mazarCoMob}
                            >
                              {this.state.editTicketData.mazarCoMob}
                            </div>
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group col-md-12 mb-5"></div>
                        </div>
                        <div className="form-row">
                          <div className="form-group col-md-12">
                            <div className="formFont">Zonal Coordinator</div>

                            <div className="divAlignCenter">
                              <Tippy
                                placement="right-start"
                                content={
                                  <img
                                    alt=""
                                    src={
                                      "data:image/png;base64," +
                                      this.state.editTicketData.zonalCoPhoto
                                    }
                                    onError={(e) => (e.target.src = test)}
                                    width="110"
                                    height="110"
                                  />
                                }
                              >
                                <img
                                  alt={this.state.editTicketData.zonalCoName}
                                  src={
                                    "data:image/png;base64," +
                                    this.state.editTicketData.zonalCoPhoto
                                  }
                                  onError={(e) => (e.target.src = test)}
                                  width="32"
                                  style={{
                                    verticalAlign: "middle",
                                    borderRadius: "2rem",
                                  }}
                                />
                              </Tippy>
                            </div>

                            <div
                              className="divAlignCenter"
                              title={this.state.editTicketData.zonalCoName}
                            >
                              {this.state.editTicketData.zonalCoName}
                            </div>
                            <div
                              className="divAlignCenter"
                              title={this.state.editTicketData.zonalCoMob}
                            >
                              {this.state.editTicketData.zonalCoMob}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Dialog>
                  <Dialog
                    visible={this.state.showcommentDialog}
                    style={{ width: "70%" }}
                    header={ticketHistoryHeader}
                    modal
                    //footer={deleteFooter}
                    onHide={this.hidecommentDialog}
                    dismissableMask={true}
                  >
                    <div className="timeline-demo">
                      <div className="card">
                        <h5 className="mt-1"></h5>
                        <Timeline
                          value={this.state.tickethistoryevents}
                          align="alternate"
                          className="customized-timeline mb-2"
                          marker={customizedMarker}
                          content={customizedContent}
                          //opposite={customizedoppositeContent}
                        />
                        <h5 className="mb-1"></h5>
                      </div>
                    </div>
                  </Dialog>
                </div>
                {/* </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
export default TicketSupport;
