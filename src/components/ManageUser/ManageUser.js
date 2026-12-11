import "primeicons/primeicons.css";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.css";
import "primeflex/primeflex.css";

import React, { Component } from "react";
import { FilterMatchMode, FilterOperator } from "primereact/api";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import axios from "../../axios-api";
import { toast } from "react-toastify";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";

import "./ManageUser.css";

import $ from "jquery";

const body = document.body,
  html = document.documentElement;

let pheight = Math.max(
  body.scrollHeight,
  body.offsetHeight,
  html.clientHeight,
  html.scrollHeight,
  html.offsetHeight,
);

pheight = (pheight - 180).toString() + "px";

export class UserData extends Component {
  constructor(props) {
    super(props);

    this.state = {
      filters: {
        global: {
          value: null,
          matchMode: FilterMatchMode.CONTAINS,
        },

        itsid: {
          operator: FilterOperator.AND,
          constraints: [
            {
              value: null,
              matchMode: FilterMatchMode.CONTAINS,
            },
          ],
        },

        itsname: {
          operator: FilterOperator.AND,
          constraints: [
            {
              value: null,
              matchMode: FilterMatchMode.CONTAINS,
            },
          ],
        },

        rolename: {
          operator: FilterOperator.AND,
          constraints: [
            {
              value: null,
              matchMode: FilterMatchMode.CONTAINS,
            },
          ],
        },
        miqaatname: {
          operator: FilterOperator.AND,
          constraints: [
            {
              value: null,
              matchMode: FilterMatchMode.CONTAINS,
            },
          ],
        },
      },
      multiSortMeta: [{ field: "updatedonTs", order: -1 }],
      isMobile: window.innerWidth <= 768,
      isEditMode: false,
      editingItsId: null,

      globalFilterValue: "",
      loading: true,

      datalist: [],
      totalRecords: 0,
      totalFilteredValue: 0,

      addDialog: false,

      miqaatname: "",

      activelist: ["Yes", "No"],

      showdeleteDialog: false,
      deletedata: {},

      rolelist: [],
      miqaatlist: [],
      buildinglist: [],
      selectedzones: [],

      itsid: "",
      itsname: "",
      miqaatid: 0,
      password: "",
      roleid: 0,
    };

    this.onGlobalFilterChange = this.onGlobalFilterChange.bind(this);
    this.onIndexTemplate = this.onIndexTemplate.bind(this);
    this.reset = this.reset.bind(this);
    this.onRowEditComplete = this.onRowEditComplete.bind(this);
    this.openNew = this.openNew.bind(this);
    this.deleteTemplate = this.deleteTemplate.bind(this);
    this.hideDeleteDialog = this.hideDeleteDialog.bind(this);
    this.confirmDelete = this.confirmDelete.bind(this);
    this.zoneBodyTemplate = this.zoneBodyTemplate.bind(this);
  }

  componentDidMount() {
    window.addEventListener("resize", this.handleResize);
    clearTimeout(this.passwordPopupTimer);

    const contentEl = document.querySelector(".Content");
    if (contentEl) {
      contentEl.classList.add("mobile-scroll-fix");
    }

    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.token}`,
      },
    };

    // GET USERS
    axios
      //.get("/ManageUser/getusers", config)
      .get("/UserData/GetUserList", config)
      .then((res) => {
        const dataList = res.data.result ?? res.data;

        this.setState({
          datalist: this.prepareUsers(dataList),
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
          loading: false,
        });
      })
      .catch((err) => {
        console.error(err);
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    // GET ROLES
    axios
      .get("/UserData/GetRoleList", config)
      .then((res) => {
        const dataList = res.data.result ?? res.data;

        this.setState({
          rolelist: dataList,
          loading: false,
        });
      })
      .catch((err) => {
        console.error(err);
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }
  componentWillUnmount() {
    window.removeEventListener("resize", this.handleResize);

    const contentEl = document.querySelector(".Content");
    if (contentEl) {
      contentEl.classList.remove("mobile-scroll-fix");
    }
  }

  handleResize = () => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile !== this.state.isMobile) {
      this.setState({ isMobile });
    }
  };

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

  onGlobalFilterChange(e) {
    const value = e.target.value;

    let filters = {
      ...this.state.filters,
    };

    filters["global"].value = value;

    this.setState({
      filters,
      globalFilterValue: value,
    });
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
                Users{" "}
                {"( " +
                  this.state.totalFilteredValue +
                  " of " +
                  this.state.totalRecords +
                  " )"}
              </h5>

              <span className="p-input-icon-left">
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
              Users{" "}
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

  setFilters() {
    if (this.dt) {
      let filteredData = this.dt.processedData();

      if (
        filteredData &&
        filteredData.length !== this.state.totalFilteredValue
      ) {
        this.setState({
          totalFilteredValue: filteredData ? filteredData.length : 0,
        });
      }
    }
  }

  componentDidUpdate() {
    if (this.dt) {
      let filteredData = this.dt.processedData();

      if (
        filteredData &&
        filteredData.length !== this.state.totalFilteredValue
      ) {
        this.setState({
          totalFilteredValue: filteredData ? filteredData.length : 0,
        });
      }
    }
  }

  openNew = () => {
    this.setState({
      addDialog: true,
      isEditMode: false,
      editingItsId: null,
    });
  };

  openEditDialog = (rowData) => {
    this.setState({
      addDialog: true,
      isEditMode: true,
      editingItsId: rowData.itsid,
      itsid: rowData.itsid,
      itsname: rowData.itsname,
      password: rowData.password,
      roleid: Number.isInteger(rowData.rolename)
        ? rowData.rolename
        : rowData.roleid,
    });
  };

  hideDialog = () => {
    this.setState({
      addDialog: false,
      isEditMode: false,
      editingItsId: null,
      itsid: "",
      itsname: "",
      miqaatid: 0,
      password: "",
      roleid: 0,
      selectedzones: [],
    });
  };

  hideDeleteDialog = () => {
    this.setState({
      showdeleteDialog: false,
    });
  };

  passwordTemplate = (props) => {
    return (
      <React.Fragment>
        <div
          title="View Password"
          className="pi pi-fw pi-eye pointer"
          onClick={() => this.showpassword(props)}
        />
      </React.Fragment>
    );
  };

  // showpassword = (props) => {
  //   alert(props.password);
  // };
  showpassword = (rowData) => {
    clearTimeout(this.passwordPopupTimer);
    this.setState({ passwordPopupValue: rowData });
    this.passwordPopupTimer = setTimeout(() => {
      this.setState({ passwordPopupValue: null });
    }, 5000);
  };

  hidePasswordPopup = () => {
    clearTimeout(this.passwordPopupTimer);
    this.setState({ passwordPopupValue: null });
  };
  deleteTemplate(rowData) {
    return (
      <React.Fragment>
        <div
          title="Delete"
          className="pi pi-fw pi-trash pointer"
          onClick={() => this.confirmDelete(rowData)}
        />
      </React.Fragment>
    );
  }

  zoneBodyTemplate(rowData) {
    return (
      <React.Fragment>
        <div>
          {rowData.zList &&
            rowData.zList.map((items) => (
              <div
                key={items.buildingid}
                className="customer-badge status-new mb-1"
              >
                {items.buildingname}
              </div>
            ))}
        </div>
      </React.Fragment>
    );
  }

  onRowEditComplete(e) {
    // this.setState({
    //   loading: true,
    // });

    let tempdata = [...this.state.datalist];

    let { newData, index } = e;

    tempdata[index] = newData;

    this.setState(
      {
        itsid: newData.itsid,
        itsname: newData.itsname,

        miqaatid: Number.isInteger(newData.miqaatname)
          ? newData.miqaatname
          : newData.miqaatid,

        password: newData.password,

        roleid: Number.isInteger(newData.rolename)
          ? newData.rolename
          : newData.roleid,
      },
      () => {
        this.saveUser(2);
      },
    );
  }

  onInputChange = (e, field) => {
    if (field === "itsid") {
      this.setState({
        itsid: e.target.value,
      });
    } else if (field === "itsname") {
      this.setState({
        itsname: e.target.value,
      });
    } else if (field === "miqaatid") {
      this.setState({
        miqaatid: e.target.value,
      });
    } else if (field === "password") {
      this.setState({
        password: e.target.value,
      });
    } else if (field === "roleid") {
      this.setState({
        roleid: e.target.value,
      });
    }
  };

  addDialogFooter = (
    <React.Fragment>
      <Button
        label="Cancel"
        icon="pi pi-times"
        className="p-button-text"
        onClick={() => this.hideDialog()}
      />

      <Button
        label="Save"
        icon="pi pi-check"
        className="p-button-text"
        onClick={() => this.saveUser(this.state.isEditMode ? 2 : 1)}
      />
    </React.Fragment>
  );

  saveUser = (isAdd) => {
    let TempErrorList = [];

    if (this.state.itsid === "") {
      TempErrorList.push("Valid ITS ID required");
    }

    if (this.state.itsname === "") {
      TempErrorList.push("Name required");
    }

    if (this.state.password === "") {
      TempErrorList.push("Password required");
    }

    if (this.state.roleid < 1) {
      TempErrorList.push("Role required");
    }

    if (TempErrorList.length > 0) {
    this.setState({ loading: false });

    TempErrorList.forEach((item) => {
        toast.error(item);
    });

    return;
}
    // if (TempErrorList.length > 0) {
    //   for (let item in TempErrorList) {
    //     toast.error(TempErrorList[item]);
    //   }

    //   return;
    // }

    this.setState({
      loading: true,
    });

    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.token}`,
      },
    };

    const Param = {
      itsid: parseInt(this.state.itsid),
      itsname: this.state.itsname,
      password: this.state.password,
      roleid: this.state.roleid,
    };

    if (isAdd === 1) {
      axios
        .post("/UserData/AddUser", Param, config)
        .then((res) => {
          const result = res.data.result ?? res.data;

          if (result.status === 1) {
            this.loadUsers();

            toast.success(result.msg);

            this.hideDialog();
          } else if (result.status === 2) {
            toast.warn(result.msg);

            this.setState({
              loading: false,
            });
          } else {
            toast.error(result.msg);

            this.setState({
              loading: false,
            });
          }
        })
        .catch((err) => {
          console.error(err);

          toast.error("Error in accessing data");

          this.setState({
            loading: false,
          });
        });
    }

    else {
      axios
        .post("/UserData/UpdateUser", Param, config)
        .then((res) => {
          const result = res.data.result ?? res.data;

          if (result.status === 1) {
            this.loadUsers();

            toast.success(result.msg);

            this.hideDialog();
          } else if (result.status === 2) {
            toast.warn(result.msg);

            this.setState({
              loading: false,
            });
          } else {
            toast.error(result.msg);

            this.setState({
              loading: false,
            });
          }
        })
        .catch((err) => {
          console.error(err);

          toast.error("Error in accessing data");

          this.setState({
            loading: false,
          });
        });
    }
  };

  loadUsers = () => {
    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.token}`,
      },
    };

    axios
      .get("/UserData/GetUserList", config)
      .then((res) => {
        const dataList = res.data.result ?? res.data;

        this.setState({
          datalist: this.prepareUsers(dataList),
          totalRecords: dataList.length,
          totalFilteredValue: dataList.length,
          loading: false,
        });
      })
      .catch((err) => {
        console.error(err);

        toast.error("Error in accessing data");

        this.setState({
          loading: false,
        });
      });
  };

  parseUpdatedOn = (value) => {
    if (!value) return 0;
    const time = new Date(String(value).replace(",", "")).getTime();
    return Number.isNaN(time) ? 0 : time;
  };

  prepareUsers = (list) =>
    list.map((user) => ({
      ...user,
      updatedonTs: this.parseUpdatedOn(user.updatedon),
    }));

  deleteUser = () => {
    this.setState({
      loading: true,
    });

    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.token}`,
      },
    };

    const Param = {
      itsid: this.state.deletedata.itsid,
      itsname: this.state.deletedata.itsname || "",
  password: this.state.deletedata.password || "",
    };

    axios
.post("/UserData/DeleteUser", Param, config)
      .then((res) => {
        const result = res.data.result ?? res.data;

        if (result === 1 || result.status === 1) {
          this.loadUsers();

          toast.success(result.msg || "Data deleted successfully");

          this.setState({
            showdeleteDialog: false,
            deletedata: {},
          });
        } else {
          toast.error(result.msg || "Unable to delete user");

          this.setState({
            loading: false,
          });
        }
      })
      .catch((err) => {
        console.error(err);

        toast.error("Error in accessing data");

        this.setState({
          loading: false,
        });
      });
  };

  onRoleChange(e) {
    const role = e.value;

    this.setState({
      roleid: role,
    });
  }

  onMiqaatChange(e) {
    const miqaat = e.value;

    this.setState({
      miqaatid: miqaat,
    });
  }

  roleEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={
          Number.isInteger(options.value)
            ? options.value
            : options.rowData.roleid
        }
        options={this.state.rolelist}
        optionLabel="rolename"
        optionValue="roleid"
        onChange={(e) => options.editorCallback(e.value)}
      />
    );
  }

  miqaatEditor(options) {
    return (
      <Dropdown
        style={{ overflow: "auto" }}
        value={
          Number.isInteger(options.value)
            ? options.value
            : options.rowData.miqaatid
        }
        options={this.state.miqaatlist}
        optionLabel="miqaatname"
        optionValue="miqaatid"
        onChange={(e) => options.editorCallback(e.value)}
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
        onClick={this.deleteUser}
      />

      <Button
        label="No"
        icon="pi pi-times"
        className="p-button-text"
        onClick={this.hideDeleteDialog}
      />
    </React.Fragment>
  );
  renderMobileField = (label, value) => {
    return (
      <div className="mobile-card-field">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    );
  };

  renderMobileUserCards = () => {
    return (
      <div className="mobile-card-list">
        {this.state.datalist.map((user) => (
          <div className="mobile-data-card" key={user.itsid}>
            {this.renderMobileField("ITS ID", user.itsid)}
            {this.renderMobileField("Name", user.itsname)}
            {this.renderMobileField("Role", user.rolename)}
            {this.renderMobileField("Updated By", user.updatedbyname)}
            {this.renderMobileField("Updated On", user.updatedon)}

            <div className="mobile-card-actions action-buttons">
              <Button
                label="Edit"
                icon="pi pi-pencil"
                size="small"
                onClick={() => this.openEditDialog(user)}
              />
              <Button
                label="Delete"
                icon="pi pi-trash"
                size="small"
                severity="danger"
                outlined
                onClick={() => this.confirmDelete(user)}
              />
            </div>
          </div>
        ))}
      </div>
    );
  };

  render() {
    const header = this.renderHeader();

    return (
      <section
        onClick={() => this.CloseNav()}
        className="middleContainer manage-user-page"
      >
        <div className="datatable-doc-demo">
          <div className="card">
            {header}

            {this.state.isMobile ? (
              this.renderMobileUserCards()
            ) : (
              <DataTable
                ref={(el) => (this.dt = el)}
                value={this.state.datalist}
                scrollable
                scrollHeight={pheight}
                onValueChange={() => this.setFilters()}
                className="p-datatable-customers"
                rowHover
                globalFilterFields={[
                  "itsid",
                  "itsname",
                  "rolename",
                  "miqaatname",
                ]}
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
                filterDisplay="menu"
                loading={this.state.loading}
                responsiveLayout="scroll"
                stripedRows
                editMode="row"
                onRowEditComplete={this.onRowEditComplete}
                sortMode="multiple"
                multiSortMeta={this.state.multiSortMeta}
                onSort={(e) =>
                  this.setState({ multiSortMeta: e.multiSortMeta })
                }
              >
                <Column
                  headerStyle={{ maxWidth: "3em" }}
                  style={{ maxWidth: "3em" }}
                  body={this.onIndexTemplate}
                />
                <Column
                  field="itsid"
                  header="ITS"
                  sortable
                  filter
                  filterPlaceholder="Search by ITS ID"
                  headerStyle={{ maxWidth: "10rem" }}
                  style={{ maxWidth: "10rem", fontWeight: "bold" }}
                />
                <Column
                  field="itsname"
                  header="Name"
                  sortable
                  filter
                  filterPlaceholder="Search by Name"
                  headerStyle={{ minWidth: "10rem" }}
                  style={{ minWidth: "10rem", fontWeight: "bold" }}
                  editor={(options) => this.textEditor(options)}
                />
                <Column
                  field="password"
                  header="Password"
                  sortable
                  headerStyle={{ minWidth: "5rem" }}
                  body={(event) => this.passwordTemplate(event)}
                  style={{ minWidth: "5rem" }}
                  editor={(options) => this.textEditor(options)}
                />
                <Column
                  field="rolename"
                  header="Role"
                  sortable
                  filter
                  filterPlaceholder="Search by Role"
                  headerStyle={{ minWidth: "10rem" }}
                  style={{ minWidth: "10rem" }}
                  editor={(options) => this.roleEditor(options)}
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
                  sortField="updatedonTs"
                  header="Updated On"
                  sortable
                  headerStyle={{ maxWidth: "15rem" }}
                  style={{ maxWidth: "15rem" }}
                />
                <Column
                  rowEditor
                  headerStyle={{ maxWidth: "5rem" }}
                  style={{ maxWidth: "5rem" }}
                  bodyStyle={{ textAlign: "center" }}
                />
                <Column
                  headerStyle={{ maxWidth: "5rem" }}
                  style={{ maxWidth: "5rem" }}
                  bodyStyle={{ textAlign: "center" }}
                  body={this.deleteTemplate}
                />
              </DataTable>
            )}

            {/* ADD USER */}
            <Dialog
              visible={this.state.addDialog}
              style={{ width: "450px" }}
              breakpoints={{ "768px": "92vw" }}
              header={this.state.isEditMode ? "Edit User" : "Add User"}
              modal
              className="p-fluid"
              footer={this.addDialogFooter}
              onHide={this.hideDialog}
              appendTo={document.body}
            >
              <div className="field">
                <label htmlFor="itsid">ITS ID</label>

                <span style={{ color: "red" }}>*</span>

                <InputText
                  id="itsid"
                  type="number"
                  value={this.state.itsid}
                  onChange={(e) => this.onInputChange(e, "itsid")}
                />

                <label htmlFor="itsname" className="mt-2">
                  Name
                </label>

                <InputText
                  id="itsname"
                  value={this.state.itsname}
                  onChange={(e) => this.onInputChange(e, "itsname")}
                />

                <label htmlFor="password" className="mt-2">
                  Password
                </label>

                <span style={{ color: "red" }}>*</span>

                <InputText
                  id="password"
                  value={this.state.password}
                  onChange={(e) => this.onInputChange(e, "password")}
                />

                <label htmlFor="roleid" className="mt-2">
                  Role
                </label>

                <span style={{ color: "red" }}>*</span>

                <Dropdown
                  id="roleid"
                  value={this.state.roleid}
                  options={this.state.rolelist}
                  optionLabel="rolename"
                  optionValue="roleid"
                  placeholder="Select Role"
                  onChange={(event) => this.onRoleChange(event)}
                />
              </div>
            </Dialog>

            {/* DELETE USER */}
            <Dialog
              visible={this.state.showdeleteDialog}
              style={{ width: "450px" }}
              breakpoints={{ "768px": "92vw" }}
              header="Confirm"
              modal
              footer={this.deleteFooter}
              onHide={this.hideDeleteDialog}
              dismissableMask={true}
              appendTo={document.body}
            >
              <div className="confirmation-content">
                <span>Are you sure you want to delete this User ?</span>
                <div></div>
              </div>
            </Dialog>
            {this.state.passwordPopupValue && (
              <div className="pw-popup-box">
                <button
                  type="button"
                  className="pw-popup-x"
                  onClick={this.hidePasswordPopup}
                  aria-label="Close"
                >
                  ×
                </button>
                <div className="pw-popup-title">Password</div>
                <div className="pw-popup-name">
                  {this.state.passwordPopupValue.itsname}
                </div>
                <div className="pw-popup-value">
                  {this.state.passwordPopupValue.password}
                </div>
                <div className="pw-popup-bar" />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
}

export default UserData;
