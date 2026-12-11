import "primeicons/primeicons.css";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.css";
import "primeflex/primeflex.css";
// import '../../index.css';
//import ReactDOM from "react-dom";

import React, { Component } from "react";
import { FilterMatchMode, FilterOperator } from "primereact/api";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import axios from "../../axios-api";
import { toast } from "react-toastify";
import { Dialog } from "primereact/dialog";
import { Checkbox } from "primereact/checkbox";
import { Dropdown } from "primereact/dropdown";
import { ConfirmPopup, confirmPopup } from "primereact/confirmpopup";
import { MultiSelect } from "primereact/multiselect";
import { InputTextarea } from "primereact/inputtextarea";
import Tippy from "@tippy.js/react";
import { classNames } from "primereact/utils";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import "./Allocation.css";
import $ from "jquery";

let Userimg = require("../../styles/img/user.png");

const body = document.body,
  html = document.documentElement;
let pheight = Math.max(
  body.scrollHeight,
  body.offsetHeight,
  html.clientHeight,
  html.scrollHeight,
  html.offsetHeight
);
pheight = (pheight - 180).toString() + "px";
let vyear = 0;
export class Allocation extends Component {
  constructor(props) {
    super(props);

    this.state = {
      filters: {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        itsid: { value: null, matchMode: FilterMatchMode.CONTAINS },
        itsname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        committee: { value: null, matchMode: FilterMatchMode.CONTAINS },
        idara: { value: null, matchMode: FilterMatchMode.CONTAINS },
        category: { value: null, matchMode: FilterMatchMode.CONTAINS },
        gender: { value: null, matchMode: FilterMatchMode.CONTAINS },
        age: { value: null, matchMode: FilterMatchMode.CONTAINS },
        hof: { value: null, matchMode: FilterMatchMode.CONTAINS },
        allocstatusname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        // buildingname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        roomnumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
        bulkallocatorname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        arrivaldate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        departuredate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        arrivalscandate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        arrivalscanstatus: { value: null, matchMode: FilterMatchMode.CONTAINS },
        razaname: { value: null, matchMode: FilterMatchMode.IN },
        idara: { value: null, matchMode: FilterMatchMode.IN },
        category: { value: null, matchMode: FilterMatchMode.IN },
        buildingname: { value: null, matchMode: FilterMatchMode.IN },
      },
      globalFilterValue: "",
      loading: true,
      datalist: [],
      totalRecords: 0,
      totalFilteredValue: 0,
      addDialog: false,
      activelist: [
        { label: "Yes", key: 1 },
        { label: "No", key: 0 },
      ],
      showdeleteDialog: false,
      showphotoDialog: false,
      showroomDialog: false,
      deletedata: {},
      roomid: 0,
      roomnumber: "",
      capacity: "",
      buildingid: 0,
      typeid: 0,
      isactive: 1,
      buildinglist: [],
      roomlist: [],
      typelist: [],
      selectedrooms: [],
      selectedcommittee: [],
      committeelist: [],
      bulkallocatorid: "",
      bulkallocatorname: "",
      selectedits: [],
      selectedroomlist: [],
      roomstring: "",
      capacity: 0,
      occupancy: 0,
      photo: "",
      roomlistbyid: [],
      razanamelist: [],
      categorylist: [],
      idaralist: [],
      buildingdropdownlist: [],
      allocationfilter: "",
      Allottedcount: 0,
      Pendingcount: 0,
      itsid: '',
    };

    this.onGlobalFilterChange = this.onGlobalFilterChange.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.onPhotoTemplate = this.onPhotoTemplate.bind(this);
    this.allocationStatusTemplate = this.allocationStatusTemplate.bind(this);
    this.roomTemplate = this.roomTemplate.bind(this);
    this.reset = this.reset.bind(this);
    this.onRowEditComplete = this.onRowEditComplete.bind(this);
    this.openNew = this.openNew.bind(this);
    this.openNew2 = this.openNew2.bind(this);
    this.deleteTemplate = this.deleteTemplate.bind(this);
    this.hideDeleteDialog = this.hideDeleteDialog.bind(this);
    this.hidephotoDialog = this.hidephotoDialog.bind(this);
    this.hideroomDialog = this.hideroomDialog.bind(this);
    this.confirmDelete = this.confirmDelete.bind(this);
    this.exportExcel = this.exportExcel.bind(this);
    this.razanameFilterTemplate = this.razanameFilterTemplate.bind(this);
    this.buildingFilterTemplate = this.buildingFilterTemplate.bind(this);
    this.idaraFilterTemplate = this.idaraFilterTemplate.bind(this);
    this.categoryFilterTemplate = this.categoryFilterTemplate.bind(this);
  }

  componentDidMount() {
    
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    axios
      .get("/Allocation/GetAllocationList", config)
      .then((res) => {
        const dataList = res.data.result;
        var Allottedcount = 0;
        var Pendingcount = 0;
        for (let i in dataList) {
          if (dataList[i].allocstatusname === "Allotted") {
            Allottedcount = Allottedcount + 1;
          } else {
            Pendingcount = Pendingcount + 1;
          }
        }
        this.setState({
          datalist: dataList,
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
          loading: false,
          Allottedcount: Allottedcount,
          Pendingcount: Pendingcount,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/Allocation/GetBuildingList", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          buildinglist: dataList,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/Allocation/GetCommitteeList", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          committeelist: dataList,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/Allocation/GetAllocationListDropDown", config)
      .then((res) => {
        const dataList = res.data;
        this.setState({
          categorylist: dataList.categorylist,
          buildingdropdownlist: dataList.buildinglist,
          idaralist: dataList.idaralist,
          razanamelist: dataList.razanamelist,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    // const Param = {
    //   headers: { Authorization: `Bearer ${localStorage.token}` },
    // };

    // axios
    //   .get("/Allocation/GetRoomListDropdown", Param, config)
    //   .then((res) => {
    //     const dataList = res.data.result;
    //     this.setState({
    //       roomlist: dataList,
    //       loading: false,
    //     });
    //   })
    //   .catch((err) => {
    //     toast.error("Error in accessing data");
    //     this.setState({ loading: false });
    //   });
  }

  reset() {
    this.setState({
      globalFilterValue: "",
      totalFilteredValue: this.state.totalRecords,
      selectedits: [],
      selectedroomlist: [],
      allocationfilter: "T",
      filters: {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        itsid: { value: null, matchMode: FilterMatchMode.CONTAINS },
        itsname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        committee: { value: null, matchMode: FilterMatchMode.CONTAINS },
        gender: { value: null, matchMode: FilterMatchMode.CONTAINS },
        age: { value: null, matchMode: FilterMatchMode.CONTAINS },
        hof: { value: null, matchMode: FilterMatchMode.CONTAINS },
        allocstatusname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        roomnumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
        bulkallocatorname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        arrivaldate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        departuredate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        arrivalscandate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        arrivalscanstatus: { value: null, matchMode: FilterMatchMode.CONTAINS },
        razaname: { value: null, matchMode: FilterMatchMode.IN },
        idara: { value: null, matchMode: FilterMatchMode.IN },
        category: { value: null, matchMode: FilterMatchMode.IN },
        buildingname: { value: null, matchMode: FilterMatchMode.IN },
      },
    });
    this.dt.reset();
  }

  exportExcel(e) {
    if (this.dt) {
      let filteredData = [];
      //let filteredData
      let tempindex = -1;
      let TempList = [];
      if (
        this.state.selectedits.length > 0 &&
        this.state.selectedits.length != this.dt.processedData().length
      ) {
        for (let i in this.state.selectedits) {
          tempindex = this.dt
            .processedData()
            .findIndex((x) => x.itsid === this.state.selectedits[i].itsid);
          if (tempindex != -1) {
            filteredData.push(this.dt.processedData()[tempindex]);
          }
        }
      } else {
        filteredData = this.dt.processedData();
      }
      for (let i in filteredData) {
        // let department = "";
        // for (let v in filteredData[i].departmentlist) {
        //   department =
        //     department +
        //     (v != 0 ? "/" : "") +
        //     filteredData[i].departmentlist[v].label;
        // }

        // let tags = "";
        // for (let v in filteredData[i].taglist) {
        //   tags = tags + (v != 0 ? "/" : "") + filteredData[i].taglist[v].label;
        // }

        TempList.push({
          Sr: parseInt(i) + 1,
          // Photo: filteredData[i].photo,
          ITSID: filteredData[i].itsid,
          Name: filteredData[i].itsname,
          HOF: filteredData[i].hof,
          "Room Allocation": filteredData[i].allocstatusname,
          Building: filteredData[i].buildingname,
          Room: filteredData[i].roomnumber,
          "Raza Type": filteredData[i].razaname,
          "Arrival Date": filteredData[i].arrivaldate,
          "Departure Date": filteredData[i].departuredate,
          "Arrival Scan Date": filteredData[i].arrivalscandate,
          "Arrival Scan Status": filteredData[i].arrivalscanstatus,
          Age: filteredData[i].age,
          Gender: filteredData[i].gender,
          Category: filteredData[i].category,
          Idara: filteredData[i].idara,
          Mobile: filteredData[i].mobile_local,
        });
      }

      var workbook = new Workbook();
      var worksheet = workbook.addWorksheet("Data");
      var templist = [];
      templist.push({ header: "Sr", key: "Sr", width: 10 });
      templist.push({ header: "ITSID", key: "ITSID" });
      templist.push({ header: "Name", key: "Name" });
      templist.push({ header: "HOF", key: "HOF" });
      templist.push({ header: "Room Allocation", key: "Room Allocation" });
      templist.push({ header: "Building", key: "Building" });
      templist.push({ header: "Room", key: "Room" });
      templist.push({ header: "Raza Type", key: "Raza Type" });
      templist.push({ header: "Arrival Date", key: "Arrival Date" });
      templist.push({ header: "Departure Date", key: "Departure Date" });
      templist.push({ header: "Arrival Scan Date", key: "Arrival Scan Date" });
      templist.push({
        header: "Arrival Scan Status",
        key: "Arrival Scan Status",
      });
      templist.push({ header: "Age", key: "Age" });
      templist.push({ header: "Gender", key: "Gender" });
      templist.push({ header: "Category", key: "Category" });
      templist.push({ header: "Idara", key: "Idara" });
      templist.push({ header: "Mobile", key: "Mobile" });

      worksheet.columns = templist;
      worksheet.addRows(TempList);
      // for (let i in TempList) {
      //   var myBase64Image = "data:image/png;base64," + TempList[i].Photo;
      //   var imageId2 = workbook.addImage({
      //     base64: myBase64Image,
      //     extension: "png",
      //   });

      //   //worksheet.addImage(imageId2, "A1:A1");
      //   worksheet.addImage(imageId2, {
      //     tl: { col: 1, row: parseInt(i) + 1 },
      //     ext: { width: 40, height: 40 },
      //   });
      //   worksheet.getRow(parseInt(i) + 2).height = 30;
      // }

      var buff = workbook.xlsx.writeBuffer().then(function (data) {
        var blob = new Blob([data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        saveAs(blob, "AllocationData" + ".xlsx");
      });
      // import("xlsx").then((xlsx) => {
      //   const worksheet = xlsx.utils.json_to_sheet(TempList);
      //   const workbook = { Sheets: { data: worksheet }, SheetNames: ["data"] };
      //   const excelBuffer = xlsx.write(workbook, {
      //     bookType: "xlsx",
      //     type: "array",
      //   });
      //   this.saveAsExcelFile(excelBuffer, "KGData");
      // });
    }
  }

  onIndexTemplate(data, props) {
    return <React.Fragment>{props.rowIndex + 1}.</React.Fragment>;
  }
  onPhotoTemplate(data, props) {
    return (
      <React.Fragment>
        <div
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => this.showPhoto(data.itsid)}
        >
          photo
        </div>
      </React.Fragment>

      // <Tippy
      //   placement="right-start"
      //   content={
      //     <img
      //       alt=""
      //       src={"data:image/png;base64," + data.photo}
      //       onError={(e) => (e.target.src = Userimg)}
      //       width="110"
      //       height="110"
      //     />
      //   }
      // >
      //   <img
      //     alt=""
      //     className="img-profile rounded-circle"
      //     src={"data:image/png;base64," + data.photo}
      //     onError={(e) => (e.target.src = Userimg)}
      //   />
      // </Tippy>
    );
  }

  roomTemplate(data, props) {
    return (
      <React.Fragment>
        <div
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => this.showRoom(data.roomid)}
        >
          {data.roomnumber}
        </div>
      </React.Fragment>
    );
  }

  allocationStatusTemplate(rowData) {
    return (
      <React.Fragment>
        <div className="row">
          <span
            title={rowData.allocstatusname}
            className={classNames(
              "customer-badge",
              "status-" + rowData.allocstatusid,
              ""
            )}
          >
            {rowData.allocstatusname === "" ? "-" : rowData.allocstatusname}
          </span>
        </div>
      </React.Fragment>
    );
  }

  showPhoto = (itsid) => {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      ID: parseInt(itsid),
    };
    axios
      .post("/Allocation/GetPhoto", Param, config)
      .then((res) => {
        var data = res.data.result.photo;
        // <img
        //   alt=""
        //   className="img-profile rounded-circle"
        //   src={"data:image/png;base64," + data.photo}
        //   onError={(e) => (e.target.src = Userimg)}
        // />;
        this.setState({
          photo: data,
          loading: false,
          showphotoDialog: true,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  };

  showRoom = (roomid) => {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      ID: parseInt(roomid),
    };
    axios
      .post("/Allocation/GetRoomDetailsByRoomID", Param, config)
      .then((res) => {
        var data = res.data.result;

        this.setState({
          roomlistbyid: data,
          loading: false,
          showroomDialog: true,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  };

  onGlobalFilterChange(e) {
    const value = e.target.value;
    let filters = { ...this.state.filters };
    filters["global"].value = value;

    this.setState({ filters, globalFilterValue: value });
  }

  textEditor(options) {
    return (
      <InputText
        style={{ overflow: "auto" }}
        type="text"
        value={options.value}
        onChange={(e) => options.editorCallback(e.target.value)}
      />
    );
  }

  AllocationList = (event, data) => {
    this.setState({ allocationfilter: data });
    let value = "";
    if (data === "A") {
      value = "ALLOTTED";
    } else if (data === "P") {
      value = "PENDING";
    }
    let filters = { ...this.state.filters };
    filters["allocstatusname"].value = value;

    //var filter = data;
    // const config = {
    //   headers: { Authorization: `Bearer ${localStorage.token}` },
    // };
    // const Param = {
    //   SearchKey: filter,
    // };
    // axios
    //   .post("/Room/GetRoomList", Param, config)
    //   .then((res) => {
    //     const dataList = res.data.result;
    //     this.setState({
    //       datalist: dataList,
    //       totalRecords: dataList.length,
    //       totalFilteredValue: dataList.length,
    //       roomlistfilter: filter,
    //       loading: false,
    //     });
    //   })
    //   .catch((err) => {
    //     toast.error("Error in accessing data");
    //     this.setState({ loading: false });
    //   });
  };
  renderHeader() {
    return (
      <>
        {$(document).width() > 750 ? (
          <div className="flex justify-content-between align-items-center">
            <>
              <h5 className="m-0">
                Total ITS{" "}
                {"( " +
                  this.state.totalFilteredValue +
                  " of " +
                  this.state.totalRecords +
                  " )"}
              </h5>

              <div
                className="dash dash1"
                onClick={(event) => this.AllocationList(event, "T")}
              >
                <span className="dashnumberfont">
                  {this.state.totalRecords}
                </span>
                <span className="dashtextfont">Total</span>
                {this.state.allocationfilter === "T" ? (
                  <span className="ml-2 pi pi-check tick"></span>
                ) : null}
              </div>

              <div
                className="dash dash3"
                onClick={(event) => this.AllocationList(event, "A")}
              >
                <span className="dashnumberfont">
                  {this.state.Allottedcount}
                </span>
                <span className="dashtextfont">Allotted</span>
                {this.state.allocationfilter === "A" ? (
                  <span className="ml-2 pi pi-check tick"></span>
                ) : null}
              </div>

              <div
                className="dash dash4"
                onClick={(event) => this.AllocationList(event, "P")}
              >
                <span className="dashnumberfont">
                  {this.state.Pendingcount}
                </span>
                <span className="dashtextfont">Pending</span>
                {this.state.allocationfilter === "P" ? (
                  <span className="ml-2 pi pi-check tick"></span>
                ) : null}
              </div>

              <span className="p-input-icon-left">
                <i className="pi pi-search" />
                <InputText
                  value={this.state.globalFilterValue}
                  onChange={this.onGlobalFilterChange}
                  placeholder="Search"
                />
                <Button
                  type="button"
                  label="Clear"
                  className="p-button-outlined ml-2"
                  icon="pi pi-filter-slash"
                  onClick={this.reset}
                />
                <Button
                  label="Normal"
                  icon="pi pi-plus"
                  className="p-button-info ml-2"
                  onClick={this.openNew2}
                />

                <Button
                  label="Bulk"
                  icon="pi pi-plus"
                  className="p-button-info ml-2"
                  onClick={this.openNew}
                />

                <Button
                  type="button"
                  icon="pi pi-file-excel"
                  onClick={this.exportExcel}
                  className="p-button-success p-mr-2 ml-2"
                  data-pr-tooltip="XLS"
                />
              </span>
            </>
          </div>
        ) : (
          <>
            <h5 className="m-0 mb-2" style={{ textAlign: "center" }}>
              Total ITS{" "}
              {"( " +
                this.state.totalFilteredValue +
                " of " +
                this.state.totalRecords +
                " )"}
            </h5>
            <div className="flex justify-content-between align-items-center">
              <div className="p-input-icon-left">
                <i className="pi pi-search" />
                <InputText
                  value={this.state.globalFilterValue}
                  onChange={this.onGlobalFilterChange}
                  placeholder="Keyword Search"
                />
              </div>
            </div>
            <div>
              <Button
                type="button"
                label="Clear"
                className="p-button-outlined mr-2"
                icon="pi pi-filter-slash"
                onClick={this.reset}
              />
              <Button
                label="Normal"
                icon="pi pi-plus"
                className="p-button-info ml-2"
                onClick={this.openNew2}
              />

              <Button
                label="Bulk"
                icon="pi pi-plus"
                className="p-button-info ml-2"
                onClick={this.openNew}
              />

              <Button
                type="button"
                icon="pi pi-file-excel"
                onClick={this.exportExcel}
                className="p-button-success p-mr-2 ml-2"
                data-pr-tooltip="XLS"
              />
            </div>
          </>
        )}
      </>
    );
  }

  CloseNav = () => {
    if (
      document.getElementsByClassName("navbar-toggler")[0].className !==
      "navbar-toggler collapsed"
    ) {
      document.querySelector(".navbar-toggler").click();
    }
  };

  setFilters(e) {
    if (this.dt) {
      let filteredData = this.dt.processedData();

      if (filteredData && filteredData.length !== this.state.totalFilteredValue)
        this.setState({
          totalFilteredValue: filteredData ? filteredData.length : 0,
        });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.dt) {
      let filteredData = this.dt.processedData();

      if (filteredData && filteredData.length !== this.state.totalFilteredValue)
        this.setState({
          totalFilteredValue: filteredData ? filteredData.length : 0,
        });
    }
  }

  openNew = () => {
    this.setState({ addDialog: true });
  };

  openNew2 = () => {
    this.setState({ addNormalDialog: true });
  };

  hideDeleteDialog = () => {
    this.setState({ showdeleteDialog: false });
  };
  hidephotoDialog = () => {
    this.setState({ showphotoDialog: false });
  };
  hideroomDialog = () => {
    this.setState({ showroomDialog: false });
  };
  //////////////////////////////////////////////////////// Common End //////////////////////////////////////////////////

  razanameFilterTemplate(options) {
    return (
      <React.Fragment>
        {/* <div className="mb-3 font-bold">Agent Picker</div> */}
        <MultiSelect
          value={options.value}
          options={this.state.razanamelist}
          //   itemTemplate={this.representativesItemTemplate}
          onChange={(e) => options.filterApplyCallback(e.value)}
          optionLabel="label"
          optionValue="label"
          placeholder="All"
          className="p-column-filter"
        />
      </React.Fragment>
    );
  }

  buildingFilterTemplate(options) {
    return (
      <React.Fragment>
        {/* <div className="mb-3 font-bold">Agent Picker</div> */}
        <MultiSelect
          value={options.value}
          options={this.state.buildingdropdownlist}
          //   itemTemplate={this.representativesItemTemplate}
          onChange={(e) => options.filterApplyCallback(e.value)}
          optionLabel="label"
          optionValue="label"
          placeholder="All"
          className="p-column-filter"
        />
      </React.Fragment>
    );
  }

  categoryFilterTemplate(options) {
    return (
      <React.Fragment>
        {/* <div className="mb-3 font-bold">Agent Picker</div> */}
        <MultiSelect
          value={options.value}
          options={this.state.categorylist}
          //   itemTemplate={this.representativesItemTemplate}
          onChange={(e) => options.filterApplyCallback(e.value)}
          optionLabel="label"
          optionValue="label"
          placeholder="All"
          className="p-column-filter"
        />
      </React.Fragment>
    );
  }

  idaraFilterTemplate(options) {
    return (
      <React.Fragment>
        {/* <div className="mb-3 font-bold">Agent Picker</div> */}
        <MultiSelect
          value={options.value}
          options={this.state.idaralist}
          //   itemTemplate={this.representativesItemTemplate}
          onChange={(e) => options.filterApplyCallback(e.value)}
          optionLabel="label"
          optionValue="label"
          placeholder="All"
          className="p-column-filter"
        />
      </React.Fragment>
    );
  }

  deleteTemplate(rowData) {
    return (
      <React.Fragment>
        {/* <div
          title="Delete"
          //icon="pi pi-trash"
          className="pi pi-fw pi-trash pointer"
          onClick={() => this.confirmDelete(rowData)}
        /> */}
        {rowData.allocstatusid === 1 ? (
          <Button
            label="Deallocate"
            icon="pi pi-trash"
            className="p-button-warning"
            onClick={() => this.confirmDelete(rowData)}
          />
        ) : (
          <Button
            label="Allocate"
            icon="pi pi-plus"
            className="p-button-success"
            onClick={() => this.directallocation(rowData)}
            //onClick={this.openNew2}
          />
        )}
      </React.Fragment>
    );
  }

  onRowEditComplete(e) {
    this.setState({ loading: true });
    let tempdata = [...this.state.datalist];
    let { newData, index } = e;
    tempdata[index] = newData;
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    this.setState(
      {
        roomid: newData.roomid,
        roomnumber: newData.roomnumber,
        buildingid: Number.isInteger(newData.buildingname)
          ? newData.buildingname
          : newData.buildingid,
        typeid: Number.isInteger(newData.typename)
          ? newData.typename
          : newData.typeid,
        capacity: newData.capacity,
      },
      () => {
        this.saveData(2);
      }
    );
  }

  onInputChange = (e, field) => {
    if (field === "bulkallocatorid") {
      if (
        e.target.value.toString().length == 8 &&
        parseInt(e.target.value) >= 20000000
      ) {
        const config = {
          headers: { Authorization: `Bearer ${localStorage.token}` },
        };
        const Param = {
          ID: parseInt(e.target.value),
        };
        axios
          .post("/Allocation/GetITSBasicData", Param, config)
          .then((res) => {
            const dataList = res.data.result;
            this.setState({
              bulkallocatorid: res.data.result.itsid,
              bulkallocatorname: res.data.result.itsname,
              bulkallocatorphoto: res.data.result.photo,
              loading: false,
            });
          })
          .catch((err) => {
            toast.error("Error in accessing data");
            this.setState({ loading: false });
          });
      } else {
        this.setState({ bulkallocatorid: e.target.value });
      }
    }
    // else if (field === "capacity") {
    //   this.setState({ capacity: e.target.value });
    // }
  };

  addDialogFooter = (
    <React.Fragment>
      <Button
        label="Cancel"
        icon="pi pi-times"
        className="p-button-text"
        onClick={(e) => this.hideDialog()}
      />
      <Button
        label="Save"
        icon="pi pi-check"
        className="p-button-text"
        onClick={(e) => this.saveData(1)}
      />
    </React.Fragment>
  );

  addNormalDialogFooter = (
    <React.Fragment>
      <Button
        label="Cancel"
        icon="pi pi-times"
        className="p-button-text"
        onClick={(e) => this.hideNormalDialog()}
      />
      <Button
        label="Save"
        icon="pi pi-check"
        className="p-button-text"
        onClick={(e) => this.saveNormalAlloc(1)}
      />
    </React.Fragment>
  );

  hideNormalDialog = () => {
    this.setState({
      addNormalDialog: false,
      selectedrooms: [],
      selectedits: [],
      selectedroomlist: [],
    });
  };

  hideDialog = () => {
    this.setState({
      addDialog: false,
      bulkallocatorid: "",
      bulkallocatorname: "",
      selectedrooms: [],
      selectedcommittee: [],
    });
  };

  saveData = (isAdd) => {
    let TempErrorList = [];

    if (
      this.state.bulkallocatorid === "" ||
      this.state.bulkallocatorid.toString().length !== 8 ||
      parseInt(this.state.bulkallocatorid) < 20000000
    ) {
      TempErrorList.push("Valid ITS ID required");
    }
    if (this.state.selectedrooms.length < 1) {
      TempErrorList.push("Please select room");
    }

    if (TempErrorList.length > 0) {
      for (let item in TempErrorList) {
        toast.error(TempErrorList[item]);
      }
    } else {
      this.setState({ loading: true });
      const config = {
        headers: { Authorization: `Bearer ${localStorage.token}` },
      };

      let TempSelectedRoomList = [];
      for (let i in this.state.selectedrooms) {
        TempSelectedRoomList.push({
          roomid: this.state.selectedrooms[i],
        });
      }

      let TempSelectedCommitteeist = [];
      for (let i in this.state.selectedcommittee) {
        TempSelectedCommitteeist.push({
          category: this.state.selectedcommittee[i],
        });
      }

      const Param = {
        bulkallocatorid: parseInt(this.state.bulkallocatorid),
        rlist: TempSelectedRoomList,
        clist: TempSelectedCommitteeist,
      };
      if (isAdd === 1) {
        axios
          .post("/Allocation/AddBulkAllocatorRooms", Param, config)
          .then((res) => {
            if (res.data.result === 1) {
              axios
                .get("/Allocation/GetAllocationList", config)
                .then((res) => {
                  const dataList = res.data.result;
                  this.setState({
                    datalist: dataList,
                    selectedrooms: [],
                    selectedcommittee: [],
                    loading: false,
                  });
                })
                .catch((err) => {
                  toast.error("Error in accessing data");
                  this.setState({ loading: false });
                });
              toast.success("Data added successfully");
              this.hideDialog();
            }
          })
          .catch((err) => {
            toast.error("Error in accessing data");
            this.setState({ loading: false });
          });
      } else {
        axios
          .post("/Room/UpdateRoom", Param, config)
          .then((res) => {
            if (res.data.result === 1) {
              axios
                .get("/Room/GetRoomList", config)
                .then((res) => {
                  const dataList = res.data.result;
                  this.setState({
                    datalist: dataList,
                    loading: false,
                  });
                })
                .catch((err) => {
                  toast.error("Error in accessing data");
                  this.setState({ loading: false });
                });
              toast.success("Data updated successfully");
              this.hideDialog();
            }
          })
          .catch((err) => {
            toast.error("Error in accessing data");
            this.setState({ loading: false });
          });
      }
    }
  };

  saveNormalAlloc = (isAdd) => {
    let TempErrorList = [];
    if (this.state.selectedits.length < 1) {
      TempErrorList.push("Please select ITS");
    }

    if (TempErrorList.length > 0) {
      for (let item in TempErrorList) {
        toast.error(TempErrorList[item]);
      }
    } else {
      this.setState({ loading: true });
      const config = {
        headers: { Authorization: `Bearer ${localStorage.token}` },
      };

      const Param = {
        irlist: this.state.selectedits,
      };
      if (isAdd === 1) {
        axios
          .post("/Allocation/RoomAllocationNormal", Param, config)
          .then((res) => {
            if (res.data.result === 1) {
              axios
                .get("/Allocation/GetAllocationList", config)
                .then((res) => {
                  const dataList = res.data.result;
                  this.setState({
                    datalist: dataList,
                    selectedits: [],
                    loading: false,
                  });
                })
                .catch((err) => {
                  toast.error("Error in accessing data");
                  this.setState({ loading: false });
                });
              toast.success("Data added successfully");
              this.hideNormalDialog();
            }
          })
          .catch((err) => {
            toast.error("Error in accessing data");
            this.setState({ loading: false });
          });
      }
    }
  };

  deleteData = () => {
    this.setState({ loading: true });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      roomid: this.state.deletedata.roomid,
      itsid: this.state.deletedata.itsid,
    };
    axios
      .post("/Allocation/RemoveRoomAllocation", Param, config)
      .then((res) => {
        if (res.data.result.status === 1) {
          axios
            .get("/Allocation/GetAllocationList", config)
            .then((res) => {
              const dataList = res.data.result;
              this.setState({
                datalist: dataList,
                loading: false,
                showdeleteDialog: false,
                deletedata: {},
              });
            })
            .catch((err) => {
              toast.error("Error in accessing data");
              this.setState({
                loading: false,
              });
            });
          toast.success("Data deleted successfully");
          this.hideDialog();
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  };

  onTypeChange(e) {
    const data = e.value; //(e.value === 'Male' ?'M':e.value === 'Female' ? 'F':'A');
    this.setState({ typeid: data });
  }
  onBuildingChange(e) {
    const data = e.value; //(e.value === 'Male' ?'M':e.value === 'Female' ? 'F':'A');
    this.setState({ buildingid: data });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      ID: parseInt(data),
    };
    axios
      .post("/Allocation/GetRoomListDropdown", Param, config)
      .then((res) => {
        this.setState({
          roomlist: res.data.result,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  typeEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={
          Number.isInteger(options.value)
            ? options.value
            : options.rowData.typeid
        }
        options={this.state.typelist}
        optionLabel="typename"
        optionValue="typeid"
        onChange={(e) => options.editorCallback(e.value)}
        // placeholder="Select Role"
        itemTemplate={(option) => {
          return <span>{option.typename}</span>;
        }}
      />
    );
  }

  buildingEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={
          Number.isInteger(options.value)
            ? options.value
            : options.rowData.buildingid
        }
        options={this.state.buildinglist}
        optionLabel="buildingname"
        optionValue="buildingid"
        onChange={(e) => options.editorCallback(e.value)}
        // placeholder="Select Role"
        itemTemplate={(option) => {
          return <span>{option.buildingname}</span>;
        }}
      />
    );
  }

  confirmDelete(rowData) {
    this.setState({
      deletedata: rowData,
      showdeleteDialog: true,
    });
  }

  directallocation = (rowData) => {
    let templist = [];
    templist.push(rowData);
    this.setState({
      selectedits: templist,
      addNormalDialog: true,
    });
  };

  onNormalRoomAllocChange(e, rowdata) {
    const data = e.value;
    let tempindex = this.state.selectedits.findIndex(
      (x) => x.itsid === rowdata.itsid
    );
    let templist = this.state.selectedits;
    templist[tempindex].roomid = data;
    //(e.value === 'Male' ?'M':e.value === 'Female' ? 'F':'A');
    this.setState({ selectedits: templist });
  }
  afterMainRoomSelection = () => {
    //this.setState({ loading: true });
    this.setState(
      {
        selectedroomlist: this.state.roomlist.filter((el) => {
          return this.state.selectedrooms.some((f) => {
            return f === el.roomid;
          });
        }),
      },
      this.autoRoomPopulate
    );
  };
  onITSChange = (e) => {
    this.setState({ itsid: e.target.value });
  };
  onRoomStringChange = (e, type) => {
    
    var roomstring = e.target.value;
    if (type === "manual") {
      roomstring = this.state.itsid;
      this.setState({itsid:''})
    }
    var templist = [];
    var tempitslist = [];
    var a = roomstring.replace(new RegExp("[\r\n]", "gm"), ",");
    a = a.replace(/^,|,$/g, "");
    templist = a.split(",");
    var tempindex;
    for (let item in templist) {
      tempindex = this.state.datalist.findIndex(
        (x) => x.itsid.toString() === templist[item]
      );
      if (tempindex > -1) {
        tempitslist.push(this.state.datalist[tempindex]);
      }
      // templist[item].roomid = this.state.selectedroomlist[0].roomid;
    }
    var tempselectedits = this.state.selectedits;
    tempselectedits.push(...tempitslist);
    let uniquelist = [...new Set(tempselectedits)];
    this.setState({ selectedits: uniquelist });
  };
  autoRoomPopulate = () => {
    var capacity = 0;
    var occupancy = 0;
    var temproomid = 0;
    for (let item in this.state.selectedroomlist) {
      capacity = capacity + this.state.selectedroomlist[item].capacity;
      temproomid = this.state.selectedroomlist[item].roomid;
      var newArray = this.state.datalist.filter(function (el) {
        return el.roomid == temproomid;
      });
      for (let item in newArray) {
        occupancy = occupancy + 1;
      }
    }
    this.setState({ capacity: capacity, occupancy: occupancy });
    if (
      this.state.selectedits.length > 0 &&
      this.state.selectedroomlist.length > 0
    ) {
      let templist2 = this.state.selectedits;
      for (let item in templist2) {
        templist2[item].roomid = this.state.selectedroomlist[0].roomid;
      }
      this.setState({ selectedits: templist2 });
    } else if (
      this.state.selectedits.length > 0 &&
      this.state.selectedroomlist.length === 0
    ) {
      let templist2 = this.state.selectedits;
      for (let item in templist2) {
        templist2[item].roomid = 0;
      }
      this.setState({ selectedits: templist2 });
    }
  };

  removeRow = (e, rowdata) => {
    var templist = this.state.selectedits;
    var tempindex = templist.findIndex(
      (x) => x.itsid.toString() === rowdata.itsid.toString()
    );
    templist.splice(tempindex, 1);
    this.setState({ selectedits: templist });
  };
  deleteFooter = (
    <React.Fragment>
      <Button
        label="Yes"
        icon="pi pi-check"
        className="p-button-text"
        onClick={this.deleteData}
      />
      <Button
        label="No"
        icon="pi pi-times"
        className="p-button-text "
        onClick={this.hideDeleteDialog}
      />
    </React.Fragment>
  );

  isSelectable(value, field) {
    let isSelectable = true;
    switch (field) {
      case "selection":
        isSelectable = value > 1 || value == "Allotted";
        break;

      default:
        break;
    }
    return isSelectable;
  }

  render() {
    const header = this.renderHeader();
    const isRowSelectable = (event) => {
      const data = event.data;
      return this.isSelectable(data.allocstatusid, "selection");
    };
    // const cellClassName = (value, options) => {
    //   const { field } = options.column.props;
    // return this.isSelectable(value, field) ? "" : "p-disabled";
    // };
    return (
      <section onClick={() => this.CloseNav()} className="middleContainer">
        <div className="datatable-doc-demo">
          <div className="card">
            <DataTable
              ref={(el) => (this.dt = el)}
              value={this.state.datalist}
              scrollable
              scrollHeight={pheight}
              onValueChange={() => this.setFilters()}
              header={header}
              className="p-datatable-customers"
              //dataKey="miqaatname"
              rowHover
              globalFilterFields={["itsid", "itsname"]}
              paginator
              rows={50}
              emptyMessage="No data found."
              paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
              rowsPerPageOptions={[
                10,
                25,
                50,
                this.state.totalRecords > 100 ? this.state.totalRecords : 100,
              ]}
              currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
              filters={this.state.filters}
              filterDisplay="row"
              loading={this.state.loading}
              responsiveLayout="scroll"
              stripedRows
              editMode="row"
              onRowEditComplete={this.onRowEditComplete}
              sortMode="multiple"
              showGridlines
              selectionMode="checkbox"
              selection={this.state.selectedits}
              onSelectionChange={(e) => this.setState({ selectedits: e.value })}
              isDataSelectable={isRowSelectable}
              //rowClassName={this.rowClassName}
              // cellClassName={cellClassName}
            >
              <Column
                field="selection"
                selectionMode={"multiple"}
                headerStyle={{ maxWidth: "3em" }}
                style={{ maxWidth: "3em" }}
              ></Column>

              <Column
                headerStyle={{ maxWidth: "4em" }}
                style={{ maxWidth: "4em" }}
                body={this.onIndexTemplate}
              ></Column>

              <Column
                header="Action"
                headerStyle={{ minWidth: "12rem" }}
                style={{ minWidth: "12rem" }}
                // bodyStyle={{ textAlign: "center" }}
                body={this.deleteTemplate}
              ></Column>

              <Column
                headerStyle={{ maxWidth: "5rem" }}
                style={{ maxWidth: "5rem" }}
                body={this.onPhotoTemplate}
              ></Column>

              <Column
                field="itsid"
                header="ITS"
                sortable
                filter
                filterPlaceholder="ITS Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "bold" }}
                // editor={(options) => this.textEditor(options)} hof
              />
              <Column
                field="hof"
                header="HOF"
                sortable
                filter
                filterPlaceholder="HOF Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "bold" }}
                // editor={(options) => this.textEditor(options)} hof
              />
              <Column
                field="itsname"
                header="Name"
                sortable
                filter
                filterPlaceholder="Name Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                // editor={(options) => this.textEditor(options)}
              />

              <Column
                field="allocstatusname"
                header="Allocation"
                sortable
                filter
                filterPlaceholder="Allocation Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                align="center"
                body={this.allocationStatusTemplate}
                // editor={(options) => this.buildingEditor(options)}
              />

              <Column
                field="buildingname"
                header="Building"
                sortable
                filter
                filterPlaceholder="Building Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                filterElement={this.buildingFilterTemplate}
                // editor={(options) => this.buildingEditor(options)}
              />

              <Column
                field="roomnumber"
                header="Room"
                sortable
                filter
                filterPlaceholder="Room Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                align="center"
                body={this.roomTemplate}
                // editor={(options) => this.buildingEditor(options)}
              />

              <Column
                field="razaname"
                header="Raza Type"
                sortable
                filter
                filterPlaceholder="Raza Type Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                filterElement={this.razanameFilterTemplate}
                // editor={(options) => this.textEditor(options)}
              />

              <Column
                field="arrivaldate"
                header="Arrival Date"
                sortable
                filter
                filterPlaceholder="Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                // editor={(options) => this.buildingEditor(options)}
              />

              <Column
                field="departuredate"
                header="Departure Date"
                sortable
                filter
                filterPlaceholder="Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                // editor={(options) => this.buildingEditor(options)}
              />

              <Column
                field="arrivalscandate"
                header="Arrival Scanning"
                sortable
                filter
                filterPlaceholder="Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                // editor={(options) => this.buildingEditor(options)}
              />

              <Column
                field="arrivalscanstatus"
                header="Arrival Scan Status"
                sortable
                filter
                filterPlaceholder="Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                // editor={(options) => this.buildingEditor(options)}
              />

              <Column
                field="age"
                header="Age"
                sortable
                filter
                filterPlaceholder="Age Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                // editor={(options) => this.textEditor(options)}
              />

              <Column
                field="gender"
                header="Gender"
                sortable
                filter
                filterPlaceholder="Gender Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                // editor={(options) => this.textEditor(options)}
              />

              <Column
                field="category"
                header="Category"
                sortable
                filter
                filterPlaceholder="Category Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                filterElement={this.categoryFilterTemplate}
                // editor={(options) => this.textEditor(options)}
              />

               <Column
                field="committee"
                header="Committee"
                sortable
                filter
                filterPlaceholder="Committee Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                // editor={(options) => this.textEditor(options)}
              />

              <Column
                field="idara"
                header="Idara"
                sortable
                filter
                filterPlaceholder="Idara Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                filterElement={this.idaraFilterTemplate}
                // editor={(options) => this.textEditor(options)}
              />

              <Column
                field="mobile_local"
                header="Mobile"
                sortable
                filter
                filterPlaceholder="Mobile Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                // editor={(options) => this.textEditor(options)}
              />

              <Column
                field="bulkallocatorname"
                header="Bulk Allocator"
                sortable
                filter
                filterPlaceholder="Bulk Allocator Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                // editor={(options) => this.typeEditor(options)}
              />

              {/* <Column
                field="roomstatusname"
                header="Status"
                sortable
                filter
                filterPlaceholder="Search by Status"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
              /> */}

              {/* <Column
                field="updatedbyname"
                header="Updated By"
                sortable
                headerStyle={{ maxWidth: "20rem" }}
                style={{ maxWidth: "20rem" }}
              />
              <Column
                field="updatedon"
                header="Updated On"
                sortable
                headerStyle={{ maxWidth: "15rem" }}
                style={{ maxWidth: "15rem" }}
              /> */}
              {/* <Column
                rowEditor
                headerStyle={{ maxWidth: "8rem" }}
                style={{ maxWidth: "8rem" }}
                bodyStyle={{ textAlign: "center" }}
                onClick={(event) => this.roweditorclick(event)}
              ></Column> */}
            </DataTable>

            <Dialog
              visible={this.state.addDialog}
              //style={{ width: "450px" }}
              header="Bulk Allocation"
              modal
              className="p-fluid"
              footer={this.addDialogFooter}
              onHide={this.hideDialog}
            >
              <div className="p-fluid grid">
                <div className="col-12 md:col-4">
                  <label htmlFor="bulkallocatorid" className="">
                    Bulk Allocator ITS
                  </label>
                  <span style={{ color: "red" }}>*</span>
                  <InputText
                    id="bulkallocatorid"
                    type="number"
                    value={this.state.bulkallocatorid}
                    onChange={(e) => this.onInputChange(e, "bulkallocatorid")}
                  />
                </div>
                <div className="col-12 md:col-8">
                  <label htmlFor="bulkallocatorname" className="">
                    Bulk Allocator Name
                  </label>
                  <span style={{ color: "red" }}></span>
                  <InputText
                    disabled
                    id="bulkallocatorname"
                    value={this.state.bulkallocatorname}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="roomid" className="mt-2">
                  Committee (Optional)
                </label>

                <MultiSelect
                  value={this.state.selectedcommittee}
                  options={this.state.committeelist}
                  filter
                  onChange={(e) =>
                    this.setState({ selectedcommittee: e.value })
                  }
                  optionLabel="committeetotal"
                  optionValue="committee"
                  placeholder="Select Committee"
                  display="chip"
                  scrollHeight="300px"
                />
                <label htmlFor="buildingid" className="mt-2">
                  Building
                </label>
                <span style={{ color: "red" }}>*</span>
                <Dropdown
                  id="buildingid"
                  value={this.state.buildingid}
                  options={this.state.buildinglist}
                  optionLabel="buildingname"
                  optionValue="buildingid"
                  placeholder="Select Building"
                  onChange={(event) => this.onBuildingChange(event)}
                />
                <label htmlFor="roomid" className="mt-2">
                  Rooms
                </label>
                <span style={{ color: "red" }}>*</span>

                <MultiSelect
                  value={this.state.selectedrooms}
                  options={this.state.roomlist}
                  filter
                  onChange={(e) => this.setState({ selectedrooms: e.value })}
                  optionLabel="roomnumber"
                  optionValue="roomid"
                  placeholder="Select Room"
                  display="chip"
                />
              </div>
            </Dialog>

            <Dialog
              visible={this.state.addNormalDialog}
              style={{ width: "750px" }}
              header="Normal Allocation"
              modal
              className="p-fluid"
              footer={this.addNormalDialogFooter}
              onHide={this.hideNormalDialog}
            >
              <div className="field">
                <InputTextarea
                  value={this.state.roomstring}
                  onChange={(event) => this.onRoomStringChange(event)}
                  //onChange={(e) => this.setState({ value1: e.target.value })}
                  rows={3}
                  cols={30}
                  placeholder="Please copy entire list once"
                />
                <label htmlFor="buildingid" className="mt-2 ">
                  Manual ITS ID
                </label>
                <div className="p-fluid grid">
                  <div className="col-12 md:col-10">
                    {" "}
                    <InputText
                      value={this.state.itsid}
                      onChange={(event) => this.onITSChange(event)}
                      //onChange={(e) => this.setState({ value1: e.target.value })}
                      rows={3}
                      cols={30}
                      placeholder="ITS ID"
                    />
                  </div>
                  <div className="col-12 md:col-2">
                    <Button
                      label="Add"
                      icon="pi pi-plus"
                      className="p-button-info"
                      onClick={(event) =>
                        this.onRoomStringChange(event, "manual")
                      }
                    />
                  </div>
                </div>

                <label htmlFor="buildingid" className="mt-2">
                  Building
                </label>
                <span style={{ color: "red" }}>*</span>
                <Dropdown
                  id="buildingid"
                  value={this.state.buildingid}
                  options={this.state.buildinglist}
                  optionLabel="buildingname"
                  optionValue="buildingid"
                  placeholder="Select Building"
                  onChange={(event) => this.onBuildingChange(event)}
                />
                <label htmlFor="roomid" className="mt-2">
                  Rooms
                </label>
                <span style={{ color: "red" }}>*</span>

                <MultiSelect
                  value={this.state.selectedrooms}
                  options={this.state.roomlist}
                  filter
                  onChange={(e) =>
                    this.setState({ selectedrooms: e.value }, () => {
                      this.afterMainRoomSelection();
                    })
                  }
                  optionLabel="roomnumber"
                  optionValue="roomid"
                  placeholder="Select Room"
                  display="chip"
                  className=""
                />
                {/* <div className="p-fluid grid"> */}
                <label htmlFor="roomalloc" className="mt-2">
                  Rooms Capacity{" "}
                  <b>
                    {this.state.occupancy}/{this.state.capacity}
                  </b>
                </label>
                <br></br>
                <label htmlFor="roomalloc" className="mt-2">
                  Rooms Allocation
                </label>
                <span style={{ color: "red" }}>*</span>

                {this.state.selectedits.length > 0
                  ? this.state.selectedits.map((items) => (
                      <div className="p-fluid grid">
                        <div className="col-12 md:col-2">
                          <InputText
                            disabled
                            id="normalitsid"
                            type="number"
                            value={items.itsid}
                            // onChange={(e) =>
                            //   this.onInputChange(e, "bulkallocatorid")
                            // }
                          />
                        </div>
                        <div className="col-12 md:col-5">
                          <InputText
                            disabled
                            id="normalitsname"
                            value={items.itsname}
                          />
                        </div>
                        <div className="col-12 md:col-2">
                          <Dropdown
                            id="roomallocid"
                            value={items.roomid}
                            options={this.state.selectedroomlist}
                            optionLabel="roomnumber"
                            optionValue="roomid"
                            placeholder="Select Room"
                            onChange={(event) =>
                              this.onNormalRoomAllocChange(event, items)
                            }
                          />
                        </div>
                        <div
                          title="Delete"
                          //icon="pi pi-trash"
                          className="pi pi-fw pi-trash pointer col-12 md:col-1"
                          style={{ alignSelf: "center" }}
                          onClick={(event) => this.removeRow(event, items)}
                        />
                        <div className="col-12 md:col-2">
                          <InputText
                            id="normalitsname"
                            value={
                              items.roomnumber + " (" + items.buildingname + ")"
                            }
                          />
                        </div>
                      </div>
                    ))
                  : null}
                {/* </div> */}
              </div>
            </Dialog>

            <Dialog
              visible={this.state.showdeleteDialog}
              style={{ width: "450px" }}
              header="Confirm"
              modal
              footer={this.deleteFooter}
              onHide={this.hideDeleteDialog}
              dismissableMask={true}
            >
              <div className="confirmation-content">
                <span>Are you sure you want to deallocate this Room ? </span>
                {/* <br></br>
                <span> All allotted ITS will be deallocated.</span> */}
                <div></div>
              </div>
            </Dialog>

            <Dialog
              visible={this.state.showphotoDialog}
              style={{ width: "450px" }}
              header="Photo"
              modal
              onHide={this.hidephotoDialog}
              dismissableMask={true}
            >
              <div style={{ textAlign: "-webkit-center" }}>
                <img
                  style={{ width: "12rem", height: "12rem" }}
                  alt=""
                  className="img-profile rounded-circle"
                  src={"data:image/png;base64," + this.state.photo}
                  onError={(e) => (e.target.src = Userimg)}
                />
              </div>
            </Dialog>

            <Dialog
              visible={this.state.showroomDialog}
              style={{ width: "650px" }}
              header="Room List"
              modal
              onHide={this.hideroomDialog}
              dismissableMask={true}
            >
              <div style={{ textAlign: "-webkit-center" }}>
                {this.state.roomlistbyid.length > 0 ? (
                  <>
                    <label
                      htmlFor="roomid"
                      className="mt-2"
                      style={{ fontSize: "larger" }}
                    >
                      <b>{this.state.roomlistbyid[0].buildingname}</b>
                      <br></br>
                      <b>{this.state.roomlistbyid[0].roomnumber}</b>
                    </label>
                    <br></br>
                    <label htmlFor="roomid" className="mt-2">
                      <b>
                        Capacity - {this.state.roomlistbyid.length} /{" "}
                        {this.state.roomlistbyid[0].capacity}
                      </b>
                    </label>
                  </>
                ) : null}

                {this.state.roomlistbyid.length > 0
                  ? this.state.roomlistbyid.map((items) => (
                      <div className="p-fluid grid">
                        <div className="col-12 md:col-3">
                          <InputText
                            disabled
                            id="normalitsid"
                            type="number"
                            value={items.itsid}
                            // onChange={(e) =>
                            //   this.onInputChange(e, "bulkallocatorid")
                            // }
                          />
                        </div>
                        <div className="col-12 md:col-6">
                          <InputText
                            disabled
                            id="normalitsname"
                            value={items.itsname}
                          />
                        </div>
                        <div className="col-12 md:col-2">
                          <InputText disabled id="age" value={items.age} />
                        </div>
                        <div className="col-12 md:col-1">
                          <InputText
                            disabled
                            id="gender"
                            value={items.gender}
                          />
                        </div>
                      </div>
                    ))
                  : null}
              </div>
            </Dialog>
          </div>
        </div>
      </section>
    );
  }
}

export default Allocation;
