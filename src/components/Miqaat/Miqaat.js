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
import "./Miqaat.css";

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
export class Miqaat extends Component {
  constructor(props) {
    super(props);

    this.state = {
      filters: {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        miqaatname: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
        iscurrent: {
          operator: FilterOperator.AND,
          constraints: [{ value: null, matchMode: FilterMatchMode.CONTAINS }],
        },
      },
      globalFilterValue: "",
      loading: true,
      datalist: [],
      totalRecords: 0,
      totalFilteredValue: 0,
      miqaatDialog: false,
      miqaatname: "",
      activelist: ["Yes", "No"],
      iscurrent: "No",
      showdeleteDialog: false,
      deletemiqaat: {},
    };

    this.onGlobalFilterChange = this.onGlobalFilterChange.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.onIsCurrentTemplate = this.onIsCurrentTemplate.bind(this);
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
      .get("/Miqaat/GetMiqaatList", config)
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
  }
  reset() {
    this.setState({
      globalFilterValue: "",
      totalFilteredValue: this.state.totalRecords,
    });
    this.dt.reset();
  }

  onIndexTemplate(data, props) {
    return <React.Fragment>{props.rowIndex + 1}.</React.Fragment>;
  }

  onIsCurrentTemplate(rowdata, props) {
    return (
      <React.Fragment><div className={rowdata.iscurrent === 1 ?'statusyes':'statusno'}>{rowdata.iscurrent === 1 ? "Yes" : "No"}</div></React.Fragment>
    );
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
                Miqaats{" "}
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
                  placeholder="Miqaat Search"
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
              Miqaats{" "}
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

  onRowEditComplete(e) {
    
    this.setState({ loading: true });
    let tempdata = [...this.state.datalist];
    let { newData, index } = e;
    tempdata[index] = newData;
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      miqaatid: newData.miqaatid,
      miqaatname: newData.miqaatname,
      iscurrent: Number.isInteger(newData.iscurrent)
        ? newData.iscurrent
        : newData.iscurrent === "Yes"
        ? 1
        : 0, //newData.iscurrent === "Yes" ? 1 : 0,
    };
    axios
      .post("/Miqaat/UpdateMiqaat", Param, config)
      .then((res) => {
        if (res.data.result === 1) {
          axios
            .get("/Miqaat/GetMiqaatList", config)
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
        }
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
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
    this.setState({ miqaatDialog: true });
  };

  onInputChange = (e, field) => {
    if (field === "miqaatname") {
      this.setState({ miqaatname: e.target.value });
    } else if (field === "iscurrent") {
      this.setState({ iscurrent: e.target.value });
    }
  };

  miqaatDialogFooter = (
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
        onClick={(e) => this.saveMiqaat()}
      />
    </React.Fragment>
  );

  hideDialog = () => {
    this.setState({
      miqaatDialog: false,
      miqaatname: "",
      iscurrent: "",
    });
  };

  saveMiqaat = () => {
    this.setState({ loading: true });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      miqaatname: this.state.miqaatname,
      iscurrent: this.state.iscurrent === "Yes" ? 1 : 0,
    };
    axios
      .post("/Miqaat/AddMiqaat", Param, config)
      .then((res) => {
        if (res.data.result === 1) {
          axios
            .get("/Miqaat/GetMiqaatList", config)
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
  };

  deleteMiqaat = () => {
    this.setState({ loading: true });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      miqaatid: this.state.deletemiqaat.miqaatid,
    };
    axios
      .post("/Miqaat/DeleteMiqaat", Param, config)
      .then((res) => {
        if (res.data.result === 1) {
          axios
            .get("/Miqaat/GetMiqaatList", config)
            .then((res) => {
              const dataList = res.data.result;
              this.setState({
                datalist: dataList,
                loading: false,
                miqaatid: "",
                showdeleteDialog: false,
                deletemiqaat: {},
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

  onIsCurrentChange(e) {
    const iscurrent = e.value; //(e.value === 'Male' ?'M':e.value === 'Female' ? 'F':'A');
    this.setState({ iscurrent: iscurrent });
  }

  isCurrentEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={
          Number.isInteger(options.value)
            ? options.value === 1
              ? "Yes"
              : "No"
            : options.value
        }
        options={this.state.activelist}
        optionLabel=""
        optionValue=""
        onChange={(e) => options.editorCallback(e.value)}
        itemTemplate={(option) => {
          return <span>{option}</span>;
        }}
      />
    );
  }

  hideDeleteDialog = () => {
    this.setState({ showdeleteDialog: false });
  };

  confirmDelete(rowData) {
    this.setState({
      deletemiqaat: rowData,
      showdeleteDialog: true,
    });
  }
  deleteFooter = (
    <React.Fragment>
      <Button
        label="Yes"
        icon="pi pi-check"
        className="p-button-text"
        onClick={this.deleteMiqaat}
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
              dataKey="miqaatname"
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
              //selection={this.state.selectedkg}
              //onSelectionChange={(e) => this.setState({ selectedkg: e.value })}
            >
              <Column
                headerStyle={{ maxWidth: "3em" }}
                style={{ maxWidth: "3em" }}
                body={this.onIndexTemplate}
              ></Column>
              <Column
                field="miqaatname"
                header="Miqaat"
                sortable
                filter
                filterPlaceholder="Search by Miqaat"
                headerStyle={{ minWidth: "10rem" }}
                style={{ minWidth: "10rem",fontWeight: "bold" }}
                editor={(options) => this.textEditor(options)}
              />
              <Column
                field="iscurrent"
                header="Is Current Miqaat"
                sortable
                headerStyle={{ maxWidth: "10rem" }}
                style={{ maxWidth: "10rem" }}
                body={this.onIsCurrentTemplate}
                editor={(options) => this.isCurrentEditor(options)}
              />
              <Column
                field="createdbyname"
                header="Updated By"
                sortable
                headerStyle={{ maxWidth: "20rem" }}
                style={{ maxWidth: "20rem" }}
              />
              <Column
                field="createdon"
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
              visible={this.state.miqaatDialog}
              style={{ width: "450px" }}
              header="Add Miqaat"
              modal
              className="p-fluid"
              footer={this.miqaatDialogFooter}
              onHide={this.hideDialog}
            >
              <div className="field">
                <label htmlFor="miqaatname">Miqaat Name</label>
                <InputText
                  id="miqaatname"
                  value={this.state.miqaatname}
                  onChange={(e) => this.onInputChange(e, "miqaatname")}
                />

                <label htmlFor="iscurrent" className="mt-2">
                  Is Current Miqaat ?
                </label>
                <Dropdown
                  id="iscurrent"
                  value={this.state.iscurrent}
                  options={this.state.activelist}
                  optionLabel=""
                  optionValue=""
                  onChange={(event) => this.onIsCurrentChange(event)}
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
                <span>Are you sure you want to delete this Miqaat ?</span>
                <div></div>
              </div>
            </Dialog>
          </div>
        </div>
      </section>
    );
  }
}

export default Miqaat;
