//import { CustomerService } from '../Datagrid/CustomerService';
import "primeicons/primeicons.css";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.css";
import "primeicons/primeicons.css";
import 'primeflex/primeflex.css';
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
import "./OnlineStatus.css";
const test = require("../../styles/img/user.png"); //require("./xuxuefeng.png")
const config = { headers: { Authorization: `Bearer ${localStorage.token}` } };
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

class OnlineStatus extends Component {
  constructor(props) {
    super(props);
    this.state = {
      mazarlist: [],
      selectedmazars: null,
      globalFilter: "",
      selectedRepresentatives: null,
      dateFilter: null,
      selectedStatus: null,
      regionalITCoordinatorList: [],
      statuses: [],
      rowsPerPageOptionsList: [],
      MazarWiseKhidmatguzarList: [],
      totalRecords: 0,
      totalFilteredValue: 0,
    };

    // this.representatives = [
    //     {name: "Amy Elsner", image: 'xuxuefeng.png'},
    //     {name: "Anna Fali", image: 'xuxuefeng.png'},
    //     {name: "Asiya Javayant", image: 'xuxuefeng.png'},
    //     {name: "Bernardo Dominic", image: 'xuxuefeng.png'},
    //     {name: "Elwin Sharvill", image: 'xuxuefeng.png'},
    //     {name: "Ioni Bowcher", image: 'xuxuefeng.png'},
    //     {name: "Ivan Magalhaes",image: 'xuxuefeng.png'},
    //     {name: "Onyama Limba", image: 'xuxuefeng.png'},
    //     {name: "Stephen Shaw", image: 'xuxuefeng.png'},
    //     {name: "XuXue Feng", image: 'xuxuefeng.png'}
    // ];

    // this.statuses = [
    //     'unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal'
    // ];

    // this.statuses = [
    //     { label: 'In Stock', value: 'INSTOCK' },
    //     { label: 'Low Stock', value: 'LOWSTOCK' },
    //     { label: 'Out of Stock', value: 'OUTOFSTOCK' }
    // ];

    //this.customerService = new CustomerService();

    //new body cells
    this.mazarBodyTemplate = this.mazarBodyTemplate.bind(this);
    this.mazarITBodyTemplate = this.mazarITBodyTemplate.bind(this);
    this.managerBodyTemplate = this.managerBodyTemplate.bind(this);
    this.regionalITBodyTemplate = this.regionalITBodyTemplate.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.exportExcel = this.exportExcel.bind(this);
    this.reset = this.reset.bind(this);

    //new filters
    this.onRegionalITFilterChange = this.onRegionalITFilterChange.bind(this);
    //body cells
    this.statusBodyTemplate = this.statusBodyTemplate.bind(this);
    //filters
    this.statusItemTemplate = this.statusItemTemplate.bind(this);
    this.onStatusFilterChange = this.onStatusFilterChange.bind(this);
  }

  componentDidMount() {
    //this.customerService.getCustomersLarge().then(data => this.setState({mazarlist: data}));
    axios
      .get("/OnlineStatus/GetOnlineStatus", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          mazarlist: dataList,
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/OnlineStatus/GetRegionalITCoordinatorList", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({ regionalITCoordinatorList: dataList });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
    axios
      .get("/OnlineStatus/GetStatusList", config)
      .then((res) => {
        let dataList = res.data.result;
        let TempList = [];
        for (let i in dataList) {
          TempList.push(dataList[i].mazarStatusName);
        }
        this.setState({ statuses: dataList });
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
        List of Mazars{" "}
        {"( " +
          this.state.totalFilteredValue +
          " of " +
          this.state.totalRecords +
          " )"}
        <Button
          type="button"
          label="Clear"
          className="p-button-outlined ml-2"
          icon="pi pi-filter-slash"
          onClick={this.reset}
        />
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
        </span>
      </div>
    );
  }

  exportExcel() {
    if (this.dt) {
      let filteredData = this.dt.processData();
      let TempList = [];
      for (let i in filteredData) {
        TempList.push({
          Sr: parseInt(i) + 1,
          Mazar: filteredData[i].mazarName,
          Manager: filteredData[i].managerName,
          "Manager Ph": filteredData[i].managerMobile,
          "Public Domain Access": filteredData[i].mazarITName,
          "Public Domain Access Ph": filteredData[i].mazarITMobile,
          "Zonal IT Co.": filteredData[i].regionalITName,
          "Zonal IT Co. Ph": filteredData[i].regionalITMobile,
          Version: filteredData[i].version,
          Status: filteredData[i].mazarStatusName,
          "Last Online At":
            filteredData[i].lastOnlineDate +
            "( " +
            filteredData[i].offlineSince +
            " back )",
          "ITS API": filteredData[i].onlineITSfetching,
        });
      }

      import("xlsx").then((xlsx) => {
        const worksheet = xlsx.utils.json_to_sheet(TempList);
        const workbook = { Sheets: { data: worksheet }, SheetNames: ["data"] };
        const excelBuffer = xlsx.write(workbook, {
          bookType: "xlsx",
          type: "array",
        });
        this.saveAsExcelFile(excelBuffer, "Mazar Online Status");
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

  mazarBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <span className="p-column-title">Name</span>
        <b>{rowData.mazarName}</b>
      </React.Fragment>
    );
  }

  versionBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <span className="p-column-title">Name</span>
        {rowData.version === "" ? "-" : rowData.version}
      </React.Fragment>
    );
  }
  lastOnlineDateBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Name</span> */}
        {rowData.lastOnlineDate !== "" ? (
          <>
            <div>{rowData.lastOnlineDate}</div>
            <div>{"( " + rowData.offlineSince + " back )"}</div>
          </>
        ) : (
          "-"
        )}
      </React.Fragment>
    );
  }

  statusBodyTemplate(rowData) {
    return (
      <React.Fragment>
        <span className="p-column-title">Status</span>
        <span
          title={rowData.mazarStatusName}
          className={classNames(
            "customer-badge",
            "status-" + rowData.mazarStatusID
          )}
        >
          {rowData.mazarStatusName === "" ? "-" : rowData.mazarStatusName}
        </span>
      </React.Fragment>
    );
  }

  onlineITSfetchingBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Name</span> */}
        <span
          className={
            rowData.onlineITSfetching === "NA"
              ? "customer-badge status-4"
              : "customer-badge status-new"
          }
        >
          {rowData.onlineITSfetching === "" ? "-" : rowData.onlineITSfetching}
        </span>
      </React.Fragment>
    );
  }

  managerBodyTemplate(rowData) {
    const src = rowData.managerPhoto;
    // try{
    // src = require("./"+rowData.representative.image);
    // }
    // catch(err){
    //     src=test;
    // }
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Representative12313</span> */}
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
            alt={rowData.managerName}
            src={"data:image/png;base64," + src}
            onError={(e) => (e.target.src = test)}
            width="32"
            style={{ verticalAlign: "middle", borderRadius: "2rem" }}
          />
        </Tippy>
        <span className="khName">{rowData.managerName}</span>
        <span className="khPhn">
          {rowData.managerMobile === ""
            ? "-"
            : "( " + rowData.managerMobile + " )"}
        </span>
      </React.Fragment>
    );
  }

  mazarITBodyTemplate(rowData) {
    const src = rowData.mazarITPhoto;

    return (
      <React.Fragment>
        {/* <span className="p-column-title">Representative12313</span> */}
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
            alt={rowData.mazarITName}
            src={"data:image/png;base64," + src}
            onError={(e) => (e.target.src = test)}
            width="32"
            style={{ verticalAlign: "middle", borderRadius: "2rem" }}
          />
        </Tippy>
        <span className="khName">{rowData.mazarITName}</span>
        <span className="khPhn">
          {rowData.mazarITMobile === ""
            ? "-"
            : "( " + rowData.mazarITMobile + " )"}{" "}
          {/* <span class="p-row-editor-init-icon pi pi-fw pi-pencil p-clickable"></span> */}
        </span>
      </React.Fragment>
    );
  }
  //// Regional IT
  regionalITBodyTemplate(rowData) {
    const src = rowData.regionalITPhoto;
    return (
      <React.Fragment>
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
            alt={rowData.regionalITName}
            src={"data:image/png;base64," + src}
            onError={(e) => (e.target.src = test)}
            width="32"
            style={{ verticalAlign: "middle", borderRadius: "2rem" }}
          />
        </Tippy>
        <span className="khName">{rowData.regionalITName}</span>
        <span className="khPhn">
          {rowData.regionalITMobile === ""
            ? "-"
            : "( " + rowData.regionalITMobile + " )"}
          <span className="p-row-editor-init-icon pi pi-fw pi-pencil p-clickable"></span>
        </span>
      </React.Fragment>
    );
  }

  renderRegionalITFilter() {
    return (
      <MultiSelect
        className="p-column-filter"
        value={this.state.selectedRepresentatives}
        options={this.state.regionalITCoordinatorList}
        onChange={this.onRegionalITFilterChange}
        itemTemplate={this.regionalITItemTemplate}
        placeholder="All"
        optionLabel="itsName"
        optionValue="itsName"
      />
    );
  }

  regionalITItemTemplate(option) {
    const src = option.photo;
    return (
      <div className="p-multiselect-representative-option">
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
            alt={option.itsName}
            src={"data:image/png;base64," + src}
            onError={(e) => (e.target.src = test)}
            width="32"
            style={{ verticalAlign: "middle", borderRadius: "2rem" }}
          />
        </Tippy>
        <span style={{ verticalAlign: "middle", marginLeft: ".5em" }}>
          {option.itsName}
        </span>
      </div>
    );
  }

  onRegionalITFilterChange(event) {
    this.dt.filter(event.value, "regionalITName", "in");
    this.setState({ selectedRepresentatives: event.value });
  }
  //// Regional IT END
  onIndexTemplate(data, props) {
    return <React.Fragment>{props.rowIndex + 1}</React.Fragment>;
  }

  renderStatusFilter() {
    return (
      // <Dropdown value={this.state.selectedStatus} options={this.state.statuses} onChange={this.onStatusFilterChange}
      //             itemTemplate={this.statusItemTemplate} showClear placeholder="Select a Status" optionLabel="mazarStatusName" optionValue="mazarStatusName" className="p-column-filter"/>

      <MultiSelect
        className="p-column-filter"
        value={this.state.selectedStatus}
        options={this.state.statuses}
        onChange={this.onStatusFilterChange}
        itemTemplate={this.statusItemTemplate}
        placeholder="All"
        optionLabel="mazarStatusName"
        optionValue="mazarStatusName"
      />
    );
  }

  statusItemTemplate(option) {
    return (
      <span
        className={classNames(
          "customer-badge",
          "status-" + option.mazarStatusID
        )}
      >
        {option.mazarStatusName}
      </span>
    );
  }

  onStatusFilterChange(event) {
    this.dt.filter(event.value, "mazarStatusName", "in");
    this.setState({ selectedStatus: event.value });
  }

  onEditorValueChange(value) {
    const mazarIndex = this.state.mazarlist.findIndex(
      (x) => x.mazarID === mazarITListOpenedFor
    );
    const mazarITIndex = this.state.MazarWiseKhidmatguzarList.findIndex(
      (x) => x.itsID === value
    );

    if (mazarIndex !== -1 && mazarITIndex !== -1) {
      let mazarlist = this.state.mazarlist;
      mazarlist[mazarIndex]["mazarITITS"] =
        this.state.MazarWiseKhidmatguzarList[mazarITIndex]["itsID"];
      mazarlist[mazarIndex]["mazarITName"] =
        this.state.MazarWiseKhidmatguzarList[mazarITIndex]["itsName"];
      mazarlist[mazarIndex]["mazarITMobile"] =
        this.state.MazarWiseKhidmatguzarList[mazarITIndex]["mobile"];
      mazarlist[mazarIndex]["mazarITPhoto"] =
        this.state.MazarWiseKhidmatguzarList[mazarITIndex]["photo"];

      const Param = {
        ID: mazarITListOpenedFor,
        ITSID: this.state.MazarWiseKhidmatguzarList[mazarITIndex]["itsID"],
        SearchKey: "Q",
      };
      axios
        .post("/OnlineStatus/UpdateMazarDetails", Param, config)
        .then((res) => {
          if (res.data.result === 1) {
            this.setState({ mazarlist: mazarlist });
            toast.success("Data updated successfully");
          }
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
    }
  }

  onregionalEditorValueChange(value) {
    const mazarIndex = this.state.mazarlist.findIndex(
      (x) => x.mazarID === regionalListOpenedFor
    );
    const regionalITIndex = this.state.regionalITCoordinatorList.findIndex(
      (x) => x.itsID === value
    );

    if (mazarIndex !== -1 && regionalITIndex !== -1) {
      let mazarlist = this.state.mazarlist;
      mazarlist[mazarIndex]["regionalITITSID"] =
        this.state.regionalITCoordinatorList[regionalITIndex]["itsID"];
      mazarlist[mazarIndex]["regionalITName"] =
        this.state.regionalITCoordinatorList[regionalITIndex]["itsName"];
      mazarlist[mazarIndex]["regionalITMobile"] =
        this.state.regionalITCoordinatorList[regionalITIndex]["mobile"];
      mazarlist[mazarIndex]["regionalITPhoto"] =
        this.state.regionalITCoordinatorList[regionalITIndex]["photo"];

      const Param = {
        ID: regionalListOpenedFor,
        ITSID: this.state.regionalITCoordinatorList[regionalITIndex]["itsID"],
        SearchKey: "C",
      };
      axios
        .post("/OnlineStatus/UpdateMazarDetails", Param, config)
        .then((res) => {
          if (res.data.result === 1) {
            this.setState({ mazarlist: mazarlist });
            toast.success("Data updated successfully");
          }
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
    }
  }

  mazarITEditor(props) {
    if (mazarITListOpenedFor !== props.rowData["mazarID"]) {
      const Param = {
        ID: props.rowData["mazarID"],
      };
      axios
        .post("/OnlineStatus/GetMazarWiseKhidmatguzarList", Param, config)
        .then((res) => {
          const dataList = res.data.result;
          this.setState({ MazarWiseKhidmatguzarList: dataList });
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
      mazarITListOpenedFor = props.rowData["mazarID"];
    }

    return (
      <Dropdown
        value={props.rowData["mazarITITS"]}
        options={this.state.MazarWiseKhidmatguzarList}
        optionLabel="itsName"
        optionValue="itsID"
        onChange={(e) => this.onEditorValueChange(e.value)}
        style={{ width: "100%" }}
        placeholder="Select Mazar IT"
        itemTemplate={(option) => {
          return (
            <div className="p-multiselect-representative-option">
              <Tippy
                placement="right-start"
                content={
                  <img
                    alt=""
                    src={"data:image/png;base64," + option.photo}
                    onError={(e) => (e.target.src = test)}
                    width="110"
                    height="110"
                  />
                }
              >
                <img
                  alt={option.itsName}
                  src={"data:image/png;base64," + option.photo}
                  onError={(e) => (e.target.src = test)}
                  width="32"
                  style={{ verticalAlign: "middle", borderRadius: "2rem" }}
                />
              </Tippy>
              <span style={{ verticalAlign: "middle", marginLeft: ".5em" }}>
                {option.itsName}
              </span>
            </div>
          );
          // <span className={`product-badge status-${option.itsID}`}>{option.itsName}</span>
        }}
      />
    );
  }

  regionalITEditor(props) {
    regionalListOpenedFor = props.rowData["mazarID"];
    return (
      <Dropdown
        value={props.rowData["regionalITITSID"]}
        options={this.state.regionalITCoordinatorList}
        optionLabel="itsName"
        optionValue="itsID"
        onChange={(e) => this.onregionalEditorValueChange(e.value)}
        style={{ width: "100%" }}
        placeholder="Select Regional IT"
        itemTemplate={(option) => {
          return (
            <div className="p-multiselect-representative-option">
              <Tippy
                placement="right-start"
                content={
                  <img
                    alt=""
                    src={"data:image/png;base64," + option.photo}
                    onError={(e) => (e.target.src = test)}
                    width="110"
                    height="110"
                  />
                }
              >
                <img
                  alt={option.itsName}
                  src={"data:image/png;base64," + option.photo}
                  onError={(e) => (e.target.src = test)}
                  width="32"
                  style={{ verticalAlign: "middle", borderRadius: "2rem" }}
                />
              </Tippy>
              <span style={{ verticalAlign: "middle", marginLeft: ".5em" }}>
                {option.itsName}
              </span>
            </div>
          );
          // <span className={`product-badge status-${option.itsID}`}>{option.itsName}</span>
        }}
      />
    );
  }

  reset() {
    this.setState({
      globalFilter: "",
      selectedRepresentatives: [],
      selectedStatus: [],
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

  render() {
    const header = this.renderHeader();
    const statusFilter = this.renderStatusFilter();
    const regionalITFilter = this.renderRegionalITFilter();

    return (
      <section onClick={() => this.CloseNav()} className="middleContainer">
        <div className="onlieStatusPageContainer">
          <div className="container-fluid h-100">
            <div className="row h-100">
              <div className="col-12 h-100">
                <div className="">
                  <div id="listheight" className="datatable-doc-demo">
                    <div className="card">
                      <DataTable
                        ref={(el) => (this.dt = el)}
                        value={this.state.mazarlist}
                        scrollable
                        scrollHeight={pheight}
                        onValueChange={() => this.setFilters()} //onFilter={(e) => this.setFilters(e.filters)}
                        header={header}
                        className="p-datatable-customers p-datatable-striped p-datatable-sm"
                        dataKey="id"
                        rowHover
                        globalFilter={this.state.globalFilter}
                        selection={this.state.selectedmazars}
                        onSelectionChange={(e) =>
                          this.setState({ selectedmazars: e.value })
                        }
                        paginator
                        rows={50}
                        emptyMessage="No data found"
                        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
                        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                        rowsPerPageOptions={[
                          10,
                          25,
                          50,
                          this.state.mazarlist.length > 50
                            ? this.state.mazarlist.length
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
                          field="mazarName"
                          header="Mazar"
                          headerStyle={{ width: "10em" }}
                          body={this.mazarBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search by Mazar"
                        />
                        <Column
                          sortField="managerName"
                          filterField="managerName"
                          header="Manager"
                          body={this.managerBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search by Manager"
                        />
                        <Column
                          sortField="mazarITName"
                          filterField="mazarITName"
                          header="Public Domain Access"
                          body={this.mazarITBodyTemplate}
                          //bodyStyle={{ cursor: "pointer" }}
                          //editor={(props) => this.mazarITEditor(props)}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search"
                        />

                        <Column
                          sortField="regionalITName"
                          filterField="regionalITName"
                          header="Zonal IT Co."
                          bodyStyle={{ cursor: "pointer" }}
                          body={this.regionalITBodyTemplate}
                          editor={(props) => this.regionalITEditor(props)}
                          sortable
                          filter
                          filterElement={regionalITFilter}
                        />

                        <Column
                          field="version"
                          header="Version"
                          headerStyle={{ width: "7em" }}
                          bodyStyle={{
                            textAlign: "center",
                            overflow: "visible",
                          }}
                          body={this.versionBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search"
                        />
                        <Column
                          sortField="mazarStatusName"
                          filterField="mazarStatusName"
                          header="Online Status"
                          headerStyle={{ width: "15em" }}
                          bodyStyle={{
                            textAlign: "center",
                            overflow: "visible",
                          }}
                          body={this.statusBodyTemplate}
                          sortable
                          filter
                          filterElement={statusFilter}
                        />

                        <Column
                          field="lastOnlineDate"
                          header="Last Online At"
                          headerStyle={{ width: "12em" }}
                          body={this.lastOnlineDateBodyTemplate}
                          sortable
                        />
                        <Column
                          field="onlineITSfetching"
                          header="ITS API"
                          headerStyle={{ width: "10em", textAlign: "center" }}
                          bodyStyle={{
                            textAlign: "center",
                            overflow: "visible",
                          }}
                          body={this.onlineITSfetchingBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search"
                        />
                      </DataTable>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
export default OnlineStatus;
