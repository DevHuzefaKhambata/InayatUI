import "primeicons/primeicons.css";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.css";
import "primeflex/primeflex.css";
// import '../../index.css';
import ReactDOM from "react-dom";

import React, { Component } from "react";
import { FilterMatchMode, FilterOperator } from "primereact/api";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { ProgressBar } from "primereact/progressbar";
import { Calendar } from "primereact/calendar";
import { MultiSelect } from "primereact/multiselect";
import { Slider } from "primereact/slider";
import { CustomerService } from "./CustomerService";
import Tippy from "@tippy.js/react";
import axios from "../../axios-api";
import { toast } from "react-toastify";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import { exportDataGrid } from "devextreme/excel_exporter";
// import DatePicker from "react-datepicker";
import { classNames } from "primereact/utils";
import "./DataTableDemo.css";

import $ from "jquery";

const test = require("../../styles/img/user.png"); //require("./xuxuefeng.png")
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
let width = $(document).width();
let regionalListOpenedFor = 0;
let tagListOpenedFor = 0;
let selectedRolesforedit2 = [];
let selectedTagsforedit2 = [];
let activestatusnamefilter = ["Active"];
let vyear = 0;
export class DataTableDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {
      customers: null,
      selectedCustomers: null,
      filters: {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        itsname: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        itsid: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        age: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }],
        },
        farighyear: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }],
        },
        farighdarajah: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }],
        },
        farighclassmateyear: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }],
        },
        yearsinkhd: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }],
        },
        vazifa: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }],
        },
        organisation: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        qualification: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        arabicname: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        pemailid: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        oemailid: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        statusname: { value: null, matchMode: FilterMatchMode.IN },
        mauzename: { value: null, matchMode: FilterMatchMode.IN },
        designationname: { value: null, matchMode: FilterMatchMode.IN },
        jameadegreename: { value: null, matchMode: FilterMatchMode.IN },
        departmentname: { value: null, matchMode: FilterMatchMode.IN },
        tagname: { value: null, matchMode: FilterMatchMode.IN },
        activestatusname: {
          value: activestatusnamefilter,
          matchMode: FilterMatchMode.IN,
        },
        mauzestartdate: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }],
        },
        //   'activestatusname': {operator: FilterOperator.AND, constraints: [
        //     {value: 'Prime', matchMode: FilterMatchMode.STARTS_WITH},
        //     {value: 'React', matchMode: FilterMatchMode.CONTAINS}
        // ]}
      },
      globalFilterValue: "",
      loading: true,
      datalist: [],
      totalRecords: 0,
      totalFilteredValue: 0,
      statuslist: [],
      designationlist: [],
      departmentlist: [],
      taglist: [],
      jameadegreelist: [],
      activestatuslist: [],
      mauzelist: [],
      selectedRolesforedit: [],
      selectedRoles: null,
      selectedTagsforedit: [],
      selectedTags: null,
      vyear: 0,
      gender:'M',
      
      yearlist: [
        "2021",
        "2022",
        "2023",
        "2024",
        "2025",
        "2026",
        "2027",
        "2028",
        "2029",
        "2030",
      ],
      genderlist: [
        "Male",
        "Female",
        "All"
      ],
      columnsMain: [
        "Name",
        "ITSID",
        "Age",
        "Gender",
        "Mauze",
        "Mauze Start Date",
        "Mauze Duration",
        "Designation",
        "Department",
        "Mobile",
        "Personal Email",
        "Office Email",
        "Arabic Name",
        "Vatan",
        "Idara",
        "Status",
        "Active Status",
        "Farigh Darajah",
        "Jamea Degree",
        "Farigh Year",
        "Class Farigh Year",
        "Years In Khidmat",
        "Vazifa",
        "Qualification",
        "Organisation",
        "Title",
        "Tags",
      ],
      columnsOnload: [
        "Name",
        "ITSID",
        // "Age",
        "Mauze",
        // "Mauze Start Date",
        "Designation",
        "Department",
        "Mobile",
        // "Tags",
        // "Personal Email",
        //"Office Email",
      ],
      selectedkg: [],
      columns: [],
      date1: "",
    };

    this.onGlobalFilterChange = this.onGlobalFilterChange.bind(this);
    this.managerBodyTemplate = this.managerBodyTemplate.bind(this);
    this.mobileBodyTemplate = this.mobileBodyTemplate.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.departmentBodyTemplate = this.departmentBodyTemplate.bind(this);
    this.tagBodyTemplate = this.tagBodyTemplate.bind(this);
    this.statusFilterTemplate = this.statusFilterTemplate.bind(this);
    this.mauzeFilterTemplate = this.mauzeFilterTemplate.bind(this);
    this.designationFilterTemplate = this.designationFilterTemplate.bind(this);
    this.departmentFilterTemplate = this.departmentFilterTemplate.bind(this);
    this.tagFilterTemplate = this.tagFilterTemplate.bind(this);
    this.degreeFilterTemplate = this.degreeFilterTemplate.bind(this);
    this.reset = this.reset.bind(this);
    this.exportExcel = this.exportExcel.bind(this);
    this.onRowEditComplete = this.onRowEditComplete.bind(this);
    this.onRoleFilterChange = this.onRoleFilterChange.bind(this);
    this.onTagFilterChange = this.onTagFilterChange.bind(this);
    this.activestatusFilterTemplate =
      this.activestatusFilterTemplate.bind(this);
    this.dateBodyTemplate = this.dateBodyTemplate.bind(this);
    this.dateFilterTemplate = this.dateFilterTemplate.bind(this);
    this.monthNavigatorTemplate = this.monthNavigatorTemplate.bind(this);
    this.yearNavigatorTemplate = this.yearNavigatorTemplate.bind(this);
  }

  componentDidMount() {
    this.setState({ columns: this.state.columnsOnload, loading: true });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      ID: 0,
    };
    axios
      .post("/HRData/GetHRData", Param, config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          datalist: this.getdate(dataList),
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
          vyear: dataList[0].vyear,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/HRData/GetAllDropdownList", config)
      .then((res) => {
        const dataList = res.data;
        this.setState({
          statuslist: dataList.statuslist,
          designationlist: dataList.designationlist,
          departmentlist: dataList.departmentlist,
          jameadegreelist: dataList.jameadegreelist,
          mauzelist: dataList.mauzelist,
          activestatuslist: dataList.activestatuslist,
          taglist: dataList.taglist,
          //loading: false,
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
    });
    this.dt.reset();
  }
  exportExcel2(e) {
    var workbook = new Workbook();
    var worksheet = workbook.addWorksheet("Worksheet name");

    worksheet.columns = [
      { header: "Id", key: "id", width: 10 },
      { header: "Product Code", key: "pcode", width: 20 },
      { header: "Image", key: "image", width: 50 },
    ];
    var myBase64Image = "data:image/png;base64," + this.state.datalist[0].photo;
    var imageId2 = workbook.addImage({
      base64: myBase64Image,
      extension: "png",
    });

    //worksheet.addImage(imageId2, "A1:A1");
    worksheet.addImage(imageId2, {
      tl: { col: 2, row: 2 },
      ext: { width: 50, height: 50 },
    });
    worksheet.getRow(1).height = 50;
    //worksheet.getRow(1).width = 50;
    var buff = workbook.xlsx.writeBuffer().then(function (data) {
      var blob = new Blob([data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      saveAs(blob, "KGData" + ".xlsx");
    });
  }
  exportExcel(e) {
    if (this.dt) {
      let filteredData = [];
      //let filteredData
      let tempindex = -1;
      let TempList = [];
      if (
        this.state.selectedkg.length > 0 &&
        this.state.selectedkg.length != this.dt.processedData().length
      ) {
        for (let i in this.state.selectedkg) {
          tempindex = this.dt
            .processedData()
            .findIndex((x) => x.itsid === this.state.selectedkg[i].itsid);
          if (tempindex != -1) {
            filteredData.push(this.dt.processedData()[tempindex]);
          }
        }
      } else {
        filteredData = this.dt.processedData();
      }
      for (let i in filteredData) {
        let department = "";
        for (let v in filteredData[i].departmentlist) {
          department =
            department +
            (v != 0 ? "/" : "") +
            filteredData[i].departmentlist[v].label;
        }

        let tags = "";
        for (let v in filteredData[i].taglist) {
          tags = tags + (v != 0 ? "/" : "") + filteredData[i].taglist[v].label;
        }

        TempList.push({
          Sr: parseInt(i) + 1,
          Photo: filteredData[i].photo,
          Name: filteredData[i].itsname,
          ITSID: filteredData[i].itsid,
          Age: filteredData[i].age,
          Gender: filteredData[i].gender,
          Mauze: filteredData[i].mauzename,
          "Mauze Start Date": filteredData[i].mauzestartdate,
          "Mauze Duration": filteredData[i].duration,
          Designation: filteredData[i].designationname,
          Department: department,
          Mobile: filteredData[i].mobileno,
          Pemailid: filteredData[i].pemailid,
          Oemailid: filteredData[i].oemailid,
          ArabicName: filteredData[i].arabicname,
          Vatan: filteredData[i].vatan,
          Idara: filteredData[i].idara,
          Status: filteredData[i].statusname,
          ActiveStatus: filteredData[i].activestatusname,
          "Farigh Darajah": filteredData[i].farighdarajah,
          "Jamea Degree": filteredData[i].jameadegreename,
          "Farigh Year": filteredData[i].farighyear,
          "Class Farigh Year": filteredData[i].farighclassmateyear,
          "Years In Khidmat": filteredData[i].yearsinkhd,
          Vazifa: filteredData[i].vazifa,
          Organisation: filteredData[i].organisation,
          Qualification: filteredData[i].qualification,
          Title: filteredData[i].title,
          Tags: tags,
        });
      }

      var workbook = new Workbook();
      var worksheet = workbook.addWorksheet("Data");
      var templist = [];
      templist.push({ header: "Sr", key: "Sr", width: 10 });
      templist.push({ header: "Photo", key: "" });
      templist.push({ header: "Name", key: "Name" });
      for (let i in this.state.columns) {
        if (this.state.columns[i] === "ITSID") {
          templist.push({ header: "ITSID", key: "ITSID" });
        } else if (this.state.columns[i] === "Age") {
          templist.push({ header: "Age", key: "Age" });
        } else if (this.state.columns[i] === "Gender") {
          templist.push({ header: "Gender", key: "Gender" });
        } else if (this.state.columns[i] === "Mauze") {
          templist.push({ header: "Mauze", key: "Mauze" });
        } else if (this.state.columns[i] === "Designation") {
          templist.push({ header: "Designation", key: "Designation" });
        } else if (this.state.columns[i] === "Department") {
          templist.push({ header: "Department", key: "Department" });
        } else if (this.state.columns[i] === "Mobile") {
          templist.push({ header: "Mobile", key: "Mobile" });
        } else if (this.state.columns[i] === "Personal Email") {
          templist.push({ header: "Personal Email", key: "Pemailid" });
        } else if (this.state.columns[i] === "Office Email") {
          templist.push({ header: "Office Email", key: "Oemailid" });
        } else if (this.state.columns[i] === "Arabic Name") {
          templist.push({ header: "Arabic Name", key: "ArabicName" });
        } else if (this.state.columns[i] === "Vatan") {
          templist.push({ header: "Vatan", key: "Vatan" });
        } else if (this.state.columns[i] === "Idara") {
          templist.push({ header: "Idara", key: "Idara" });
        } else if (this.state.columns[i] === "Status") {
          templist.push({ header: "Status", key: "Status" });
        } else if (this.state.columns[i] === "Active Status") {
          templist.push({ header: "Active Status", key: "ActiveStatus" });
        } else if (this.state.columns[i] === "Farigh Darajah") {
          templist.push({ header: "Farigh Darajah", key: "Farigh Darajah" });
        } else if (this.state.columns[i] === "Jamea Degree") {
          templist.push({ header: "Jamea Degree", key: "Jamea Degree" });
        } else if (this.state.columns[i] === "Farigh Year") {
          templist.push({ header: "Farigh Year", key: "Farigh Year" });
        } else if (this.state.columns[i] === "Class Farigh Year") {
          templist.push({
            header: "Class Farigh Year",
            key: "Class Farigh Year",
          });
        } else if (this.state.columns[i] === "Years In Khidmat") {
          templist.push({
            header: "Years In Khidmat",
            key: "Years In Khidmat",
          });
        } else if (this.state.columns[i] === "Vazifa") {
          templist.push({ header: "Vazifa", key: "Vazifa" });
        } else if (this.state.columns[i] === "Qualification") {
          templist.push({ header: "Qualification", key: "Qualification" });
        } else if (this.state.columns[i] === "Organisation") {
          templist.push({ header: "Organisation", key: "Organisation" });
        } else if (this.state.columns[i] === "Title") {
          templist.push({ header: "Title", key: "Title" });
        } else if (this.state.columns[i] === "Mauze Start Date") {
          templist.push({
            header: "Mauze Start Date",
            key: "Mauze Start Date",
          });
        } else if (this.state.columns[i] === "Mauze Duration") {
          templist.push({ header: "Mauze Duration", key: "Mauze Duration" });
        } else if (this.state.columns[i] === "Tags") {
          templist.push({ header: "Tags", key: "Tags" });
        }
      }
      worksheet.columns = templist;
      //   [
      //   { header: "Sr", key: "Sr", width: 10 },
      //   { header: "Photo", key: "" },
      //   { header: "Name", key: "Name" },
      //   { header: "ITSID", key: "ITSID" },
      //   { header: "Age", key: "Age" },
      //   { header: "Mauze", key: "Mauze" },
      //   { header: "Designation", key: "Designation" },
      //   { header: "Department", key: "Department" },
      //   { header: "Mobile", key: "Mobile" },
      //   { header: "Personal Email", key: "Pemailid" },
      //   { header: "Office Email", key: "Oemailid" },
      //   { header: "Arabic Name", key: "ArabicName" },
      //   { header: "Vatan", key: "Vatan" },
      //   { header: "Idara", key: "Idara" },
      //   { header: "Status", key: "Status" },
      //   { header: "Active Status", key: "ActiveStatus" },
      //   { header: "Farigh Darajah", key: "Farigh Darajah" },
      //   { header: "Jamea Degree", key: "Jamea Degree" },
      //   { header: "Farigh Year", key: "Farigh Year" },
      //   { header: "Class Farigh Year", key: "Class Farigh Year" },
      //   { header: "Years In Khidmat", key: "Years In Khidmat" },
      //   { header: "Vazifa", key: "Vazifa" },
      //   { header: "Organisation", key: "Organisation" },
      //   { header: "Qualification", key: "Qualification" },
      // ]

      worksheet.addRows(TempList);
      for (let i in TempList) {
        var myBase64Image = "data:image/png;base64," + TempList[i].Photo;
        var imageId2 = workbook.addImage({
          base64: myBase64Image,
          extension: "png",
        });

        //worksheet.addImage(imageId2, "A1:A1");
        worksheet.addImage(imageId2, {
          tl: { col: 1, row: parseInt(i) + 1 },
          ext: { width: 40, height: 40 },
        });
        worksheet.getRow(parseInt(i) + 2).height = 30;
      }

      var buff = workbook.xlsx.writeBuffer().then(function (data) {
        var blob = new Blob([data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        saveAs(blob, "KGData" + ".xlsx");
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
  // getCustomers(data) {
  //   debugger;
  //   return [...(data || [])].map((d) => {
  //     d.date = new Date(d.date);
  //     return d;
  //   });
  // }

  // formatDate(value) {
  //   debugger;
  //   return value.toLocaleDateString("en-US", {
  //     day: "2-digit",
  //     month: "2-digit",
  //     year: "numeric",
  //   });
  // }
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

  managerBodyTemplate(rowData, props) {
    const src = rowData.photo;
    return (
      <React.Fragment>
        {/* <span className="p-column-title">Representative12313</span> */}
        <div className="mr-2">{props.rowIndex + 1 + ". "}</div>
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
            alt={rowData.itsname}
            src={"data:image/png;base64," + src}
            onError={(e) => (e.target.src = test)}
            width="32"
            style={{ verticalAlign: "middle", borderRadius: "2rem" }}
          />
        </Tippy>
        <span className="ml-2 khName">
          <b>{rowData.itsname}</b>
        </span>
        {/* <span className="khPhn">
              {rowData.managerMobile === ""
                ? "-"
                : "( " + rowData.managerMobile + " )"}
            </span> */}
      </React.Fragment>
    );
  }

  mobileBodyTemplate(rowData) {
    return (
      <React.Fragment>
        <div className="">
          <b>{rowData.itsid}</b>
          <br />
        </div>
      </React.Fragment>
    );
  }

  onIndexTemplate(data, props) {
    return <React.Fragment>{props.rowIndex + 1}</React.Fragment>;
  }

  departmentBodyTemplate(rowData, props) {
    return (
      <React.Fragment>
        <div>
          {rowData.departmentlist.map((items) => (
            <div>{items.label}</div>
          ))}
        </div>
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
  statusFilterTemplate(options) {
    return (
      <React.Fragment>
        {/* <div className="mb-3 font-bold">Agent Picker</div> */}
        <MultiSelect
          value={options.value}
          options={this.state.statuslist}
          //   itemTemplate={this.representativesItemTemplate}
          onChange={(e) => options.filterCallback(e.value)}
          optionLabel="label"
          optionValue="label"
          placeholder="All"
          className="p-column-filter"
          maxSelectedLabels={3}
        />
      </React.Fragment>
    );
  }
  activestatusFilterTemplate(options) {
    return (
      <React.Fragment>
        {/* <div className="mb-3 font-bold">Agent Picker</div> */}
        <MultiSelect
          value={options.value}
          options={this.state.activestatuslist}
          //   itemTemplate={this.representativesItemTemplate}
          onChange={(e) => options.filterCallback(e.value)}
          optionLabel="label"
          optionValue="label"
          placeholder="All"
          className="p-column-filter"
          maxSelectedLabels={3}
        />
      </React.Fragment>
    );
  }
  mauzeFilterTemplate(options) {
    return (
      <React.Fragment>
        <MultiSelect
          value={options.value}
          options={this.state.mauzelist}
          onChange={(e) => options.filterCallback(e.value)}
          optionLabel="label"
          optionValue="label"
          placeholder="All"
          className="p-column-filter"
          maxSelectedLabels={3}
        />
      </React.Fragment>
    );
  }
  designationFilterTemplate(options) {
    return (
      <React.Fragment>
        <MultiSelect
          value={options.value}
          options={this.state.designationlist}
          onChange={(e) => options.filterCallback(e.value)}
          optionLabel="label"
          optionValue="label"
          placeholder="All"
          className="p-column-filter"
          maxSelectedLabels={3}
        />
      </React.Fragment>
    );
  }
  departmentFilterTemplate(options) {
    return (
      <React.Fragment>
        {/* <MultiSelect
              value={options.value}
              options={this.state.departmentlist}
              onChange={(e) => options.filterCallback(e.value)}
              optionLabel="label"
              optionValue="label"
              placeholder="All"
              className="p-column-filter"
              maxSelectedLabels={3}
            /> */}
        <MultiSelect
          className="p-column-filter"
          value={this.state.selectedRoles}
          options={this.state.departmentlist}
          onChange={this.onRoleFilterChange}
          // itemTemplate={this.roleItemTemplate}
          placeholder="All"
          optionLabel="label"
          optionValue="value"
        />
      </React.Fragment>
    );
  }

  tagFilterTemplate(options) {
    return (
      <React.Fragment>
        <MultiSelect
          className="p-column-filter"
          value={this.state.selectedTags}
          options={this.state.taglist}
          onChange={this.onTagFilterChange}
          // itemTemplate={this.roleItemTemplate}
          placeholder="All"
          optionLabel="label"
          optionValue="value"
        />
      </React.Fragment>
    );
  }
  degreeFilterTemplate(options) {
    return (
      <React.Fragment>
        <MultiSelect
          value={options.value}
          options={this.state.jameadegreelist}
          onChange={(e) => options.filterCallback(e.value)}
          optionLabel="label"
          optionValue="label"
          placeholder="All"
          className="p-column-filter"
          maxSelectedLabels={3}
        />
      </React.Fragment>
    );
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

  statusEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={options.value}
        options={this.state.statuslist}
        optionLabel="label"
        optionValue="label"
        onChange={(e) => options.editorCallback(e.value)}
        placeholder="Select a Status"
        itemTemplate={(option) => {
          return <span>{option.label}</span>;
        }}
      />
    );
  }

  activestatusEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={options.value}
        options={this.state.activestatuslist}
        optionLabel="label"
        optionValue="label"
        onChange={(e) => options.editorCallback(e.value)}
        placeholder="Select an active Status"
        itemTemplate={(option) => {
          return <span>{option.label}</span>;
        }}
      />
    );
  }

  mauzeEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={options.value}
        options={this.state.mauzelist}
        optionLabel="label"
        optionValue="label"
        onChange={(e) => options.editorCallback(e.value)}
        placeholder="Select a Mauze"
        itemTemplate={(option) => {
          return <span>{option.label}</span>;
        }}
      />
    );
  }

  mauzestartdateEditor(options) {
    //this.setState({date:new Date(event.rowData.mauzestartdate)})
    return (
      // <DatePicker
      //   selected={
      //     this.state.date1 === "" || this.state.date1 === null
      //       ? new Date(event.rowData.mauzestartdate)
      //       : this.state.date1
      //   }
      //   //showTimeSelect
      //   //timeIntervals={30}
      //   //timeCaption="Time"
      //   dateFormat="d MMM, yyyy"
      //   todayButton="Today"
      //   //isClearable
      //   showPopperArrow={false}
      //   className="calendarIcon form-control"
      //   showYearDropdown
      //   scrollableYearDropdown
      //   showMonthDropdown
      //   onChange={(date) => this.setEndDate(date)}
      // />
      <Calendar
        id="basic"
        monthNavigator
        yearNavigator
        yearRange="2022:2050"
        //value={new Date(event.rowData.mauzestartdate)}
        value={options.value}
        onChange={(e) => this.setState({ date1: e.value })}
        //onChange={(e) => options.filterCallback(e.value, options.index)}
        monthNavigatorTemplate={this.monthNavigatorTemplate}
        yearNavigatorTemplate={this.yearNavigatorTemplate}
      />
    );
  }

  setEndDate = (date) => {
    if (date == null) {
      this.setState({ date1: date });
    } else {
      this.setState({ date1: date });
    }
  };

  designationEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={options.value}
        options={this.state.designationlist}
        optionLabel="label"
        optionValue="label"
        onChange={(e) => options.editorCallback(e.value)}
        placeholder="Select a Designation"
        itemTemplate={(option) => {
          return <span>{option.label}</span>;
        }}
      />
    );
  }

  jameadegreeEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={options.value}
        options={this.state.jameadegreelist}
        optionLabel="label"
        optionValue="label"
        onChange={(e) => options.editorCallback(e.value)}
        placeholder="Select a Jamea Degree"
        itemTemplate={(option) => {
          return <span>{option.label}</span>;
        }}
      />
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
    const Param = {
      itsid: newData.itsid,
      mauzename: newData.mauzename,
      designationname: newData.designationname,
      statusname: newData.statusname,
      mobileno: newData.mobileno,
      age: newData.age,
      farighdarajah: parseInt(newData.farighdarajah),
      farighyear: parseInt(newData.farighyear),
      farighclassmateyear: parseInt(newData.farighclassmateyear),
      jameadegreename: newData.jameadegreename,
      activestatusname: newData.activestatusname,
      oemailid: newData.oemailid,
      mauzestartdate: this.state.date1,
    };
    axios
      .post("/HRData/UpdateHRData", Param, config)
      .then((res) => {
        //this.setState({ userlist: userlist });
        //let userlist = this.state.datalist;
        //userlist[itsidindex] = res.data.result[0];
        //this.setState({ datalist: tempdata });
        if (res.data.result === 1) {
          const Param = {
            ID: parseInt(this.state.vyear),
            gender: this.state.gender,
          };
          axios
            .post("/HRData/GetHRData", Param, config)
            .then((res) => {
              const dataList = res.data.result;
              this.setState({
                datalist: this.getdate(dataList),
                date1: "",
                loading: false,
                //totalRecords: dataList.length,
                //totalFilteredValue: dataList.length,
                //vyear: dataList[0].vyear.toString(),
              });
            })
            .catch((err) => {
              toast.error("Error in accessing data");
              this.setState({ loading: false });
            });
          //this.setState({ datalist: tempdata, loading: false });
          toast.success("Data updated successfully");
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  onYearChange(e) {
    const ID = e.value;
    vyear = ID;
    this.setState({ vyear: ID, loading: true });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      ID: parseInt(ID),
      gender: this.state.gender,
    };
    axios
      .post("/HRData/GetHRData", Param, config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          datalist: this.getdate(dataList),
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
          vyear: dataList[0].vyear.toString(),
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  onGenderChange(e) {
    
    const gender = e.value;//(e.value === 'Male' ?'M':e.value === 'Female' ? 'F':'A');
    this.setState({ gender: gender, loading: true });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      ID: parseInt(this.state.vyear),
      gender : gender
    };
    axios
      .post("/HRData/GetHRData", Param, config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          datalist: this.getdate(dataList),
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
          vyear: dataList[0].vyear.toString(),
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  renderHeader() {
    return (
      <div className="flex justify-content-between align-items-center">
        {$(document).width() > 750 ? (
          <>
            <h5 className="m-0">
              Khidmatguzars{" "}
              {"( " +
                this.state.totalFilteredValue +
                " of " +
                this.state.totalRecords +
                " )"}
            </h5>

            <MultiSelect
              value={this.state.columns}
              options={this.state.columnsMain}
              // optionLabel="field"
              //       optionValue="field"
              onChange={(e) => this.setState({ columns: e.value })}
              placeholder="Select a Column"
              maxSelectedLabels={3}
              style={{ width: "15%" }}
            />
            <Dropdown
              value={this.state.vyear}
              options={this.state.yearlist}
              optionLabel=""
              optionValue=""
              onChange={(event) => this.onYearChange(event)}
              placeholder="Vazifa Year"
              style={{ width: "15%" }}
            />

            <Dropdown
              value={this.state.gender}
              options={this.state.genderlist}
              optionLabel=""
              optionValue=""
              onChange={(event) => this.onGenderChange(event)}
              placeholder="Gender"
              style={{ width: "15%" }}
            />

            <span className="p-input-icon-left">
              <i className="pi pi-search" />
              <InputText
                value={this.state.globalFilterValue}
                onChange={this.onGlobalFilterChange}
                placeholder="Keyword Search"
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
          </>
        ) : (
          <>
            <MultiSelect
              value={this.state.columns}
              options={this.state.columnsMain}
              // optionLabel="field"
              //       optionValue="field"
              onChange={(e) => this.setState({ columns: e.value })}
              placeholder="Select a Column"
              maxSelectedLabels={3}
              style={{ width: "15%" }}
            />
            <Dropdown
              value={this.state.vyear}
              options={this.state.yearlist}
              optionLabel=""
              optionValue=""
              onChange={(event) => this.onYearChange(event)}
              placeholder="Vazifa Year"
              style={{ width: "15%" }}
            />

            <span className="p-input-icon-left">
              <i className="pi pi-search" />
              {/* <InputText
            value={this.state.globalFilterValue}
            onChange={this.onGlobalFilterChange}
            placeholder="Keyword Search"
            style={{width:"40%"}}
            className="ml-2"
          /> */}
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
          </>
        )}
      </div>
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

  onRoleFilterChange(event) {
    let filteredData = [];
    let originalData = this.state.datalist; //this.dt.processData();
    let tempindex = -1;
    for (var i = 0; i < event.value.length; i++) {
      for (var j = 0; j < originalData.length; j++) {
        tempindex = originalData[j].departmentlist.findIndex(
          (x) => x.value === event.value[i]
        );
        if (tempindex !== -1) {
          filteredData.push(originalData[j].itsid);
        }
      }
    }
    if (event.value.length > 0 && filteredData.length < 1) {
      filteredData.push(0);
    }

    this.dt.filter(filteredData, "itsid", "in");
    this.setState({ selectedRoles: event.value });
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
          filteredData.push(originalData[j].itsid);
        }
      }
    }
    if (event.value.length > 0 && filteredData.length < 1) {
      filteredData.push(0);
    }

    this.dt.filter(filteredData, "itsid", "in");
    this.setState({ selectedTags: event.value });
  }

  departmentEditor(props) {
    let prvitsid = regionalListOpenedFor;
    regionalListOpenedFor = props.rowData["itsid"];
    let selectedrolelist = [];
    const itsidindex = this.state.datalist.findIndex(
      (x) => x.itsid === regionalListOpenedFor
    );

    if (prvitsid !== regionalListOpenedFor) {
      selectedRolesforedit2 = [];
    }

    if (selectedRolesforedit2.length < 1) {
      for (
        var i = 0;
        i < this.state.datalist[itsidindex].departmentlist.length;
        i++
      ) {
        selectedrolelist.push(
          this.state.datalist[itsidindex].departmentlist[i].value
        );
      }
      selectedRolesforedit2 = selectedrolelist;
    }
    //this.setState({selectedRolesforedit:selectedrolelist})
    return (
      <MultiSelect
        className="p-column-filter"
        value={selectedRolesforedit2}
        options={this.state.departmentlist}
        onChange={(e) => this.onregionalEditorValueChange(e.value)}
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
          // <span className={`product-badge status-${option.itsID}`}>{option.itsName}</span>
        }}
        // placeholder={role}
        optionLabel="label"
        optionValue="value"
      />
    );
  }

  tagEditor(props) {
    let prvitsid = tagListOpenedFor;
    tagListOpenedFor = props.rowData["itsid"];
    let selectedrolelist = [];
    const itsidindex = this.state.datalist.findIndex(
      (x) => x.itsid === tagListOpenedFor
    );

    if (prvitsid !== tagListOpenedFor) {
      selectedTagsforedit2 = [];
    }

    if (selectedTagsforedit2.length < 1) {
      for (var i = 0; i < this.state.datalist[itsidindex].taglist.length; i++) {
        selectedrolelist.push(this.state.datalist[itsidindex].taglist[i].value);
      }
      selectedTagsforedit2 = selectedrolelist;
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
          // <span className={`product-badge status-${option.itsID}`}>{option.itsName}</span>
        }}
        // placeholder={role}
        optionLabel="label"
        optionValue="value"
      />
    );
  }

  onregionalEditorValueChange(value) {
    selectedRolesforedit2 = value;
    this.setState({ selectedRolesforedit: [] });

    const itsidindex = this.state.datalist.findIndex(
      (x) => x.itsid === regionalListOpenedFor
    );
    if (itsidindex !== -1) {
      let rolelist = [];
      for (var i = 0; i < value.length; i++) {
        rolelist.push({ roleid: value[i] });
      }
      this.setState({ loading: true });
      const config = {
        headers: { Authorization: `Bearer ${localStorage.token}` },
      };
      const Param = {
        rolelist: rolelist,
        ITSID: regionalListOpenedFor,
      };
      axios
        .post("/HRData/UpdateDepartment", Param, config)
        .then((res) => {
          const Param = {
            ID: parseInt(this.state.vyear),
            gender: this.state.gender,
          };
          axios
            .post("/HRData/GetHRData", Param, config)
            .then((res) => {
              const dataList = res.data.result;
              this.setState({
                datalist: this.getdate(dataList),
                loading: false,
                //totalRecords: dataList.length,
                //totalFilteredValue: dataList.length,
                //vyear: dataList[0].vyear.toString(),
              });
            })
            .catch((err) => {
              toast.error("Error in accessing data");
              this.setState({ loading: false });
            });
          //this.setState({ userlist: userlist });
          // let userlist = this.state.datalist;
          // userlist[itsidindex] = res.data.result[0];
          regionalListOpenedFor = 0;
          // if(res.data.result[0].departmentlist.length < 1)
          // {
          //   window.location.reload();
          // }
          //this.setState({ datalist: userlist, loading: false });
          toast.success("Data updated successfully");
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
    }
  }

  ontagEditorValueChange(value) {
    selectedTagsforedit2 = value;
    this.setState({ selectedTagsforedit: [] });

    const itsidindex = this.state.datalist.findIndex(
      (x) => x.itsid === tagListOpenedFor
    );
    if (itsidindex !== -1) {
      let rolelist = [];
      for (var i = 0; i < value.length; i++) {
        rolelist.push({ roleid: value[i] });
      }
      this.setState({ loading: true });
      const config = {
        headers: { Authorization: `Bearer ${localStorage.token}` },
      };
      const Param = {
        rolelist: rolelist,
        ITSID: tagListOpenedFor,
      };
      axios
        .post("/HRData/UpdateTag", Param, config)
        .then((res) => {
          const Param = {
            ID: parseInt(this.state.vyear),
            gender: this.state.gender
          };
          axios
            .post("/HRData/GetHRData", Param, config)
            .then((res) => {
              const dataList = res.data.result;
              this.setState({
                datalist: this.getdate(dataList),
                loading: false,
              });
            })
            .catch((err) => {
              toast.error("Error in accessing data");
              this.setState({ loading: false });
            });
          tagListOpenedFor = 0;
          toast.success("Data updated successfully");
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
    }
  }

  dateBodyTemplate(rowData) {
    if (rowData.mauzestartdate.toDateString() === "Invalid Date") {
      return "";
    } else {
      return this.formatDate(rowData.mauzestartdate);
    }
  }

  dateFilterTemplate(options) {
    return (
      <Calendar
        value={options.value}
        onChange={(e) => options.filterCallback(e.value, options.index)}
        dateFormat="mm/dd/yy"
        placeholder="mm/dd/yyyy"
        mask="99/99/9999"
        monthNavigator
        yearNavigator
        yearRange="2022:2050"
        monthNavigatorTemplate={this.monthNavigatorTemplate}
        yearNavigatorTemplate={this.yearNavigatorTemplate}
      />
    );
  }
  // dateBodyTemplate(rowData) {
  //   debugger;
  //   return new Date(rowData.mauzestartdate); //this.formatDate(rowData.mauzestartdate);
  // }

  // dateFilterTemplate(options) {
  //   debugger;
  //   return (
  //     // <DatePicker
  //     //   //selected= {this.state.date1 === "" || this.state.date1 === null? new Date(event.rowData.mauzestartdate):this.state.date1}
  //     //   //showTimeSelect
  //     //   //timeIntervals={30}
  //     //   //timeCaption="Time"
  //     //   dateFormat="d MMM, yyyy"
  //     //   todayButton="Today"
  //     //   //isClearable
  //     //   showPopperArrow={false}
  //     //   className="calendarIcon form-control"
  //     //   showYearDropdown
  //     //   scrollableYearDropdown
  //     //   showMonthDropdown
  //     //   onChange={(e) => options.filterCallback(e.value, options.index)}
  //     // />
  //     <Calendar
  //       value={options.value}
  //       onChange={(e) => options.filterCallback(e.value, options.index)}
  //       dateFormat="mm/dd/yy"
  //       placeholder="mm/dd/yyyy"
  //       mask="99/99/9999"
  //     />
  //   );
  // }

  getdate(data) {
    return [...(data || [])].map((d) => {
      d.mauzestartdate = new Date(d.mauzestartdate);
      return d;
    });
  }

  formatDate(value) {
    return value.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  monthNavigatorTemplate(e) {
    return (
      <Dropdown
        value={e.value}
        options={e.options}
        onChange={(event) => e.onChange(event.originalEvent, event.value)}
        style={{ lineHeight: 1 }}
      />
    );
  }

  yearNavigatorTemplate(e) {
    return (
      <Dropdown
        value={e.value}
        options={e.options}
        onChange={(event) => e.onChange(event.originalEvent, event.value)}
        className="ml-2"
        style={{ lineHeight: 1 }}
      />
    );
  }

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
              dataKey="itsid"
              rowHover
              //   globalFilterFields={[
              //     "name",
              //     "itsid",
              //     "mauzename",
              //     "designationname",
              //     "statusname",
              //   ]}
              // selection={this.state.selectedCustomers}
              // onSelectionChange={(e) =>
              //     this.setState({ selectedCustomers: e.value })
              //   }
              paginator
              rows={150}
              emptyMessage="No data found."
              paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
              rowsPerPageOptions={[10, 25, 50, 100, 150]}
              currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
              filters={this.state.filters}
              filterDisplay="menu"
              loading={this.state.loading}
              responsiveLayout="scroll"
              stripedRows
              editMode="row"
              onRowEditComplete={this.onRowEditComplete}
              sortMode="multiple"
              selection={this.state.selectedkg}
              onSelectionChange={(e) => this.setState({ selectedkg: e.value })}
            >
              <Column
                selectionMode="multiple"
                headerStyle={{ maxWidth: "3em" }}
                style={{ maxWidth: "3em" }}
                frozen
              ></Column>
              {this.state.columns.findIndex((x) => x === "Name") !== -1 ? (
                <Column
                  field="itsname"
                  header="Name"
                  sortable
                  filter
                  filterPlaceholder="Search by name"
                  headerStyle={{ minWidth: "16rem" }}
                  style={{ minWidth: "16rem" }}
                  body={this.managerBodyTemplate}
                  frozen
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "ITSID") !== -1 ? (
                <Column
                  field="itsid"
                  header="ITSID"
                  sortable
                  filter
                  filterPlaceholder="Search by itsid"
                  headerStyle={{ minWidth: "5rem" }}
                  style={{ minWidth: "5rem" }}
                  body={this.mobileBodyTemplate}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Age") !== -1 ? (
                <Column
                  field="age"
                  header="Age"
                  sortable
                  filter
                  filterPlaceholder="Search by Age"
                  headerStyle={{ minWidth: "5rem" }}
                  style={{ minWidth: "5rem" }}
                  dataType="numeric"
                  // editor={(options) => this.textEditor(options)}
                />
              ) : null}

              {this.state.columns.findIndex((x) => x === "Gender") !== -1 ? (
                <Column
                  field="gender"
                  header="Gender"
                  sortable
                  filter
                  filterPlaceholder="Search by Gender"
                  headerStyle={{ minWidth: "5rem" }}
                  style={{ minWidth: "5rem" }}
                  //dataType="numeric"
                  // editor={(options) => this.textEditor(options)}
                />
              ) : null}

              {this.state.columns.findIndex((x) => x === "Mauze") !== -1 ? (
                <Column
                  field="mauzename"
                  header="Mauze"
                  sortable
                  filter
                  filterPlaceholder="Search by mauze"
                  headerStyle={{ minWidth: "5rem", textAlign: "center" }}
                  bodyStyle={{ fontWeight: "bold", minWidth: "5rem" }}
                  filterElement={this.mauzeFilterTemplate}
                  sortField="mauzename"
                  filterField="mauzename"
                  showFilterMatchModes={false}
                  editor={(options) => this.mauzeEditor(options)}
                  // body={this.mobileBodyTemplate}
                />
              ) : null}

              {this.state.columns.findIndex((x) => x === "Mauze Start Date") !==
              -1 ? (
                // <Column
                //   header="Mauze Start Date"
                //   filterField="mauzestartdate"
                //   dataType="date"
                //   style={{ minWidth: "10rem" }}
                //   field="mauzestartdate"
                //   //body={this.dateBodyTemplate}
                //   filter
                //   filterElement={this.dateFilterTemplate}
                //   editor={(options) => this.mauzestartdateEditor(options)}
                // />
                <Column
                  header="Mauze Start Date"
                  field="mauzestartdate"
                  filterField="mauzestartdate"
                  sortable
                  dataType="date"
                  style={{ minWidth: "8rem" }}
                  body={this.dateBodyTemplate}
                  filter
                  filterElement={this.dateFilterTemplate}
                  editor={(options) => this.mauzestartdateEditor(options)}
                />
              ) : null}

              {this.state.columns.findIndex((x) => x === "Mauze Duration") !==
              -1 ? (
                <Column
                  field="duration"
                  header="Mauze Duration"
                  sortable
                  filter
                  filterPlaceholder="Search by Mauze duration"
                  headerStyle={{ minWidth: "5rem" }}
                  style={{ minWidth: "5rem" }}
                  dataType="numeric"
                  // editor={(options) => this.textEditor(options)}
                />
              ) : null}

              {this.state.columns.findIndex((x) => x === "Designation") !==
              -1 ? (
                <Column
                  field="designationname"
                  header="Designation"
                  sortable
                  filter
                  filterPlaceholder="Search by designation"
                  headerStyle={{ minWidth: "10rem" }}
                  style={{ minWidth: "10rem" }}
                  filterElement={this.designationFilterTemplate}
                  sortField="designationid"
                  filterField="designationname"
                  showFilterMatchModes={false}
                  editor={(event, options) =>
                    this.designationEditor(event, options)
                  }
                  // bodyStyle={{fontWeight:"bold"}}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Department") !==
              -1 ? (
                <Column
                  field="departmentname"
                  header="Department"
                  //sortable
                  filter
                  filterPlaceholder="Search by department"
                  headerStyle={{ minWidth: "10rem" }}
                  style={{ minWidth: "10rem" }}
                  body={this.departmentBodyTemplate}
                  filterField="itsid"
                  editor={(props) => this.departmentEditor(props)}
                  showFilterMatchModes={false}
                  filterElement={this.departmentFilterTemplate}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Mobile") !== -1 ? (
                <Column
                  field="mobileno"
                  header="Mobile"
                  sortable
                  filter
                  filterPlaceholder="Search by mobile"
                  headerStyle={{ minWidth: "10rem" }}
                  style={{ minWidth: "10rem" }}
                  dataType="numeric"
                  editor={(options) => this.textEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Personal Email") !==
              -1 ? (
                <Column
                  field="pemailid"
                  header="Personal Email"
                  sortable
                  filter
                  filterPlaceholder="Search by email"
                  headerStyle={{ minWidth: "10rem" }}
                  style={{ minWidth: "10rem", wordBreak: "break-all" }}
                  //dataType="numeric"
                  //editor={(options) => this.textEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Office Email") !==
              -1 ? (
                <Column
                  field="oemailid"
                  header="Office Email"
                  sortable
                  filter
                  filterPlaceholder="Search by email"
                  headerStyle={{ minWidth: "10rem" }}
                  style={{ minWidth: "10rem", wordBreak: "break-all" }}
                  //dataType="numeric"
                  editor={(options) => this.textEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Arabic Name") !==
              -1 ? (
                <Column
                  field="arabicname"
                  header="Arabic Name"
                  sortable
                  filter
                  filterPlaceholder="Search by name"
                  headerStyle={{ minWidth: "16rem", textAlign: "center" }}
                  style={{ minWidth: "16rem" }}
                  //body={this.managerBodyTemplate}
                  //frozen
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Vatan") !== -1 ? (
                <Column
                  field="vatan"
                  header="Vatan"
                  sortable
                  filter
                  filterPlaceholder="Search by name"
                  headerStyle={{ minWidth: "10rem", textAlign: "center" }}
                  style={{ minWidth: "10rem" }}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Idara") !== -1 ? (
                <Column
                  field="idara"
                  header="Idara"
                  sortable
                  filter
                  filterPlaceholder="Search by name"
                  headerStyle={{ minWidth: "10rem", textAlign: "center" }}
                  style={{ minWidth: "10rem" }}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Status") !== -1 ? (
                <Column
                  field="statusname"
                  header="Status"
                  sortable
                  sortField="statusid"
                  filterField="statusname"
                  filter
                  showFilterMatchModes={false}
                  filterPlaceholder="Search by status"
                  style={{ minWidth: "5rem" }}
                  headerStyle={{ minWidth: "5rem" }}
                  filterElement={this.statusFilterTemplate}
                  editor={(options) => this.statusEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Active Status") !==
              -1 ? (
                <Column
                  field="activestatusname"
                  header="Active Status"
                  sortable
                  sortField="activestatusid"
                  filterField="activestatusname"
                  filter
                  showFilterMatchModes={false}
                  filterPlaceholder="Search by active status"
                  style={{ minWidth: "5rem" }}
                  headerStyle={{ minWidth: "5rem" }}
                  filterElement={this.activestatusFilterTemplate}
                  editor={(options) => this.activestatusEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Farigh Darajah") !==
              -1 ? (
                <Column
                  field="farighdarajah"
                  header="Farigh Darajah"
                  sortable
                  filter
                  filterPlaceholder="Search by darajah"
                  style={{ minWidth: "10rem" }}
                  headerStyle={{ minWidth: "10rem" }}
                  dataType="numeric"
                  editor={(options) => this.textEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Jamea Degree") !==
              -1 ? (
                <Column
                  field="jameadegreename"
                  header="Jamea Degree"
                  sortable
                  filter
                  filterPlaceholder="Search by degree"
                  style={{ minWidth: "10rem" }}
                  headerStyle={{ minWidth: "10rem" }}
                  filterElement={this.degreeFilterTemplate}
                  sortField="jameadegreeid"
                  filterField="jameadegreename"
                  showFilterMatchModes={false}
                  editor={(options) => this.jameadegreeEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Farigh Year") !==
              -1 ? (
                <Column
                  field="farighyear"
                  header="Farigh Year"
                  sortable
                  filter
                  filterPlaceholder="Search by year"
                  style={{ minWidth: "10rem" }}
                  headerStyle={{ minWidth: "10rem" }}
                  dataType="numeric"
                  editor={(options) => this.textEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex(
                (x) => x === "Class Farigh Year"
              ) !== -1 ? (
                <Column
                  field="farighclassmateyear"
                  header="Class Farigh Year"
                  sortable
                  filter
                  filterPlaceholder="Search by year"
                  style={{ minWidth: "10rem" }}
                  headerStyle={{ minWidth: "10rem" }}
                  dataType="numeric"
                  editor={(options) => this.textEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Years In Khidmat") !==
              -1 ? (
                <Column
                  field="yearsinkhd"
                  header="Years In Khidmat"
                  sortable
                  filter
                  filterPlaceholder="Search by years"
                  style={{ minWidth: "10rem" }}
                  headerStyle={{ minWidth: "10rem" }}
                  dataType="numeric"
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Vazifa") !== -1 ? (
                <Column
                  field="vazifa"
                  header={"Vazifa (" + this.state.vyear + ")"}
                  sortable
                  filter
                  filterPlaceholder="Search by vazifa"
                  style={{ minWidth: "10rem" }}
                  headerStyle={{ minWidth: "10rem" }}
                  dataType="numeric"
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Organisation") !==
              -1 ? (
                <Column
                  field="organisation"
                  header="Organisation"
                  sortable
                  filter
                  filterPlaceholder="Search by name"
                  headerStyle={{ minWidth: "10rem", textAlign: "center" }}
                  style={{ minWidth: "10rem" }}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Qualification") !==
              -1 ? (
                <Column
                  field="qualification"
                  header="Qualification"
                  sortable
                  filter
                  filterPlaceholder="Search by name"
                  headerStyle={{ minWidth: "10rem", textAlign: "center" }}
                  style={{ minWidth: "10rem" }}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Title") !== -1 ? (
                <Column
                  field="title"
                  header="Title"
                  sortable
                  filter
                  filterPlaceholder="Search by Title"
                  headerStyle={{ minWidth: "10rem" }}
                  style={{ minWidth: "10rem" }}
                  //dataType="numeric"
                  // editor={(options) => this.textEditor(options)}
                />
              ) : null}
              {this.state.columns.findIndex((x) => x === "Tags") !== -1 ? (
                <Column
                  field="tagname"
                  header="Tags"
                  //sortable
                  filter
                  filterPlaceholder="Search by Tag"
                  headerStyle={{ minWidth: "16rem" }}
                  style={{ minWidth: "16rem" }}
                  body={this.tagBodyTemplate}
                  filterField="itsid"
                  editor={(props) => this.tagEditor(props)}
                  showFilterMatchModes={false}
                  filterElement={this.tagFilterTemplate}
                />
              ) : null}

              <Column
                rowEditor
                headerStyle={{ maxWidth: "8rem" }}
                style={{ maxWidth: "8rem" }}
                bodyStyle={{ textAlign: "center" }}
                onClick={(event) => this.roweditorclick(event)}
              ></Column>
            </DataTable>
          </div>
        </div>
      </section>
    );
  }
}

export default DataTableDemo;
