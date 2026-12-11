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
import { Toast } from "primereact/toast";
import { Dialog } from "primereact/dialog";
import { Checkbox } from "primereact/checkbox";
import { Dropdown } from "primereact/dropdown";
import { ConfirmPopup, confirmPopup } from "primereact/confirmpopup";
import { MultiSelect } from "primereact/multiselect";
import "./BulkAllocator.css";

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
        khidmatzone: { value: null, matchMode: FilterMatchMode.CONTAINS },
        allocstatusname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        buildingname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        roomnumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
        bulkallocatorname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        allocstatusname: { value: null, matchMode: FilterMatchMode.CONTAINS },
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
      roomlist: [],
      typelist: [],
      selectedrooms: [],
      selectedcommittee: [],
      committeelist: [],
      bulkallocatorid: "",
      bulkallocatorname: "",
      selectedits: [],
      selectedroomlist: [],
      itsid: 0,
      itsname: "",
      statuslist:[{label:"Allotted"},{label:"Pending"}]
    };

    this.onGlobalFilterChange = this.onGlobalFilterChange.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.onITSTemplate = this.onITSTemplate.bind(this);
    this.reset = this.reset.bind(this);
    this.onRowEditComplete = this.onRowEditComplete.bind(this);
    this.openNew = this.openNew.bind(this);
    this.openNew2 = this.openNew2.bind(this);
    this.deleteTemplate = this.deleteTemplate.bind(this);
    this.hideDeleteDialog = this.hideDeleteDialog.bind(this);
    this.confirmDelete = this.confirmDelete.bind(this);
    this.statusFilterTemplate = this.statusFilterTemplate.bind(this);
  }

  componentDidMount() {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    axios
      .get("/BulkAllocator/GetBulkAllocatorAllocationList", config)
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
      .get("/BulkAllocator/GetBulkAllocatorRoomList", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          roomlist: dataList,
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
      filters: {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        itsid: { value: null, matchMode: FilterMatchMode.CONTAINS },
        itsname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        committee: { value: null, matchMode: FilterMatchMode.CONTAINS },
        idara: { value: null, matchMode: FilterMatchMode.CONTAINS },
        khidmatzone: { value: null, matchMode: FilterMatchMode.CONTAINS },
        allocstatusname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        buildingname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        roomnumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
        bulkallocatorname: { value: null, matchMode: FilterMatchMode.CONTAINS },
        allocstatusname: { value: null, matchMode: FilterMatchMode.CONTAINS },
      },
    });
    this.dt.reset();
  }

  onIndexTemplate(data, props) {
    return <React.Fragment>{props.rowIndex + 1}.</React.Fragment>;
  }
  onITSTemplate(data, props) {
    return <React.Fragment>{data.itsname}</React.Fragment>;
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

                {/* <Button
                  label="New"
                  icon="pi pi-plus"
                  className="p-button-info ml-2"
                  onClick={this.directallocation}
                /> */}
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
            <div className="m-0 mb-2" style={{ textAlign: "center" }}>
              <div className="p-input-icon-left">
                <i className="pi pi-search" />
                <InputText
                  value={this.state.globalFilterValue}
                  onChange={this.onGlobalFilterChange}
                  placeholder="Keyword Search"
                />
              </div>
            </div>
            <div className="m-0 mb-2" style={{ textAlign: "center" }}>
              <span>
                <Button
                  type="button"
                  label="Clear"
                  className="p-button-outlined mr-2"
                  icon="pi pi-filter-slash"
                  onClick={this.reset}
                />
              </span>

              {/* <span>
                <Button
                  label="New"
                  icon="pi pi-plus"
                  className="p-button-info ml-2"
                  onClick={this.directallocation}
                />
              </span> */}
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
  //////////////////////////////////////////////////////// Common End //////////////////////////////////////////////////

  deleteTemplate(rowData) {
    return (
      <React.Fragment>
        {/* <div
          title="Delete"
          //icon="pi pi-trash"
          className="pi pi-fw pi-trash pointer"
          onClick={() => this.confirmDelete(rowData)}
        /> */}
        {rowData.roomid > 0 ? (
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

  statusTemplate(rowData) {
    return (
      <React.Fragment>
        <div className="row">
        {rowData.roomid > 0 ? (
          <span
            title="Allotted"
            className="customer-badge status-1"
          >
            Allotted
          </span>
        ) : (
          <span
            title="Pending"
            className="customer-badge status-2"
          >
            Pending
          </span>
        )}
        </div>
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
    if (field !== "itsid") {
      this.setState({ itsid: e.target.value });
    } else if (field === "itsid") {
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
          .post("/BulkAllocator/GetITSBasicData", Param, config)
          .then((res) => {
            const dataList = res.data.result;
            this.setState({
              itsid: res.data.result.itsid,
              itsname: res.data.result.itsname,
              // bulkallocatorphoto: res.data.result.photo,
              loading: false,
            });
          })
          .catch((err) => {
            toast.error("Error in accessing data");
            this.setState({ loading: false });
          });
      } else {
        this.setState({ itsid: e.target.value });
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
      roomid: 0,
      itsid: 0,
      itsname: "",
    });
  };

  hideDialog = () => {
    this.setState({
      addDialog: false,
      bulkallocatorid: "",
      bulkallocatorname: "",
      itsname: "",
      itsid: "",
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

    if (
      this.state.itsid === "" ||
      this.state.itsid.toString().length !== 8 ||
      parseInt(this.state.itsid) < 20000000
    ) {
      //toast.error("ITS ID required");
      TempErrorList.push("Valid ITS ID required");
    }

    if (this.state.roomid < 1) {
      TempErrorList.push("Please select Room");
    }

    if (TempErrorList.length > 0) {
      for (let item in TempErrorList) {
        if ($(document).width() > 750) {
          toast.error(TempErrorList[item]);
        } else {
          this.toast.show({
            severity: "error",
            detail: TempErrorList[item],
            life: 3000,
          });
        }
      }
    } else {
      this.setState({ loading: true });
      const config = {
        headers: { Authorization: `Bearer ${localStorage.token}` },
      };

      const Param = {
        roomid: this.state.roomid,
        itsid: parseInt(this.state.itsid),
      };
      if (isAdd === 1) {
        axios
          .post("/BulkAllocator/RoomAllocationByBulkAllocator", Param, config)
          .then((res) => {
            if (res.data.result.status === 1) {
              axios
                .get("/BulkAllocator/GetBulkAllocatorAllocationList", config)
                .then((res) => {
                  const dataList = res.data.result;
                  this.setState({
                    datalist: dataList,
                    loading: false,
                  });
                })
                .catch((err) => {
                  if ($(document).width() > 750) {
                    toast.error("Error in accessing data");
                  } else {
                    this.toast.show({
                      severity: "error",
                      detail: "Error in accessing data",
                      life: 3000,
                    });
                  }
                  this.setState({ loading: false });
                });
              if ($(document).width() > 750) {
                toast.success(res.data.result.msg);
              } else {
                this.toast.show({
                  severity: "success",
                  detail: res.data.result.msg,
                  life: 3000,
                });
              }

              this.hideNormalDialog();
            } else if (res.data.result.status === 2) {
              if ($(document).width() > 750) {
                toast.warn(res.data.result.msg);
              } else {
                this.toast.show({
                  severity: "warn",
                  detail: res.data.result.msg,
                  life: 3000,
                });
              }

              this.setState({ loading: false });
            } else {
              if ($(document).width() > 750) {
                toast.error(res.data.result.msg);
              } else {
                this.toast.show({
                  severity: "error",
                  detail: res.data.result.msg,
                  life: 3000,
                });
              }

              this.setState({ loading: false });
            }
          })
          .catch((err) => {
            if ($(document).width() > 750) {
              toast.error("Error in accessing data");
            } else {
              this.toast.show({
                severity: "error",
                detail: "Error in accessing data",
                life: 3000,
              });
            }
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
      itsid: parseInt(this.state.deletedata.itsid),
    };
    axios
      .post("/BulkAllocator/RemoveRoomAllocationByBulkAllocator", Param, config)
      .then((res) => {
        if (res.data.result.status === 1) {
          axios
            .get("/BulkAllocator/GetBulkAllocatorAllocationList", config)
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
              if ($(document).width() > 750) {
                toast.error("Error in accessing data");
              } else {
                this.toast.show({
                  severity: "error",
                  detail: "Error in accessing data",
                  life: 3000,
                });
              }

              this.setState({
                loading: false,
              });
            });
          if ($(document).width() > 750) {
            toast.success("Data deleted successfully");
          } else {
            this.toast.show({
              severity: "success",
              detail: "Data deleted successfully",
              life: 3000,
            });
          }

          this.hideNormalDialog();
        }
      })
      .catch((err) => {
        if ($(document).width() > 750) {
          toast.error("Error in accessing data");
        } else {
          this.toast.show({
            severity: "error",
            detail: "Error in accessing data",
            life: 3000,
          });
        }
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
      itsid: rowData.itsid,
      itsname: rowData.itsname,
      addNormalDialog: true,
    });
  };

  onNormalRoomAllocChange(e, rowdata) {
    this.setState({ roomid: e.value });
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

  statusFilterTemplate(options) {
    return (
      <React.Fragment>
        {/* <div className="mb-3 font-bold">Agent Picker</div> */}
        <MultiSelect
          value={options.value}
          options={this.state.statuslist}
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
            <Toast ref={(el) => (this.toast = el)} />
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
              // showGridlines
              // selectionMode="checkbox"
              // selection={this.state.selectedits}
              // onSelectionChange={(e) => this.setState({ selectedits: e.value })}
              // isDataSelectable={isRowSelectable}
              //rowClassName={this.rowClassName}
              // cellClassName={cellClassName}
            >
              <Column
                headerStyle={{ maxWidth: "3em" }}
                style={{ maxWidth: "3em" }}
                body={this.onIndexTemplate}
              ></Column>
              <Column
                header="Action"
                headerStyle={{ maxWidth: "11rem" }}
                style={{ maxWidth: "11rem" }}
                // bodyStyle={{ textAlign: "center" }}
                body={this.deleteTemplate}
              ></Column>
              <Column
                field="itsid"
                header="ITS"
                sortable
                filter
                filterPlaceholder="Search by ITS"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "bold" }}
                //  editor={(options) => this.textEditor(options)}
              />
              <Column
                field="itsname"
                header="Name"
                sortable
                filter
                filterPlaceholder="Search by Name"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "bold" }}
                body={this.onITSTemplate}
                //  editor={(options) => this.textEditor(options)}
              />

              <Column
                field="buildingname"
                header="Building"
                sortable
                filter
                filterPlaceholder="Search by Building"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                //  editor={(options) => this.buildingEditor(options)}
              />

              <Column
                field="roomnumber"
                header="Room"
                sortable
                filter
                filterPlaceholder="Search by Room"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                //  editor={(options) => this.buildingEditor(options)}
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
                body={this.statusTemplate}
                filterElement={this.statusFilterTemplate}
                // editor={(options) => this.buildingEditor(options)}
              />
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
              style={{ width: "650px" }}
              header="Room Allocation"
              modal
              className="p-fluid"
              footer={this.addNormalDialogFooter}
              onHide={this.hideNormalDialog}
            >
              <div className="field">
                {this.state.selectedits.length > 0
                  ? this.state.selectedits.map((items) => (
                      <div className="p-fluid grid">
                        <div className="col-12 md:col-3">
                          <label htmlFor="roomalloc" className="mt-2">
                            ITS
                          </label>
                          <span style={{ color: "red" }}>*</span>
                          <InputText
                            id="normalitsid"
                            type="number"
                            value={this.state.itsid}
                            onChange={(e) => this.onInputChange(e, "itsid")}
                          />
                        </div>

                        <div className="col-12 md:col-5">
                          <label htmlFor="roomalloc" className="mt-2">
                            ITS Name
                          </label>
                          <span style={{ color: "red" }}>*</span>
                          <InputText
                            id="normalitsname"
                            type="text"
                            value={this.state.itsname}
                          />
                        </div>
                        <div className="col-12 md:col-4">
                          <label htmlFor="roomalloc" className="mt-2">
                            Room
                          </label>
                          <span style={{ color: "red" }}>*</span>
                          <Dropdown
                            id="roomallocid"
                            filter
                            value={this.state.roomid}
                            options={this.state.roomlist}
                            optionLabel="roomnumber"
                            optionValue="roomid"
                            placeholder="Select Room"
                            onChange={(event) =>
                              this.onNormalRoomAllocChange(event, items)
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
          </div>
        </div>
      </section>
    );
  }
}

export default Allocation;
