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
import { OrganizationChart } from "primereact/organizationchart";
import "./AllocationDashboard.css";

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
export class Dashboard extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selection: [],
      globalFilterValue: "",
      loading: true,
      datalist: [
        {
          label: "Total Rooms",
          type: "",
          className: "p-person",
          expanded: true,
          data: { Total: "0", Alloted: "0", NonAlloted: "0", BuildingID: "0" },
        },
      ],
      totalRecords: 0,
      totalFilteredValue: 0,
      addDialog: false,
      miqaatname: "",
      activelist: ["Yes", "No"],
      showdeleteDialog: false,
      deletedata: {},
      rolelist: [],
      miqaatlist: [],
      itsid: "",
      itsname: "",
      miqaatid: 0,
      password: "",
      roleid: 0,
      roomlist: [],
      showroomDialog: false,
    };
    this.data1 = [
      {
        label: "Total Rooms",
        type: "",
        className: "p-person",
        expanded: true,
        data: { Total: "601", Alloted: "511", NonAlloted: "90" },
        children: [
          {
            label: "Burhani Manzil",
            type: "",
            className: "p-person",
            expanded: true,
            data: { Total: "93", Alloted: "79", NonAlloted: "14" },
          },
          {
            label: "Hakimi Manzil",
            type: "",
            className: "p-person",
            expanded: true,
            data: { Total: "81", Alloted: "69", NonAlloted: "12" },
          },
          {
            label: "Fakhri Makan",
            type: "",
            className: "p-person",
            expanded: true,
            data: { Total: "104", Alloted: "73", NonAlloted: "31" },
          },
          {
            label: "Rose Garden Tents",
            type: "",
            className: "p-person",
            expanded: true,
            data: { Total: "27", Alloted: "22", NonAlloted: "5" },
          },
          {
            label: "Badri Flats",
            type: "",
            className: "p-person",
            expanded: true,
            data: { Total: "31", Alloted: "11", NonAlloted: "20" },
          },
          {
            label: "Paghti",
            type: "",
            className: "p-person",
            expanded: true,
            data: { Total: "30", Alloted: "22", NonAlloted: "8" },
          },
          {
            label: "HR",
            type: "",
            className: "p-person",
            expanded: true,
            data: { Total: "235", Alloted: "235", NonAlloted: "0" },
          },
        ],
      },
    ];
    this.nodeTemplate = this.nodeTemplate.bind(this);
  }

  componentDidMount() {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    axios
      .get("/AllocationDashboard/GetDashboardData", config)
      .then((res) => {
        const dataList = res.data.result;
        var temp = {};
        var buildingdata = [];

        for (let i in dataList) {
          if (dataList[i].buildingid !== 0) {
            temp = {
              label: dataList[i].buildingname,
              type: "",
              className: "p-person",
              expanded: true,
              data: {
                Total: dataList[i].total,
                Alloted: dataList[i].allocated,
                NonAlloted: dataList[i].nonAllocated,
                BuildingID: dataList[i].buildingid,
              },
            };
            buildingdata.push(temp);
          }
        }
        let tempdata = [
          {
            label: "Total Rooms",
            type: "",
            className: "p-person",
            expanded: true,
            data: {
              Total: dataList[0].total,
              Alloted: dataList[0].allocated,
              NonAlloted: dataList[0].nonAllocated,
              BuildingID: dataList[0].buildingid,
            },
            children: buildingdata,
          },
        ];
        // for(let i in dataList) {
        // }
        this.setState({
          datalist: tempdata,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  CloseNav = () => {
    if (
      document.getElementsByClassName("navbar-toggler")[0].className !==
      "navbar-toggler collapsed"
    ) {
      document.querySelector(".navbar-toggler").click();
    }
  };

  showrooms = (event, data, roomstatus) => {
    this.setState({ loading: true });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      ID: data.BuildingID,
      ID2: roomstatus,
    };
    axios
      .post("/AllocationDashboard/GetRoomListByRoomStatus", Param, config)
      .then((res) => {
        const dataList = res.data.result;
        this.setState({
          roomlist: dataList,
          loading: false,
          showroomDialog: true
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
    this.setState({ addDialog: true });
  };
  hideroomDialog = () => {
    this.setState({ showroomDialog: false });
  };

  nodeTemplate(node) {
    if (node.type === "") {
      return (
        <div className="node">
          <div className="node-header">{node.label}</div>
          <div className="node-content">
            <div style={{cursor:"pointer",color:"black"}} onClick={(event) => this.showrooms(event, node.data, 0)}>
              <span>Rooms : {node.data.Total}</span>
            </div>
            <div style={{cursor:"pointer",color:"green"}} onClick={(event) => this.showrooms(event, node.data, 2)}>
              <span>Allocated : {node.data.Alloted}</span>
            </div>
            <div style={{cursor:"pointer",color:"red"}}  onClick={(event) => this.showrooms(event, node.data, 1)}>
              <span>Non Allocated : {node.data.NonAlloted}</span>
            </div>
            {/* <div>{node.data.name}</div> */}
          </div>
        </div>
      );
    }

    return node.label;
  }

  // nodeTemplate(node) {
  //   if (node.type === "person") {
  //     return (
  //       <div>
  //         <div className="node-header">{node.label}</div>
  //         <div className="node-content">
  //           <img
  //             alt={node.data.avatar}
  //             src={`images/organization/${node.data.avatar}`}
  //             onError={(e) =>
  //               (e.target.src =
  //                 "https://www.primefaces.org/wp-content/uploads/2020/05/placeholder.png")
  //             }
  //             style={{ width: "32px" }}
  //           />
  //           <div>{node.data.name}</div>
  //         </div>
  //       </div>
  //     );
  //   }

  //   return node.label;
  // }
  render() {
    // const header = this.renderHeader();
    return (
      <section onClick={() => this.CloseNav()} className="middleContainer">
        <div className="organizationchart-demo">
          <div className="">
            <h5 className="titleHeader">MAZAR-E-FAKHRI</h5>
            <h5 className="titleHeader">ROOMS</h5>
            <OrganizationChart
              value={this.state.datalist}
              nodeTemplate={this.nodeTemplate}
              // selection={this.state.selection}
              // selectionMode="multiple"
              onSelectionChange={(event) =>
                this.setState({ selection: event.data })
              }
              className="company"
            ></OrganizationChart>

            {/* <h5>Basic</h5>
            <OrganizationChart value={this.data2}></OrganizationChart> */}
            <Dialog
              visible={this.state.showroomDialog}
              style={{ width: "650px" }}
              header="Room List"
              modal
              onHide={this.hideroomDialog}
              dismissableMask={true}
            >
              <div style={{ textAlign: "-webkit-center" }}>
                {this.state.roomlist.length > 0 ? (
                  <>
                    <label htmlFor="roomid" className="mt-2">
                      <b>
                        {"Total - "}
                        {this.state.roomlist.length}
                      </b>
                    </label>
                   
                  </>
                ) : null}

                {this.state.roomlist.length > 0
                  ? this.state.roomlist.map((items) => (
                      <div className="p-fluid grid">
                        <div className="col-12 md:col-7">
                          <InputText
                            disabled
                            id="buildingname"
                            value={items.buildingname}
                            // onChange={(e) =>
                            //   this.onInputChange(e, "bulkallocatorid")
                            // }
                          />
                        </div>
                        <div className="col-12 md:col-3">
                          <InputText
                            disabled
                            id="roomnumber"
                            value={items.roomnumber}
                          />
                        </div>
                        <div className="col-12 md:col-2">
                          <InputText
                            disabled
                            id="capacity"
                            value={items.capacity}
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

export default Dashboard;
