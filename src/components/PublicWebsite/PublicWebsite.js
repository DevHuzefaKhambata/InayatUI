import React, { Component } from "react";
//import CustomScroll from 'react-custom-scroll';
//import Tippy, { tippy } from '@tippy.js/react';
import axios from "../../axios-api";
import { toast } from "react-toastify";
//import $ from 'jquery';
//import 'tippy.js/dist/tippy.css';
import "./PublicWebsite.css";
import { GlobalHotKeys} from "react-hotkeys";
const keyMap = {
  c: "c",
};
//let url = "";
//let Userimg = require('../../styles/img/user.png');

class PublicWebsite extends Component {
  state = {
    url: ""
  };

  ClickHandler=()=> {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };
    const Param = {
      SearchKey: localStorage.token,
    };
    axios
      .post("/PublicWebsite/ValidateUserP", Param, config)
      .then((res) => {
        var tempurl = "https://mazaraat.org/sso-new.php?token=" + res.data.result;
        this.setState({url:tempurl})
        document.getElementById("link").click();
      })
      .catch((err) => {
        toast.error("Error in accessing data");
        //this.setState({ loading: false });
      });

    // Access-Control-Allow-Origin: *

    //  $('#submitButton').on('click',function(){
  }

  CClick = () => {
    document.getElementById("clickc").click();
  };
  chandlers = {
    c: (event) => this.CClick(),
  };

  render() {
    return (
      <div className="h-100">
        <div className=" d-flex align-items-center h-100">
          <div className="container-fluid">
            <div className="row justify-content-center">
              <div className="col-4">
                <div className="wrapper">
                  {/* <div className="logoImage ">
                                        <div className="d-flex justify-content-center">
                                            <img className="align-self-center mr-2" src={logoIcon} alt="" />
                                        </div>
                                    </div> */}
                  {/* <h5>Select your application</h5> */}
                  <div className="launchTiles">
                    <div className="row align-items-start h-100">
                      {/* <div className="col-6 text-center">
                                                <NavLink className="mgsys" to={localStorage.getItem("link")}> 
                                                   
                                                    <span>Mazar Management System</span>
                                                </NavLink>
                                               
                                            </div> */}
                      <div className="col-12 text-center">
                        <a
                          className="mgsys"
                          id="clickc"
                          onClick={this.ClickHandler}
                        >
                          <span>
                            <u>C</u>lick to Edit Public Website
                          </span>
                        </a>
                      </div>
                      <GlobalHotKeys
                        keyMap={keyMap}
                        handlers={this.chandlers}
                      />
                    </div>
                  </div>

                  {/* <div className="text-center mt-2"><NavLink className="bookingIDPopUp" to="/logout"><b><u>Logout</u></b></NavLink></div> */}
                </div>
              </div>
            </div>
            <a id="link" href={this.state.url} target="_blank" rel="noopener noreferrer" className="visibilityHide">a</a>
          </div>
        </div>
       
      </div>
    );
  }
}

export default PublicWebsite;
