import React, { Component } from 'react';
import CustomScroll from 'react-custom-scroll';
import { Route, Redirect } from 'react-router-dom';
import $ from "jquery";
import axios from '../../axios-api';
import { NavLink } from 'react-router-dom';
import Aux1 from '../../hoc/Aux1/Aux1';
import { toast } from 'react-toastify';
//import PopUp from '../PopUp/PopUp';
import './OnlineStatus.css';
//import { Route, Switch } from 'react-router-dom';
let onlineImg = require('../../styles/img/onlineImg.png');
let offlineImg = require('../../styles/img/offlineImg.png');
let Userimg = require('../../styles/img/user.png');
const noData = require("../../styles/img/exclamIcon.png");
class Dashboard extends Component {
  state = {
    RedirectPath: "",
    Tab: "",
    CameFromComponent: "Dashboard",
    CheckoutList: [],
    CheckInList: [],
    DashboardTrayData: [],
    DashboardTrayDataDetails: [],
    bookingID: "",
    SeeMore: "",
    trayicon: "",
    showcheckout: false
    //bpopupdata:""
  }
  componentDidMount() {

  }

  render() {
    if (this.state.RedirectPath != "") {
      // return <Redirect to={this.state.RedirectPath}/>
      return <Redirect to={{
        search: (this.state.Tab == "CheckOut2" ? this.state.bookingID : this.state.Tab),
        pathname: this.state.RedirectPath,
        //state: { stateName: this.state.anyState}
        state: (this.state)
        //state: this.state
      }} />;
    }
    return (
      <section className="middleContainer">
        <div className="dashBoardContainer">
          <div className="container-fluid">

          </div>
          <div className="container-fluid dashboardAdminMinHgt">
            <div className="row h-100">
              <div className="col-12">
                <div className="wrapper  h-100">
                  <div className="upcomingBooking">
                    <div className="row">
                      <div className="col-12 col-md-6">
                        <div className="checkInVisitors">
                          <h2 className><img className="mr-1 align-self-center" src={onlineImg} alt="Generic placeholder image" /> ONLINE STATUS </h2>
                          <form>
                            <div className="searchBox ">
                              {/* <input type="search" className="form-control" placeholder="Search" /> */}
                              <input type="search" maxlength="100" className="form-control" placeholder="Search Booking ID, ITS, Name" onChange={event => this.SearchcheckinHandler(event)} />

                            </div>
                          </form>
                          <CustomScroll >
                            <ul className="list-unstyled">

                              <li>
                                
                                          <div className="d-flex justify-content-between align-items-center">
                                            <div className="p-1">
                                              <h6 className="placeName">Place Name</h6>
                                            
                                              </div>
                                              <div className="p-1">
                                               
                                                <p className="siteMgrDetails">Site Manager Name and Number</p>
                                                </div>
                                                <div className="p-1">
                                               
                                                  <p className="lastUpdate">Last update 2 min before</p>
                                                  </div>
                                                  </div>
                                                  </li>
                              
                                                  <li>
                                
                                <div class="d-flex justify-content-between align-items-center">
                                  <div class="p-1">
                                    <h6 className="placeName">Place Name</h6>
                                  
                                    </div>
                                    <div class="p-1">
                                     
                                      <p className="siteMgrDetails">Site Manager Name and Number</p>
                                      </div>
                                      <div class="p-1">
                                     
                                        <p className="lastUpdate">Last update 2 min before</p>
                                        </div>
                                        </div>
                                        </li>
                                        <li>
                                
                                <div class="d-flex justify-content-between align-items-center">
                                  <div class="p-1">
                                    <h6 className="placeName">Place Name</h6>
                                  
                                    </div>
                                    <div class="p-1">
                                     
                                      <p className="siteMgrDetails">Site Manager Name and Number</p>
                                      </div>
                                      <div class="p-1">
                                     
                                        <p className="lastUpdate">Last update 2 min before</p>
                                        </div>
                                        </div>
                                        </li>
                    
                                        <li>
                      
                      <div class="d-flex justify-content-between align-items-center">
                        <div class="p-1">
                          <h6 className="placeName">Place Name</h6>
                        
                          </div>
                          <div class="p-1">
                           
                            <p className="siteMgrDetails">Site Manager Name and Number</p>
                            </div>
                            <div class="p-1">
                           
                              <p className="lastUpdate">Last update 2 min before</p>
                              </div>
                              </div>
                              </li>
                     {/* {this.state.CheckInList.length<1 ?
                          <li>
                          <div className="media ">
                          <img className="align-self-center mr-2" src={noData} alt="" />
                          <div className="media-body align-self-center">
                            <p className="m-0 text-uppercase">No Data Available</p>
                          </div>
                          </div>
                          </li>
                          :null} */}


                            </ul>
                          </CustomScroll>
                          {this.state.CheckInList.length > 0 ?
                            <div className="text-center"><a style={{ cursor: 'pointer' }} className="seeMore" onClick={() => this.SeeMoreHandler("CheckIn")}>See more</a> </div>
                            : null}
                        </div>
                      </div>
                      <div className="col-12 col-md-6 border-left">
                        <div className="checkInVisitors">
                          <h2 className><img className="mr-1 align-self-center" src={offlineImg} alt="Generic placeholder image" /> OFFLINE STATUS</h2>
                          <form>
                            <div className="searchBox ">
                              {/* <input type="search" className="form-control" placeholder="Search" /> */}
                              <input type="search" maxlength="100" className="form-control" placeholder="Search Booking ID, ITS, Name" onChange={event => this.SearchcheckoutHandler(event)} />

                            </div>
                          </form>
                          <CustomScroll >
                            <ul className="list-unstyled">
                            <li>
                                
                                <div class="d-flex justify-content-between align-items-center">
                                  <div class="p-1">
                                    <h6 className="placeName">Place Name</h6>
                                  
                                    </div>
                                    <div class="p-1">
                                     
                                      <p className="siteMgrDetails">Site Manager Name and Number</p>
                                      </div>
                                      <div class="p-1">
                                     
                                        <p className="lastUpdate">Last update 2 min before</p>
                                        </div>
                                        </div>
                                        </li>
                    
                                        <li>
                      
                      <div class="d-flex justify-content-between align-items-center">
                        <div class="p-1">
                          <h6 className="placeName">Place Name</h6>
                        
                          </div>
                          <div class="p-1">
                           
                            <p className="siteMgrDetails">Site Manager Name and Number</p>
                            </div>
                            <div class="p-1">
                           
                              <p className="lastUpdate">Last update 2 min before</p>
                              </div>
                              </div>
                              </li>
                     <li>
                                
                                          <div class="d-flex justify-content-between align-items-center">
                                            <div class="p-1">
                                              <h6 className="placeName">Place Name</h6>
                                            
                                              </div>
                                              <div class="p-1">
                                               
                                                <p className="siteMgrDetails">Site Manager Name and Number</p>
                                                </div>
                                                <div class="p-1">
                                               
                                                  <p className="lastUpdate">Last update 2 min before</p>
                                                  </div>
                                                  </div>
                                                  </li>
                              
                                                  <li>
                                
                                <div class="d-flex justify-content-between align-items-center">
                                  <div class="p-1">
                                    <h6 className="placeName">Place Name</h6>
                                  
                                    </div>
                                    <div class="p-1">
                                     
                                      <p className="siteMgrDetails">Site Manager Name and Number</p>
                                      </div>
                                      <div class="p-1">
                                     
                                        <p className="lastUpdate">Last update 2 min before</p>
                                        </div>
                                        </div>
                                        </li>
                             
                              {/* {this.state.CheckoutList.length<1 ?
                          <div className="media ">
                          <img className="align-self-center mr-2" src={noData} alt="" />
                          <div className="media-body align-self-center">
                            <p className="m-0 text-uppercase">No Data Available</p>
                          </div>
                          </div>
                          :null} */}

                            </ul>
                          </CustomScroll>
                          {this.state.CheckoutList.length > 0 ?
                            <div className="text-center"><a style={{ cursor: 'pointer' }} className="seeMore" onClick={() => this.SeeMoreHandler("CheckOut")}>See more</a> </div>
                            : null}
                        </div>
                      </div>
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

export default Dashboard;