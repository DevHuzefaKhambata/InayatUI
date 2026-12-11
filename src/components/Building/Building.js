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
import { ConfirmPopup, confirmPopup } from 'primereact/confirmpopup';
import "./Building.css";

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

export class Building extends Component {
  constructor(props) {
    super(props);

    this.state = {
      filters: {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        itsid: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        buildingname: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        miqaatname: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        
      },
      globalFilterValue: "",
      loading: true,
      datalist: [],
      totalRecords: 0,
      totalFilteredValue: 0,
      addDialog: false,
      activelist: [{label:"Yes",key:1},{label:"No",key:0}],
      showdeleteDialog: false,
      deletedata: {},
      miqaatlist: [],
      buildingid: 0,
      buildingname: "",
      buildingsequence: "",
      miqaatid: 0,
      isactive:1
    };

    this.onGlobalFilterChange = this.onGlobalFilterChange.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.reset = this.reset.bind(this);
    this.onRowEditComplete = this.onRowEditComplete.bind(this);
    this.openNew = this.openNew.bind(this);
    this.deleteTemplate = this.deleteTemplate.bind(this);
    this.hideDeleteDialog = this.hideDeleteDialog.bind(this);
    this.confirmDelete = this.confirmDelete.bind(this);
  }

  componentDidMount() {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    axios
      .get("/Building/GetBuildingList", config)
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
      .get("/Miqaat/GetMiqaatListDropdown", config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          miqaatlist: dataList,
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
      filters: {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        itsid: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        buildingname: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        miqaatname: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        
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

  renderHeader() {
    return (
      <>
        {$(document).width() > 750 ? (
          <div className="flex justify-content-between align-items-center">
            <>
              <h5 className="m-0">
                Buildings{" "}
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
                <Button
                  label="New"
                  icon="pi pi-plus"
                  className="p-button-success ml-2"
                  onClick={this.openNew}
                />
              </span>
            </>
          </div>
        ) : (
          <>
            <h5 className="m-0 mb-2" style={{ textAlign: "center" }}>
            Buildings{" "}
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

  hideDeleteDialog = () => {
    this.setState({ showdeleteDialog: false });
  };
  //////////////////////////////////////////////////////// Common End //////////////////////////////////////////////////

  passwordTemplate = (props) => {
    return (
      <React.Fragment>
        <div
          title="View Password"
          //icon="pi pi-trash"
          className="pi pi-fw pi-eye pointer"
          //onClick={() => this.confirmDelete(rowData)}
          onClick={() => this.showpassword(props)}
        />
      </React.Fragment>
    );
  };

  showpassword = (props) => {
    alert(props.password);
}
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
    this.setState({
      buildingid: newData.buildingid,
      buildingname: newData.buildingname,
      miqaatid: Number.isInteger(newData.miqaatname) ? newData.miqaatname:newData.miqaatid,
      buildingsequence: newData.buildingsequence},
      () => {this.saveData(2);}
    )
   
  }

  onInputChange = (e, field) => {
    if (field === "buildingname") {
      this.setState({ buildingname: e.target.value });
    } else if (field === "buildingsequence") {
      this.setState({ buildingsequence: e.target.value });
    } else if (field === "miqaatid") {
      this.setState({ miqaatid: e.target.value });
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
      buildingid: 0,
      buildingname: "",
      buildingsequence: "",
      miqaatid: 0,
      isactive:1
    });
  };

  saveData = (isAdd) => {
    
    let TempErrorList = [];
    
    if (this.state.buildingname === "") {
      TempErrorList.push("Building name required");
    }
    if (this.state.miqaatid == 0) {
      TempErrorList.push("Miqaat required");
    }
    if (this.state.buildingsequence === "") {
      TempErrorList.push("Sequence required");
    }
    if (this.state.roleid < 1) {
      TempErrorList.push("Role required");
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
        buildingid: this.state.buildingid,
        buildingname: this.state.buildingname,
        miqaatid: this.state.miqaatid,
        isactive: parseInt(this.state.isactive),
        buildingsequence: parseInt(this.state.buildingsequence),
        //iscurrent: this.state.iscurrent === "Yes" ? 1 : 0,
      };
      if(isAdd === 1)
      {
      axios
        .post("/Building/AddBuilding", Param, config)
        .then((res) => {
          if (res.data.result === 1) {
            axios
              .get("/Building/GetBuildingList", config)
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
      }
      else
      {
        axios
        .post("/Building/UpdateBuilding", Param, config)
        .then((res) => {
          if (res.data.result === 1) {
            axios
              .get("/Building/GetBuildingList", config)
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
      buildingid: this.state.deletedata.buildingid,
    };
    axios
      .post("/Building/DeleteBuilding", Param, config)
      .then((res) => {
        if (res.data.result === 1) {
          axios
            .get("/Building/GetBuildingList", config)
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

  onRoleChange(e) {
    const role = e.value; //(e.value === 'Male' ?'M':e.value === 'Female' ? 'F':'A');
    this.setState({ roleid: role });
  }
  onMiqaatChange(e) {
    const miqaat = e.value; //(e.value === 'Male' ?'M':e.value === 'Female' ? 'F':'A');
    this.setState({ miqaatid: miqaat });
  }

  roleEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={Number.isInteger(options.value)?options.value:options.rowData.roleid}
        options={this.state.rolelist}
        optionLabel="rolename"
        optionValue="roleid"
        onChange={(e) => options.editorCallback(e.value)}
        // placeholder="Select Role"
        itemTemplate={(option) => {
          return <span>{option.rolename}</span>;
        }}
      />
    );
  }

  miqaatEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={Number.isInteger(options.value)?options.value:options.rowData.miqaatid}
        options={this.state.miqaatlist}
        optionLabel="miqaatname"
        optionValue="miqaatid"
        onChange={(e) => options.editorCallback(e.value)}
        // placeholder="Select Role"
        itemTemplate={(option) => {
          return <span>{option.miqaatname}</span>;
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
                globalFilterFields={[
                  "buildingname",
                  "miqaatname",
                ]}
             
              paginator
              rows={50}
              emptyMessage="No data found."
              paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
              rowsPerPageOptions={[10, 25, 50, this.state.totalRecords > 100
                ? this.state.totalRecords
                : 100,]}
              currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
              filters={this.state.filters}
              filterDisplay="row"
              loading={this.state.loading}
              responsiveLayout="scroll"
              stripedRows
              editMode="row"
              onRowEditComplete={this.onRowEditComplete}
              sortMode="multiple"
              //selection={this.state.selectedkg}
              //onSelectionChange={(e) => this.setState({ selectedkg: e.value })}
            >
              <Column
                headerStyle={{ maxWidth: "3em" }}
                style={{ maxWidth: "3em" }}
                body={this.onIndexTemplate}
              ></Column>
              
              <Column
                field="buildingname"
                header="Building Name"
                sortable
                filter
                filterPlaceholder="Search by Name"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "bold" }}
                editor={(options) => this.textEditor(options)}
              />
              <Column
                field="buildingsequence"
                header="Sequence"
                sortable
                headerStyle={{ maxWidth: "8rem" }}
                style={{ maxWidth: "8rem" }}
                editor={(options) => this.textEditor(options)}
              />
              
              <Column
                field="miqaatname"
                header="Miqaat"
                sortable
                filter
                filterPlaceholder="Search by Miqaat"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem", fontWeight: "" }}
                editor={(options) => this.miqaatEditor(options)}
              />
              
              <Column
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
              />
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
              <label htmlFor="buildingname">
                  Building Name
                </label>
                <span style={{ color: "red" }}>*</span>
                <InputText
                  id="buildingname"
                  value={this.state.buildingname}
                  onChange={(e) => this.onInputChange(e, "buildingname")}
                />

                <label htmlFor="buildingsequence"  className="mt-2">Sequence</label>
                <span style={{ color: "red" }}>*</span>
                <InputText
                  id="buildingsequence"
                  type="number"
                  value={this.state.buildingsequence}
                  onChange={(e) => this.onInputChange(e, "buildingsequence")}
                />

                <label htmlFor="miqaatid" className="mt-2">
                  Miqaat
                </label>
                <span style={{ color: "red" }}>*</span>
                <Dropdown
                  id="miqaatid"
                  value={this.state.miqaatid}
                  options={this.state.miqaatlist}
                  optionLabel="miqaatname"
                  optionValue="miqaatid"
                  placeholder="Select Miqaat"
                  onChange={(event) => this.onMiqaatChange(event)}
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
                <span>Are you sure you want to delete this Building ?</span>
                <div></div>
              </div>
            </Dialog>
          </div>
        </div>
      </section>
    );
  }
}

export default Building;
