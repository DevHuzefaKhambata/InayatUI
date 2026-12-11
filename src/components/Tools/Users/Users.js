import React, { Component } from "react";
// import CustomScroll from "react-custom-scroll";
// import Moment from "react-moment";
// import Aux1 from "../../../hoc/Aux1/Aux1";
// import SwitchComponent from "../../../App";
// import DatePicker from "react-datepicker";
// import Togglebtn from "../../SwitchBtn/SwitchBtn";
import "primeicons/primeicons.css";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.css";
import "primeicons/primeicons.css";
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
import axios from "../../../axios-api";
import { toast } from "react-toastify";
import "./Users.css";
const test = require("../../../styles/img/user.png"); //require("./xuxuefeng.png")
const config = { headers: { Authorization: `Bearer ${localStorage.token}` } };
const body = document.body,
  html = document.documentElement;

let pheight2 = Math.max(
  body.scrollHeight,
  body.offsetHeight,
  html.clientHeight,
  html.scrollHeight,
  html.offsetHeight
);
// let pwidth = Math.max( body.scrollWidth, body.offsetWidth,
//                    html.clientWidth, html.scrollWidth, html.offsetWidth );
pheight2 = (pheight2 - 420).toString() + "px";
let statusListOpenedFor = 0;
let regionalListOpenedFor = 0;

let mazarITListOpenedFor = 0;
let selectedRolesforedit2 = [];
//let originalrolelist = [];

class Users extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userlist: [],
      rolelist: [],
      selectedmazars: null,
      globalFilter: "",
      selectedRoles: null,
      selectedRolesforedit: [],
      dateFilter: null,
      selectedStatus: null,
      regionalITCoordinatorList: [],
      statuses: [
        { label: "Active", value: 1 },
        { label: "InActive", value: 0 },
      ],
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
    //     'Active', 'InActive'
    // ];

    // this.statuses = [
    //     { label: 'Active', value: 1 },
    //     { label: 'InActive', value: 0 }
    // ];

    //this.customerService = new CustomerService();

    //new body cells
    this.mazarBodyTemplate = this.mazarBodyTemplate.bind(this);
    this.mazarITBodyTemplate = this.mazarITBodyTemplate.bind(this);
    this.UserBodyTemplate = this.UserBodyTemplate.bind(this);
    this.roleBodyTemplate = this.roleBodyTemplate.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.exportExcel = this.exportExcel.bind(this);
    this.reset = this.reset.bind(this);

    //new filters
    this.onRoleFilterChange = this.onRoleFilterChange.bind(this);
    //body cells
    this.statusBodyTemplate = this.statusBodyTemplate.bind(this);
    //filters
    this.statusItemTemplate = this.statusItemTemplate.bind(this);
    this.onStatusFilterChange = this.onStatusFilterChange.bind(this);
  }

  componentDidMount() {
    axios
      .get("/Tools/GetUserRoleList", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          userlist: dataList,
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/Tools/GetMasterRoleList", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({ rolelist: dataList });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
    // axios
    //   .get("/OnlineStatus/GetStatusList", config)
    //   .then((res) => {
    //     let dataList = res.data.result;
    //     let TempList = [];
    //     for (let i in dataList) {
    //       TempList.push(dataList[i].mazarStatusName);
    //     }
    //     this.setState({ statuses: dataList });
    //   })
    //   .catch((err) => {
    //     toast.error("Error in accessing data");
    //     this.setState({ loading: false });
    //   });
    document.getElementById("listheight").style.maxHeight = pheight2;
  }

  renderHeader() {
    return (
      <div className="table-header">
        Assign Roles for Badri Mahal Module
        {/* List of Mazars {"( "+this.state.totalFilteredValue+ " of " +this.state.totalRecords+" )"} */}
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
        {/* <span className="p-column-title">Status</span> */}
        <span
          title={rowData.isActive === 1 ? "Active" : "InActive"}
          className={classNames("customer-badge", "status-" + rowData.isActive)}
        >
          {rowData.isActive === 1 ? "Active" : "InActive"}
        </span>
        <span className="p-row-editor-init-icon pi pi-fw pi-pencil p-clickable ml-1"></span>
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

  UserBodyTemplate(rowData) {
    const src = rowData.photo;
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
            alt={rowData.itsName}
            src={"data:image/png;base64," + src}
            onError={(e) => (e.target.src = test)}
            width="32"
            style={{ verticalAlign: "middle", borderRadius: "2rem" }}
          />
        </Tippy>
        <span className="khName">{rowData.itsName}</span>
        <span className="khPhn">
          {rowData.mobile === "" ? "-" : "( " + rowData.mobile + " )"}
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
          <span className="p-row-editor-init-icon pi pi-fw pi-pencil p-clickable"></span>
        </span>
      </React.Fragment>
    );
  }
  //// Regional IT
  roleBodyTemplate(rowData) {
    //let role = [];
    const roleList = rowData.roleList;
    // for (var i=0; i < roleList.length; i++)
    // {
    //     if((i===0 && roleList.length === 1) || roleList.length -1 === i)
    //     {
    //         role = role + roleList[i].label
    //     }
    //     else if(roleList.length > 1 && roleList.length -1 !== i)
    //     {
    //         role = role + roleList[i].label + ', '
    //     }
    // }
    //const src = rowData.regionalITPhoto;
    return (
      <React.Fragment>
        {roleList.map((items) => (
          <span className="customer-badge status-new ml-1">{items.label}</span>
        ))}
        <span className="p-row-editor-init-icon pi pi-fw pi-pencil p-clickable ml-1"></span>
      </React.Fragment>
    );
  }

  roleFilter() {
    return (
      <MultiSelect
        className="p-column-filter"
        value={this.state.selectedRoles}
        options={this.state.rolelist}
        onChange={this.onRoleFilterChange}
        itemTemplate={this.roleItemTemplate}
        placeholder="All"
        optionLabel="label"
        optionValue="value"
      />
    );
  }

  roleItemTemplate(option) {
    //const src = option.photo;
    return (
      <div className="p-multiselect-representative-option">
        <span
          className="customer-badge status-new ml-1"
          style={{ verticalAlign: "middle", marginLeft: ".5em" }}
        >
          {option.label}
        </span>
      </div>
    );
  }

  onRoleFilterChange(event) {
    let filteredData = [];
    let originalData = this.state.userlist; //this.dt.processData();
    let tempindex = -1;
    for (var i = 0; i < event.value.length; i++) {
      for (var j = 0; j < originalData.length; j++) {
        tempindex = originalData[j].roleList.findIndex(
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
        optionLabel="label"
        optionValue="value"
      />
    );
  }

  statusItemTemplate(option) {
    return (
      <span className={classNames("customer-badge", "status-" + option.value)}>
        {option.label}
      </span>
    );
  }

  onStatusFilterChange(event) {
    this.dt.filter(event.value, "isActive", "in");
    this.setState({ selectedStatus: event.value });
  }

  statusEditor(props) {
    statusListOpenedFor = props.rowData["itsid"];
    return (
      <Dropdown
        value={props.rowData["isActive"]}
        options={this.state.statuses}
        optionLabel="label"
        optionValue="value"
        onChange={(e) => this.onstatusEditorValueChange(e.value)}
        style={{ width: "100%" }}
        placeholder="Select Role"
        itemTemplate={(option) => {
          return (
            <div className="p-multiselect-representative-option">
              <span
                className={classNames(
                  "customer-badge",
                  "status-" + option.value
                )}
              >
                {option.label}
              </span>
            </div>
          );
          // <span className={`product-badge status-${option.itsID}`}>{option.itsName}</span>
        }}
      />
    );
  }

  onstatusEditorValueChange(value) {
    const itsidindex = this.state.userlist.findIndex(
      (x) => x.itsid === statusListOpenedFor
    );
    if (itsidindex !== -1) {
      let userlist = this.state.userlist;
      userlist[itsidindex]["isActive"] = value;

      const Param = {
        ID: value,
        ITSID: statusListOpenedFor,
      };
      axios
        .post("/Tools/UpdateUserActive", Param, config)
        .then((res) => {
          if (res.data.result === 1) {
            this.setState({ userlist: userlist });
            toast.success("Data updated successfully");
          }
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
    }
  }

  // onEditorValueChange(value) {
  //   const mazarIndex = this.state.mazarlist.findIndex(
  //     (x) => x.mazarID === mazarITListOpenedFor
  //   );
  //   const mazarITIndex = this.state.MazarWiseKhidmatguzarList.findIndex(
  //     (x) => x.itsID === value
  //   );

  //   if (mazarIndex !== -1 && mazarITIndex !== -1) {
  //     let mazarlist = this.state.mazarlist;
  //     mazarlist[mazarIndex]["mazarITITS"] =
  //       this.state.MazarWiseKhidmatguzarList[mazarITIndex]["itsID"];
  //     mazarlist[mazarIndex]["mazarITName"] =
  //       this.state.MazarWiseKhidmatguzarList[mazarITIndex]["itsName"];
  //     mazarlist[mazarIndex]["mazarITMobile"] =
  //       this.state.MazarWiseKhidmatguzarList[mazarITIndex]["mobile"];
  //     mazarlist[mazarIndex]["mazarITPhoto"] =
  //       this.state.MazarWiseKhidmatguzarList[mazarITIndex]["photo"];

  //     const Param = {
  //       ID: mazarITListOpenedFor,
  //       ITSID: this.state.MazarWiseKhidmatguzarList[mazarITIndex]["itsID"],
  //       SearchKey: "Q",
  //     };
  //     axios
  //       .post("/OnlineStatus/UpdateMazarDetails", Param, config)
  //       .then((res) => {
  //         if (res.data.result === 1) {
  //           this.setState({ mazarlist: mazarlist });
  //           toast.success("Data updated successfully");
  //         }
  //       })
  //       .catch((err) => {
  //         toast.error("Error in accessing data");
  //         this.setState({ loading: false });
  //       });
  //   }
  // }

  onregionalEditorValueChange(value) {
    // let selectedrolelist = [];
    // selectedrolelist.push(value);
   
    selectedRolesforedit2 = value;
    this.setState({ selectedRolesforedit: [] });

    const itsidindex = this.state.userlist.findIndex(
      (x) => x.itsid === regionalListOpenedFor
    );
    if (itsidindex !== -1) {
      // let userlist = this.state.userlist;
      // userlist[itsidindex].["isActive"] = value;
      let rolelist = []
      for (var i=0;i<value.length;i++)
      {
        rolelist.push({roleid:value[i]})
      }

      const Param = {
        rolelist: rolelist,
        ITSID: regionalListOpenedFor,
      };
      axios
        .post("/Tools/UpdateUserRole", Param, config)
        .then((res) => {
            //this.setState({ userlist: userlist });
            let userlist = this.state.userlist;
            userlist[itsidindex] = res.data.result[0];
            this.setState({ userlist: userlist });
            toast.success("Data updated successfully");
          
        })
        .catch((err) => {
          toast.error("Error in accessing data");
          this.setState({ loading: false });
        });
    }
    // const mazarIndex = this.state.mazarlist.findIndex(
    //   (x) => x.mazarID === regionalListOpenedFor
    // );
    // const regionalITIndex = this.state.regionalITCoordinatorList.findIndex(
    //   (x) => x.itsID === value
    // );

    // if (mazarIndex !== -1 && regionalITIndex !== -1) {
    //   let mazarlist = this.state.mazarlist;
    //   mazarlist[mazarIndex]["regionalITITSID"] =
    //     this.state.regionalITCoordinatorList[regionalITIndex]["itsID"];
    //   mazarlist[mazarIndex]["regionalITName"] =
    //     this.state.regionalITCoordinatorList[regionalITIndex]["itsName"];
    //   mazarlist[mazarIndex]["regionalITMobile"] =
    //     this.state.regionalITCoordinatorList[regionalITIndex]["mobile"];
    //   mazarlist[mazarIndex]["regionalITPhoto"] =
    //     this.state.regionalITCoordinatorList[regionalITIndex]["photo"];

    //   const Param = {
    //     ID: regionalListOpenedFor,
    //     ITSID: this.state.regionalITCoordinatorList[regionalITIndex]["itsID"],
    //     SearchKey: "C",
    //   };
    //   axios
    //     .post("/OnlineStatus/UpdateMazarDetails", Param, config)
    //     .then((res) => {
    //       if (res.data.result === 1) {
    //         this.setState({ mazarlist: mazarlist });
    //         toast.success("Data updated successfully");
    //       }
    //     })
    //     .catch((err) => {
    //       toast.error("Error in accessing data");
    //       this.setState({ loading: false });
    //     });
    // }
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
    // let role = [];
    // const roleList = props.rowData.roleList;
    // for (var i = 0; i < roleList.length; i++) {
    //   if ((i === 0 && roleList.length === 1) || roleList.length - 1 === i) {
    //     role = role + roleList[i].label;
    //   } else if (roleList.length > 1 && roleList.length - 1 !== i) {
    //     role = role + roleList[i].label + ", ";
    //   }
    // }
    let prvitsid = regionalListOpenedFor;
    regionalListOpenedFor = props.rowData["itsid"];
    let selectedrolelist = [];
    const itsidindex = this.state.userlist.findIndex(
      (x) => x.itsid === regionalListOpenedFor
    );
    
    if (prvitsid !== regionalListOpenedFor) {
      selectedRolesforedit2 = [];
    }

    if (selectedRolesforedit2.length < 1) {
      for (
        var i = 0;
        i < this.state.userlist[itsidindex].roleList.length;
        i++
      ) {
        selectedrolelist.push(
          this.state.userlist[itsidindex].roleList[i].value
        );
      }
      selectedRolesforedit2 = selectedrolelist;
    }
    //this.setState({selectedRolesforedit:selectedrolelist})
    return (
      <MultiSelect
        className="p-column-filter"
        value={selectedRolesforedit2}
        options={this.state.rolelist}
        onChange={(e) => this.onregionalEditorValueChange(e.value)}
        itemTemplate={(option) => {
          return (
            <div className="p-multiselect-representative-option">
              <span
                className="customer-badge status-new ml-1"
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

  reset() {
    this.setState({
      globalFilter: "",
      selectedRoles: [],
      selectedStatus: [],
      totalFilteredValue: this.state.totalRecords,
      selectedRolesforedit: [],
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
    const roleFilter = this.roleFilter();

    return (
      // <section onClick={() => this.CloseNav()} className="">
        <div className="ToolsGridPageContainer" onClick={() => this.CloseNav()}>
          {/* <div className="container-fluid h-100"> */}
            <div className="row h-100">
              <div className="col-12 h-100">
                {/* <div className=""> */}
                  <div id="listheight" className="datatable-doc-demo">
                    <div className="card">
                      <DataTable
                        ref={(el) => (this.dt = el)}
                        value={this.state.userlist}
                        scrollable
                        scrollHeight={pheight2}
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
                          this.state.userlist.length > 50
                            ? this.state.userlist.length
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
                          sortField="itsName"
                          filterField="itsName"
                          header="Users"
                          body={this.UserBodyTemplate}
                          sortable
                          filter
                          filterMatchMode="contains"
                          filterPlaceholder="Search by Name"
                        />
                        <Column
                          // sortField="rolestring"
                          filterField="itsid"
                          header="Roles"
                          bodyStyle={{ cursor: "pointer" }}
                          body={this.roleBodyTemplate}
                          editor={(props) => this.regionalITEditor(props)}
                          // sortable
                          filter
                          filterElement={roleFilter}
                        />

                        <Column
                          sortField="isActive"
                          filterField="isActive"
                          header="Status"
                          headerStyle={{ width: "15em" }}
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
                        />
                      </DataTable>
                    </div>
                  </div>
                {/* </div> */}
              </div>
            </div>
          {/* </div> */}
        </div>
      // </section>
    );
  }
}
//export default OnlineStatus;
// const Users = props => {
//   return (
//     <Aux1>
//       <div className={props.classType} id="usersTools" role="tabpanel">
//                     <div className="row h-100">
//                       <div className="col-12 h-100">
//                         <div className="wrapper h-100">
//                         <h2 className="mb-2">Assign Access for Check-In Check-Out</h2>

//                          </div>
//                       </div>
//                     </div>

//                   </div>

//       {SwitchComponent}
//     </Aux1>
//   );
// };

export default Users;
