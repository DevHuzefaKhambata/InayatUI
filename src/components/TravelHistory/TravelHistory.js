//import { CustomerService } from "../Datagrid/CustomerService";
import "primeicons/primeicons.css";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.css";
import "primeicons/primeicons.css";
import React, { Component } from "react";
//import { classNames } from "primereact/utils";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
//import { Dropdown } from "primereact/dropdown";
//import { MultiSelect } from "primereact/multiselect";
import Tippy from "tippy.js";
import axios from "../../axios-api";
import { toast } from "react-toastify";
import "./TravelHistory.css";
import Spinner from "../UI/Spinner/Spinner";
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
// let pwidth = Math.max(
//   body.scrollWidth,
//   body.offsetWidth,
//   html.clientWidth,
//   html.scrollWidth,
//   html.offsetWidth
// );
pheight = (pheight - 390).toString() + "px";
//let mazarITListOpenedFor = 0;
//let regionalListOpenedFor = 0;

class TravelHistory extends Component {
  constructor(props) {
    super(props);
    this.state = {
      travelhistorylist: [],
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

    //new body cells
    this.mazarBodyTemplate = this.mazarBodyTemplate.bind(this);
    this.visitorBodyTemplate = this.visitorBodyTemplate.bind(this);
    this.contactBodyTemplate = this.contactBodyTemplate.bind(this);
    this.visitTypeBodyTemplate = this.visitTypeBodyTemplate.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.exportExcel = this.exportExcel.bind(this);
    this.reset = this.reset.bind(this);
    this.search = this.search.bind(this);
  }

  componentDidMount() {
    document.getElementById("listheight").style.maxHeight = pheight;
  }

  search() {
    this.setState({ loading: true });
    const Param = {
      SearchKey: this.state.globalFilter,
    };
    axios
      .post("/TravelHistory/GetTravelHistory", Param, config)
      .then((res) => {
        let dataList = res.data.result;
        this.setState({
          travelhistorylist: dataList,
          loading: false,
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  renderHeader() {
    return (
      <div className="table-header">
        Travel History{" "}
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
            label="Search"
            className="p-button-rounded ml-2 searchBtn"
            onClick={this.search}
          />
          {/* <Button
            type="button"
            icon="pi pi-file-excel"
            onClick={this.exportExcel}
            className="p-button-success p-mr-2 ml-2"
            data-pr-tooltip="XLS"
          /> */}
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

  onIndexTemplate(data, props) {
    return <React.Fragment>{props.rowIndex + 1}</React.Fragment>;
  }

  mazarBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <span className="p-column-title">Name</span>
        <b>{rowData.mazarName}</b>
      </React.Fragment>
    );
  }

  itsBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Name</span> */}
        {rowData.itsID}
      </React.Fragment>
    );
  }
  

  visitorBodyTemplate(rowData) {
    const src = rowData.managerPhoto;
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Representative12313</span> */}
        <Tippy
          placement="right-start"
          content={
            <img
            alt =""
              src={"data:image/png;base64," + src}
              onError={(e) => (e.target.src = test)}
              width="110"
              height="110"
            />
          }
        >
          <img
            alt={rowData.itsName}
            src={"data:image/png;base64," + src}
            onError={(e) => (e.target.src = test)}
            width="32"
            style={{ verticalAlign: "middle", borderRadius: "2rem" }}
          />
        </Tippy>
        <span className="khName">{rowData.itsName}</span>
        {/* <span className="khPhn">
          {rowData.itsID === "" ? "-" : "( " + rowData.itsID + " )"}
        </span> */}
      </React.Fragment>
    );
  }

  contactBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Name</span> */}
        <span title={rowData.address} className="addresselipses">{rowData.address}</span>
        <span className="d-block">{rowData.emailID}</span>
        <span className="d-block">{rowData.contactNumber}</span>
      </React.Fragment>
    );
  }

  visitTypeBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Name</span> */}
        <span>{rowData.visitType}</span>
      </React.Fragment>
    );
  }

  roomNumberBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Name</span> */}
        <span>{rowData.roomNumber}</span>
      </React.Fragment>
    );
  }

  checkInDateBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <span>{rowData.checkInDate}</span>
      </React.Fragment>
    );
  }

  checkOutDateBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <span>{rowData.checkOutDate}</span>
      </React.Fragment>
    );
  }

  warningBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <span>{rowData.warning}</span>
      </React.Fragment>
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
      this.setState({loading:true});
    if (this.dt) {
      let filteredData = this.dt.processData();

      if (filteredData && filteredData.length !== this.state.totalFilteredValue)
        this.setState({
          totalFilteredValue: filteredData ? filteredData.length : 0
        });
        this.setState({loading:false})
    }
    else
    {
      this.setState({loading:false})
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

    return (
      <section onClick={() => this.CloseNav()} className="middleContainer">
        {this.state.loading === true ? <Spinner /> : null}
        <div className="onlieStatusPageContainer">
          <div className="container-fluid h-100">
            <div className="row h-100">
              <div className="col-12 h-100">
                <div className="wrapper h-100">
                  <div id="listheight" className="datatable-doc-demo">
                    <div className="card">
                      <DataTable
                        ref={(el) => (this.dt = el)}
                        //lazy
                        value={this.state.travelhistorylist}
                        scrollable
                        scrollHeight={pheight}
                        onValueChange={() => this.setFilters()} //onFilter={(e) => this.setFilters(e.filters)}
                        header={header}
                        className="p-datatable-customers p-datatable-striped p-datatable-sm"
                        dataKey="id"
                        rowHover
                        //globalFilter={this.state.globalFilter}
                        paginator
                        rows={50}
                        emptyMessage="No data found"
                        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
                        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                        rowsPerPageOptions={this.state.travelhistorylist.length > 50 ?[
                          10,
                          25,
                          50,
                          100,
                          500,
                          1000
                          
                        ]:[]}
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
                          sortField="itsID"
                          filterField="itsID"
                          header="ITS"
                          headerStyle={{ width: "7em" }}
                          body={this.itsBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="ITS"
                        />
                        <Column
                          sortField="itsName"
                          filterField="itsName"
                          header="Name"
                          body={this.visitorBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search by Name"
                        />
                        <Column
                          sortField="address"
                          filterField="address"
                          header="Contact"
                          body={this.contactBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search by Address"
                          onSort={() => this.setSort()}
                        />

                        <Column
                          sortField="visitType"
                          filterField="visitType"
                          header="Visit Type"
                          body={this.visitTypeBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search"
                          headerStyle={{ width: "12em" }}
                        />

                        <Column
                          sortField="roomNumber"
                          filterField="roomNumber"
                          header="Room"
                          body={this.roomNumberBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search"
                          headerStyle={{ width: "12em" }}
                        />

                        <Column
                          field="checkInDate"
                          header="Arrival Date"
                          headerStyle={{ width: "12em" }}
                          body={this.checkInDateBodyTemplate}
                          //sortable
                        />

                        <Column
                          field="checkOutDate"
                          header="Departure Date"
                          headerStyle={{ width: "12em" }}
                          body={this.checkOutDateBodyTemplate}
                          //sortable
                        />

                        <Column
                          sortField="warning"
                          filterField="warning"
                          header="Warning"
                          body={this.warningBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search"
                          headerStyle={{ width: "12em" }}
                        />

                        {/* <Column
                          field="onlineITSfetching"
                          header="Warning"
                          headerStyle={{ width: "10em", textAlign: "center" }}
                          bodyStyle={{
                            textAlign: "center",
                            overflow: "visible",
                          }}
                          body={this.onlineITSfetchingBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search by Mazar"
                        /> */}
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
export default TravelHistory;
