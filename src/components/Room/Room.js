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
import { classNames } from "primereact/utils";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import "./Room.css";

import $ from "jquery";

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
let tagListOpenedFor = 0;
let selectedTagsforedit2 = [];
export class Building extends Component {
  constructor(props) {
    super(props);

    this.state = {
      filters: {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        roomnumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
        capacity: { value: null, matchMode: FilterMatchMode.CONTAINS },
        buildingname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        typename: { value: null, matchMode: FilterMatchMode.CONTAINS },
        roomstatusname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        occupancy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        tagname: { value: null, matchMode: FilterMatchMode.IN },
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
      deletedata: {},
      roomid: 0,
      roomnumber: "",
      capacity: "",
      buildingid: 0,
      typeid: 0,
      isactive: 1,
      buildinglist: [],
      roomstatuslist: [],
      typelist: [],
      roomlistfilter: "T",
      showroomDialog: false,
      roomlistbyid: [],
      taglist: [],
      selectedTagsforedit: [],
      selectedTags: null,
      selecteddata: [],
      tagid: 0,
      // reportlist: [],
    };

    this.onGlobalFilterChange = this.onGlobalFilterChange.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.reset = this.reset.bind(this);
    this.onRowEditComplete = this.onRowEditComplete.bind(this);
    this.openNew = this.openNew.bind(this);
    this.deleteTemplate = this.deleteTemplate.bind(this);
    this.hideDeleteDialog = this.hideDeleteDialog.bind(this);
    this.confirmDelete = this.confirmDelete.bind(this);
    this.roomTemplate = this.roomTemplate.bind(this);
    this.allocationStatusTemplate = this.allocationStatusTemplate.bind(this);
    this.tagFilterTemplate = this.tagFilterTemplate.bind(this);
    this.tagBodyTemplate = this.tagBodyTemplate.bind(this);
    this.onTagFilterChange = this.onTagFilterChange.bind(this);
    this.exportExcel = this.exportExcel.bind(this);
  }

  componentDidMount() {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      SearchKey: "T",
    };
    axios
      .post("/Room/GetRoomList", Param, config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          datalist: dataList,
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/Building/GetBuildingList", config)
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
      .get("/Room/GetRoomStatusList", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          roomstatuslist: dataList,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/Room/GetTypeList", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          typelist: dataList,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/Tag/GetTagListForDropDown", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          taglist: dataList,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  reset() {
    this.setState({
      globalFilterValue: "",
      totalFilteredValue: this.state.totalRecords,
      selecteddata: [],
      filters: {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        roomnumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
        capacity: { value: null, matchMode: FilterMatchMode.CONTAINS },
        buildingname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        typename: { value: null, matchMode: FilterMatchMode.CONTAINS },
        roomstatusname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        occupancy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        tagname: { value: null, matchMode: FilterMatchMode.IN },
      },
    });
    this.dt.reset();
  }

  onIndexTemplate(data, props) {
    return <React.Fragment>{props.rowIndex + 1}.</React.Fragment>;
  }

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

  exportExcel(e) {
    this.setState({
      loading: true,
    });
    if (this.dt) {
      let filteredData = [];
      //let filteredData
      let tempindex = -1;
      if (
        this.state.selecteddata.length > 0 &&
        this.state.selecteddata.length != this.dt.processedData().length
      ) {
        for (let i in this.state.selecteddata) {
          tempindex = this.dt
            .processedData()
            .findIndex((x) => x.roomid === this.state.selecteddata[i].roomid);
          if (tempindex != -1) {
            filteredData.push(this.dt.processedData()[tempindex]);
          }
        }
      } else {
        filteredData = this.dt.processedData();
      }

      const config = {
        headers: { Authorization: `Bearer ${localStorage.token}` },
      };
      const Param = {
        roomlist: filteredData,
      };
      axios
        .post("/Room/GetRoomReport", Param, config)
        .then((res) => {
          const dataList = res.data.result;
          this.setState(
            {
              loading: false,
            },
            () => this.downloadExcel(dataList)
          );
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
    }
  }

  downloadExcel = (Datalist) => {
    let rowtemplist = [];
    let filteredData = Datalist;
    var roomid = 0;
    var workbook = new Workbook();
    var worksheet = workbook.addWorksheet("Data");
    var columntemplist = [];
    var cellnumber = 2;
    //var roomcellnumber = 3;
    var mergedcellrange = "";
    var mergedroomcellrange = "";
    var mergedtagcellrange = "";
    var girdcell = "";
    var roomidcount = 1;
    let mergedbuildingcelllist = [];
    let mergedroomcelllist = [];
    let girdcelllist = [];
    var srcount = 0;
    let tags = "";

    for (let i in filteredData) {
      if (roomid !== filteredData[i].roomid) {
        roomid = filteredData[i].roomid;
        srcount = 1;
        rowtemplist.push({
          Space: "",
          Room: "",
          Tag: "",
          Sr: "",
          ITSID: "",
          Name: "",
          Age: "",
        });

        cellnumber = cellnumber + 1;
        roomidcount = filteredData.filter((arr) => {
          if (arr.roomid === roomid) {
            return true;
          }

          return false;
        }).length;
        // if(i === 0)
        // {
        //   mergedroomcelllist = 'B5'
        // }
        // {
        // }
        mergedcellrange = "C" + cellnumber + ":G" + cellnumber;
        // mergedgirdcellrange = "B" + cellnumber + ":";
        mergedbuildingcelllist.push(mergedcellrange);
        rowtemplist.push({
          Tag: filteredData[i].buildingname+' - '+filteredData[i].roomnumber,
        });
        cellnumber = cellnumber + 1;

        rowtemplist.push({
          Space: "",
          Room: "",
          Tag: "TAG",
          Sr: "Count",
          ITSID: "ITS ID",
          Name: "NAME",
          Age: "AGE",
        });
        // girdcelllist.push("B" + cellnumber);
        girdcelllist.push("C" + cellnumber);
        girdcelllist.push("D" + cellnumber);
        girdcelllist.push("E" + cellnumber);
        girdcelllist.push("F" + cellnumber);
        girdcelllist.push("G" + cellnumber);

        cellnumber = cellnumber + 1;
        // mergedroomcellrange =
        //   "B" + cellnumber + ":" + "B" + (cellnumber + roomidcount - 1);
        // mergedroomcelllist.push(mergedroomcellrange);
        // girdcelllist.push("B" + cellnumber);
        girdcelllist.push("C" + cellnumber);
        girdcelllist.push("D" + cellnumber);
        girdcelllist.push("E" + cellnumber);
        girdcelllist.push("F" + cellnumber);
        girdcelllist.push("G" + cellnumber);

        mergedtagcellrange =
          "C" + cellnumber + ":" + "C" + (cellnumber + roomidcount - 1);
        mergedroomcelllist.push(mergedtagcellrange);

        // mergedgirdcellrange =
        //   mergedgirdcellrange + "G" + (cellnumber + roomidcount - 1);

        //girdcelllist.push(girdcell);
        tags = "";
        for (let v in filteredData[i].taglist) {
          tags = tags + (v != 0 ? "," : "") + filteredData[i].taglist[v].label;
        }
        rowtemplist.push({
          Space: "",
          Room: "",//filteredData[i].roomnumber,
          Tag: tags,
          Sr: filteredData[i].itsid === 0 ? 0 : srcount++,
          ITSID: filteredData[i].itsid,
          Name: filteredData[i].itsname,
          Age: filteredData[i].age,
        });
        cellnumber = cellnumber + 1;

        
      } else {
        // girdcelllist.push("B" + cellnumber);
        girdcelllist.push("C" + cellnumber);
        girdcelllist.push("D" + cellnumber);
        girdcelllist.push("E" + cellnumber);
        girdcelllist.push("F" + cellnumber);
        girdcelllist.push("G" + cellnumber);
        tags = "";
        for (let v in filteredData[i].taglist) {
          tags = tags + (v != 0 ? "," : "") + filteredData[i].taglist[v].label;
        }
        rowtemplist.push({
          Space: "",
          Room: "",//filteredData[i].roomnumber,
          Tag: tags,
          Sr: filteredData[i].itsid === 0 ? 0 : srcount++,
          ITSID: filteredData[i].itsid,
          Name: filteredData[i].itsname,
          Age: filteredData[i].age,
        });
        cellnumber = cellnumber + 1;
      }

      // let tags = "";
      // for (let v in filteredData[i].taglist) {
      //   tags = tags + (v != 0 ? "/" : "") + filteredData[i].taglist[v].label;
      // }
    }

    columntemplist.push({ header: "", key: "space" });
    columntemplist.push({ header: "", key: "Room" });
    columntemplist.push({ header: "", key: "Tag" });
    columntemplist.push({ header: "", key: "Sr", width: 10 });
    columntemplist.push({ header: "", key: "ITSID" });
    columntemplist.push({ header: "", key: "Name" });
    columntemplist.push({ header: "", key: "Age" });
    worksheet.columns = columntemplist;
    worksheet.addRows(rowtemplist);
    for (let i in mergedbuildingcelllist) {
      worksheet.mergeCells(mergedbuildingcelllist[i]);
      worksheet.getCell(mergedbuildingcelllist[i]).alignment = {
        vertical: "middle",
        horizontal: "center",
      };
      worksheet.getCell(mergedbuildingcelllist[i]).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "E6B8B7" },
      };
      worksheet.getCell(mergedbuildingcelllist[i]).border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    }
    for (let i in mergedroomcelllist) {
      worksheet.mergeCells(mergedroomcelllist[i]);
      worksheet.getCell(mergedroomcelllist[i]).alignment = {
        vertical: "middle",
        horizontal: "center",
        wrapText: true,
      };
      worksheet.getCell(mergedroomcelllist[i]).border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    }
    for (let i in girdcelllist) {
      worksheet.getCell(girdcelllist[i]).border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
      worksheet.getCell(girdcelllist[i]).alignment = {
        vertical: "middle",
        horizontal: "center",
      };
    }

    var buff = workbook.xlsx.writeBuffer().then(function (data) {
      var blob = new Blob([data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      saveAs(blob, "Room Details" + ".xlsx");
    });
  };

  renderHeader() {
    return (
      <>
        {$(document).width() > 750 ? (
          <div className="flex justify-content-between align-items-center">
            <>
              <h5 className="m-0">
                Rooms{" "}
                {"( " +
                  this.state.totalFilteredValue +
                  " of " +
                  this.state.totalRecords +
                  " )"}
              </h5>

              <div
                className="dash dash1"
                onClick={(event) => this.RoomList(event, "T")}
              >
                <span className="dashnumberfont">
                  {this.state.datalist.length > 0
                    ? this.state.datalist[0].total
                    : 0}
                </span>
                <span className="dashtextfont">Total Rooms</span>
                {this.state.roomlistfilter === "T" ? (
                  <span className="ml-2 pi pi-check tick"></span>
                ) : null}
              </div>

              <div
                className="dash dash3"
                onClick={(event) => this.RoomList(event, "A")}
              >
                <span className="dashnumberfont">
                  {this.state.datalist.length > 0
                    ? this.state.datalist[0].available
                    : 0}
                </span>
                <span className="dashtextfont">Available</span>
                {this.state.roomlistfilter === "A" ? (
                  <span className="ml-2 pi pi-check tick"></span>
                ) : null}
              </div>

              <div
                className="dash dash2"
                onClick={(event) => this.RoomList(event, "P")}
              >
                <span className="dashnumberfont">
                  {this.state.datalist.length > 0
                    ? this.state.datalist[0].partially
                    : 0}
                </span>
                <span className="dashtextfont">Partially Occupied</span>
                {this.state.roomlistfilter === "P" ? (
                  <span className="ml-2 pi pi-check tick"></span>
                ) : null}
              </div>

              <div
                className="dash dash4"
                onClick={(event) => this.RoomList(event, "O")}
              >
                <span className="dashnumberfont">
                  {this.state.datalist.length > 0
                    ? this.state.datalist[0].occupied
                    : 0}
                </span>
                <span className="dashtextfont">Occupied</span>
                {this.state.roomlistfilter === "O" ? (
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
                  label="New"
                  icon="pi pi-plus"
                  className="p-button-success ml-2"
                  onClick={this.openNew}
                />

                <Button
                  label="Tags"
                  icon="pi pi-plus"
                  className="p-button-info ml-2"
                  onClick={this.openNew2}
                />

                <Button
                  type="button"
                  icon="pi pi-file-excel"
                  onClick={this.exportExcel}
                  className="p-button-success p-mr-2 ml-2"
                  title="Export to Excel"
                  data-pr-tooltip="XLS"
                />
              </span>
            </>
          </div>
        ) : (
          <>
            <h5 className="m-0 mb-2" style={{ textAlign: "center" }}>
              Rooms{" "}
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
                label="New"
                icon="pi pi-plus"
                className="p-button-success mt-2"
                onClick={this.openNew}
              />
              <Button
                label="Tags"
                icon="pi pi-plus"
                className="p-button-info ml-2"
                onClick={this.openNew2}
              />
              <Button
                type="button"
                icon="pi pi-file-excel"
                onClick={this.exportExcel}
                className="p-button-success p-mr-2 ml-2"
                data-pr-tooltip="XLS"
                title="Export to Excel"
              />
            </div>
          </>
        )}
      </>
    );
  }

  openNew2 = () => {
    this.setState({ addNormalDialog: true });
  };

  addNormalDialogFooter = () => (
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
        onClick={(e) => this.AddGridTag()}
      />
    </React.Fragment>
  );

  hideNormalDialog = () => {
    this.setState({
      addNormalDialog: false,
      selecteddata: [],
      tagid: 0,
    });
  };

  allocationStatusTemplate(rowData) {
    return (
      <React.Fragment>
        <div className="row">
          <span
            title={rowData.roomstatusname}
            className={classNames(
              "customer-badge",
              "status-" + rowData.roomstatus,
              ""
            )}
          >
            {rowData.roomstatusname === "" ? "-" : rowData.roomstatusname}
          </span>
        </div>
      </React.Fragment>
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

  RoomList = (event, data) => {
    
    var filter = data;
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      SearchKey: filter,
    };
    axios
      .post("/Room/GetRoomList", Param, config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          datalist: dataList,
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
          roomlistfilter: filter,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  };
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

  hideDeleteDialog = () => {
    this.setState({ showdeleteDialog: false });
  };
  hideroomDialog = () => {
    this.setState({ showroomDialog: false });
  };
  //////////////////////////////////////////////////////// Common End //////////////////////////////////////////////////

  deleteTemplate(rowData) {
    return (
      <React.Fragment>
        <div
          title="Delete"
          //icon="pi pi-trash"
          className="pi pi-fw pi-trash pointer"
          onClick={() => this.confirmDelete(rowData)}
        />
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
    if (field === "roomnumber") {
      this.setState({ roomnumber: e.target.value });
    } else if (field === "capacity") {
      this.setState({ capacity: e.target.value });
    }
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

  hideDialog = () => {
    this.setState({
      addDialog: false,
      roomid: 0,
      roomnumber: "",
      capacity: "",
      buildingid: 0,
      typeid: 0,
      isactive: 1,
    });
  };

  saveData = (isAdd) => {
    
    let TempErrorList = [];

    if (this.state.roomnumber === "") {
      TempErrorList.push("Room number required");
    }
    if (this.state.buildingid == 0) {
      TempErrorList.push("Building required");
    }
    if (this.state.capacity === "") {
      TempErrorList.push("Capacity required");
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
        roomid: this.state.roomid,
        roomnumber: this.state.roomnumber,
        buildingid: this.state.buildingid,
        typeid: this.state.typeid,
        //isactive: parseInt(this.state.isactive),
        capacity: parseInt(this.state.capacity),
        //iscurrent: this.state.iscurrent === "Yes" ? 1 : 0,
      };
      if (isAdd === 1) {
        axios
          .post("/Room/AddRoom", Param, config)
          .then((res) => {
            if (res.data.result === 1) {
              const Param = {
                SearchKey: "T",
              };
              axios
                .post("/Room/GetRoomList", Param, config)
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
              const Param = {
                SearchKey: "T",
              };
              axios
                .post("/Room/GetRoomList", Param, config)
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

  deleteData = () => {
    this.setState({ loading: true });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      roomid: this.state.deletedata.roomid,
    };
    axios
      .post("/Room/DeleteRoom", Param, config)
      .then((res) => {
        if (res.data.result === 1) {
          const Param = {
            SearchKey: "T",
          };
          axios
            .post("/Room/GetRoomList", Param, config)
            .then((res) => {
              const dataList = res.data.result;
              this.setState({
                datalist: dataList,
                loading: false,
                miqaatid: "",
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

  tagFilterTemplate(options) {
    return (
      <React.Fragment>
        <MultiSelect
          className="p-column-filter"
          value={this.state.selectedTags}
          options={this.state.taglist}
          onChange={this.onTagFilterChange}
          placeholder="All"
          optionLabel="label"
          optionValue="value"
        />
      </React.Fragment>
    );
  }

  tagBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <div>
          {rowData.taglist.map((items) => (
            <div className="customer-badge status-new mb-1">{items.label}</div>
          ))}
        </div>
      </React.Fragment>
    );
  }

  onTagFilterChange(event) {
    let filteredData = [];
    let originalData = this.state.datalist; //this.dt.processData();
    let tempindex = -1;
    for (var i = 0; i < event.value.length; i++) {
      for (var j = 0; j < originalData.length; j++) {
        tempindex = originalData[j].taglist.findIndex(
          (x) => x.value === event.value[i]
        );
        if (tempindex !== -1) {
          filteredData.push(originalData[j].roomid);
        }
      }
    }
    if (event.value.length > 0 && filteredData.length < 1) {
      filteredData.push(0);
    }

    this.dt.filter(filteredData, "roomid", "in");
    this.setState({ selectedTags: event.value });
  }

  tagEditor(props) {
    let prvroomid = tagListOpenedFor;
    tagListOpenedFor = props.rowData["roomid"];
    let selectedtaglist = [];
    const roomidindex = this.state.datalist.findIndex(
      (x) => x.roomid === tagListOpenedFor
    );

    if (prvroomid !== tagListOpenedFor) {
      selectedTagsforedit2 = [];
    }

    if (selectedTagsforedit2.length < 1) {
      for (
        var i = 0;
        i < this.state.datalist[roomidindex].taglist.length;
        i++
      ) {
        selectedtaglist.push(this.state.datalist[roomidindex].taglist[i].value);
      }
      selectedTagsforedit2 = selectedtaglist;
    }
    return (
      <MultiSelect
        className="p-column-filter"
        value={selectedTagsforedit2}
        options={this.state.taglist}
        onChange={(e) => this.ontagEditorValueChange(e.value)}
        itemTemplate={(option) => {
          return (
            <div className="p-multiselect-representative-option">
              <span
                // className="customer-badge status-new ml-1"
                style={{ verticalAlign: "middle", marginLeft: ".5em" }}
              >
                {option.label}
              </span>
            </div>
          );
        }}
        optionLabel="label"
        optionValue="value"
        filter
        display="chip"
        scrollHeight="300px"
      />
    );
  }

  ontagEditorValueChange(value) {
    selectedTagsforedit2 = value;
    this.setState({ selectedTagsforedit: [] });

    const roomidindex = this.state.datalist.findIndex(
      (x) => x.roomid === tagListOpenedFor
    );
    if (roomidindex !== -1) {
      let taglist = [];
      for (var i = 0; i < value.length; i++) {
        taglist.push({ tagid: value[i] });
      }
      this.setState({ loading: true });
      const config = {
        headers: { Authorization: `Bearer ${localStorage.token}` },
      };
      
      const Param = {
        taglist: taglist,
        roomid: tagListOpenedFor,
      };
      axios
        .post("/Room/UpdateGridTag", Param, config)
        .then((res) => {
          const Param = {
            ID: parseInt(this.state.vyear),
            gender: this.state.gender,
          };
          if (res.data.result === 1) {
            const Param = {
              SearchKey: this.state.roomlistfilter,
            };
            axios
              .post("/Room/GetRoomList", Param, config)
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
            this.hideNormalDialog();
          }
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
    }
  }

  onTagChange(e) {
    const data = e.value; //(e.value === 'Male' ?'M':e.value === 'Female' ? 'F':'A');
    this.setState({ tagid: data });
  }

  removeRow = (e, rowdata) => {
    var templist = this.state.selecteddata;
    var tempindex = templist.findIndex(
      (x) => x.roomid.toString() === rowdata.roomid.toString()
    );
    templist.splice(tempindex, 1);
    this.setState({ selecteddata: templist });
  };

  AddGridTag = () => {
    let TempErrorList = [];

    if (this.state.tagid === 0) {
      TempErrorList.push("Select Tag");
    }
    if (this.state.selecteddata.length < 1) {
      TempErrorList.push("Select Rooms");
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
        tagid: this.state.tagid,
        roomlist: this.state.selecteddata,
      };

      axios
        .post("/Room/AddGridTag", Param, config)
        .then((res) => {
          if (res.data.result === 1) {
            const Param = {
              SearchKey: this.state.roomlistfilter,
            };
            axios
              .post("/Room/GetRoomList", Param, config)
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
            toast.success("Data added successfully");
            this.hideNormalDialog();
          }
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
    }
  };

  render() {
    const header = this.renderHeader();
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
              globalFilterFields={["buildingname", "miqaatname"]}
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
              selection={this.state.selecteddata}
              onSelectionChange={(e) =>
                this.setState({ selecteddata: e.value })
              }
              //selection={this.state.selectedkg}
              //onSelectionChange={(e) => this.setState({ selectedkg: e.value })}
            >
              <Column
                field="selection"
                selectionMode={"multiple"}
                headerStyle={{ maxWidth: "3em" }}
                style={{ maxWidth: "3em" }}
              ></Column>

              <Column
                headerStyle={{ maxWidth: "3em" }}
                style={{ maxWidth: "3em" }}
                body={this.onIndexTemplate}
              ></Column>

              <Column
                field="buildingname"
                header="Building"
                sortable
                filter
                filterPlaceholder="Search by Building"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                editor={(options) => this.buildingEditor(options)}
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
                editor={(options) => this.textEditor(options)}
              />

              <Column
                field="roomstatusname"
                header="Status"
                sortable
                filter
                filterPlaceholder="Search by Status"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                align="center"
                body={this.allocationStatusTemplate}
              />

              {/* <Column
                field="roomnumber"
                header="Room"
                sortable
                filter
                filterPlaceholder="Search by Room"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "bold" }}
                editor={(options) => this.textEditor(options)}
              /> */}
              <Column
                field="capacity"
                header="Capacity"
                sortable
                filter
                filterPlaceholder="Search by Capacity"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                align="center"
                editor={(options) => this.textEditor(options)}
              />

              <Column
                field="occupancy"
                header="Occupancy"
                sortable
                filter
                filterPlaceholder="Search by Occupancy"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem" }}
                align="center"
                editor={(options) => this.textEditor(options)}
              />
              <Column
                field="tagname"
                header="Tags"
                // sortable
                filter
                filterPlaceholder="Tag Search"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                filterElement={this.tagFilterTemplate}
                body={this.tagBodyTemplate}
                filterField="roomid"
                editor={(props) => this.tagEditor(props)}
                showFilterMatchModes={false}
              />

              <Column
                field="typename"
                header="Type"
                sortable
                filter
                filterPlaceholder="Search by Type"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                editor={(options) => this.typeEditor(options)}
              />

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
              <Column
                rowEditor
                headerStyle={{ maxWidth: "8rem" }}
                style={{ maxWidth: "8rem" }}
                bodyStyle={{ textAlign: "center" }}
                onClick={(event) => this.roweditorclick(event)}
              ></Column>
              <Column
                headerStyle={{ maxWidth: "8rem" }}
                style={{ maxWidth: "8rem" }}
                bodyStyle={{ textAlign: "center" }}
                body={this.deleteTemplate}
              ></Column>
            </DataTable>

            <Dialog
              visible={this.state.addDialog}
              style={{ width: "450px" }}
              header="Add"
              modal
              className="p-fluid"
              footer={this.addDialogFooter}
              onHide={this.hideDialog}
            >
              <div className="field">
                <label htmlFor="roomnumber">Room Number</label>
                <span style={{ color: "red" }}>*</span>
                <InputText
                  id="roomnumber"
                  value={this.state.roomnumber}
                  onChange={(e) => this.onInputChange(e, "roomnumber")}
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

                <label htmlFor="capacity" className="mt-2">
                  Capacity
                </label>
                <span style={{ color: "red" }}>*</span>
                <InputText
                  id="capacity"
                  type="number"
                  value={this.state.capacity}
                  onChange={(e) => this.onInputChange(e, "capacity")}
                />

                <label htmlFor="typeid" className="mt-2">
                  Type
                </label>
                <Dropdown
                  id="typeid"
                  value={this.state.typeid}
                  options={this.state.typelist}
                  optionLabel="typename"
                  optionValue="typeid"
                  placeholder="Select Type"
                  onChange={(event) => this.onTypeChange(event)}
                />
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
                <span>Are you sure you want to delete this Room ? </span>
                <br></br>
                <span> All allotted ITS will be deallocated.</span>
                <div></div>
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
                        <div className="col-12 md:col-7">
                          <InputText
                            disabled
                            id="normalitsname"
                            value={items.itsname}
                          />
                        </div>
                        <div className="col-12 md:col-1">
                          <InputText
                            disabled
                            id="normalitsname"
                            value={items.age}
                          />
                        </div>
                        <div className="col-12 md:col-1">
                          <InputText
                            disabled
                            id="normalitsname"
                            value={items.gender}
                          />
                        </div>
                      </div>
                    ))
                  : null}
              </div>
            </Dialog>

            <Dialog
              visible={this.state.addNormalDialog}
              style={{ width: "750px" }}
              header="Bulk Room Tagging"
              modal
              className="p-fluid"
              footer={this.addNormalDialogFooter}
              onHide={this.hideNormalDialog}
            >
              <div className="field">
                <label htmlFor="buildingid" className="mt-2">
                  Tag
                </label>
                <span style={{ color: "red" }}>*</span>
                <Dropdown
                  id="tagid"
                  value={this.state.tagid}
                  options={this.state.taglist}
                  optionLabel="label"
                  optionValue="value"
                  placeholder="Select Tag"
                  onChange={(event) => this.onTagChange(event)}
                />
                <label htmlFor="roomalloc" className="mt-2">
                  Rooms
                </label>
                <span style={{ color: "red" }}>*</span>

                {this.state.selecteddata.length > 0
                  ? this.state.selecteddata.map((items) => (
                      <div className="p-fluid grid">
                        <div className="col-12 md:col-11">
                          <InputText
                            disabled
                            id="normalitsname"
                            value={
                              items.roomnumber + " (" + items.buildingname + ")"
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
                      </div>
                    ))
                  : null}
                {/* </div> */}
              </div>
            </Dialog>
          </div>
        </div>
      </section>
    );
  }
}

export default Building;
