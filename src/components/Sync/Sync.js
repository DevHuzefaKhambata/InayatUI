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
import Spinner from "../UI/Spinner/Spinner";
import "./Sync.css";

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
export class Sync extends Component {
  constructor(props) {
    super(props);

    this.state = {
      loading: false,
      lastsynced: "",
    };
  }

  componentDidMount() {}

  CloseNav = () => {
    if (
      document.getElementsByClassName("navbar-toggler")[0].className !==
      "navbar-toggler collapsed"
    ) {
      document.querySelector(".navbar-toggler").click();
    }
  };

  sync() {
    this.setState({
      loading: true,
    });
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    axios
      .get("/Room/Job_SyncBulkData", config)
      .then((res) => {
        const data = res.data.result.msg;
        this.setState({
          lastsynced: data,
          loading: false,
        });
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });
  }

  render() {
    // const header = this.renderHeader();
    return (
      <section onClick={() => this.CloseNav()} className="middleContainer">
         {this.state.loading === true ? <Spinner /> : null}
        <div className="organizationchart-demo titleHeader">
          <Button
            label="Sync"
            icon="pi pi-sync"
            className="p-button-info ml-2"
            onClick={() => this.sync()}
          />
        </div>
        {this.state.lastsynced !== "" ? (
          <div className="titleHeader">
            Last Synced at : {this.state.lastsynced}
          </div>
        ) : null}
      </section>
    );
  }
}

export default Sync;
