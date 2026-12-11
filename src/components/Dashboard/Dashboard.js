import React, { Component } from 'react';
import CustomScroll  from 'react-custom-scroll';
import { Route, Redirect } from 'react-router-dom';
import $ from "jquery";
import axios from '../../axios-api';
import { NavLink } from 'react-router-dom';
import Aux1 from '../../hoc/Aux1/Aux1';
import { toast } from 'react-toastify';
import './Dashboard.css';
//import { Route, Switch } from 'react-router-dom';

const Arrivalimg = require('../../styles/img/arrivalIcon.png');
const Checkoutimg = require('../../styles/img/checkoutIcon.png');
const Overtimeimg = require('../../styles/img/overtimeIcon.png');
const Waitingimg = require('../../styles/img/waitingIcon.png');
const Maintenanceimg = require('../../styles/img/maintenanceIcon.png');
let Userimg = require('../../styles/img/user.png');
const noData = require("../../styles/img/exclamIcon.png");
class Dashboard extends Component {
  state ={
    RedirectPath:"",
    Tab:"",
    CameFromComponent:"Dashboard",
    CheckoutList:[],
    CheckInList:[],
    DashboardTrayData:[],
    DashboardTrayDataDetails:[],
    bookingID:"",
    SeeMore:"",
    trayicon:"",
    showcheckout:false
    //bpopupdata:""
  }
  componentDidMount() {
    $(".searchIcon").click(function() {
      $(this).siblings(".search").toggleClass("expanded");
  });

  const config = {
    headers: { Authorization: `Bearer ${localStorage.token}` }
  };

  const Param = {
    SearchKey: "",
    };

  axios.post( '/Dashboard/GetCheckintListForDashboard',Param,config)
      .then( res => {
          const fetchedRoomTypeList = res.data.result;
          if(fetchedRoomTypeList.length>0)
          {
            this.setState({CheckInList:fetchedRoomTypeList});
          //this.AddDefaultRooms();
          }
          
      } )
      .catch( err => {
          toast.error("Error in accessing data")
        
      } );
  
  axios.post( '/Dashboard/GetCheckoutListForDashboard',Param,config)
          .then( res => {
              const fetchedRoomTypeList = res.data.result;
              if(fetchedRoomTypeList.length>0)
              {
                this.setState({CheckoutList:fetchedRoomTypeList});
              
              }
          } )
          .catch( err => {
              toast.error("Error in accessing data")
            //this.setState({loading: false});
          } );

  axios.get( '/Dashboard/GetDataForDashboard',config)
      .then( res => {
          const fetchedRoomTypeList = res.data.result;
          if(fetchedRoomTypeList)
          {
            this.setState({DashboardTrayData:fetchedRoomTypeList});
          }
      } )
      .catch( err => {
          toast.error("Error in accessing data")
        //this.setState({loading: false});
      } );

    }

  AddBookingHandler = ()=>
  {
    this.setState({RedirectPath:"/Booking",Tab:"AddBooking"})
  }
  
  ReservationHandler = ()=>
  {
    this.setState({RedirectPath:"/Booking",Tab:"ReserveBooking"})
  }

  WaitingHandler = ()=>
  {
    this.setState({RedirectPath:"/Booking",Tab:"Waiting"})
  }
  
  CheckOutHandler = (items) =>{
    this.setState({RedirectPath:"/Checkout",Tab:"CheckOut2",bookingID:items.bookingID})
  }

  SeeMoreHandler = (data)=>
  {
    this.setState({RedirectPath:"/Booking",Tab:"Bookings",SeeMore:data})
  }

  SearchcheckinHandler = (event)=>{
    if(event.target.value.length >2 || event.target.value.length==0)
    {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` }
    };
  
    const Param = {
      SearchKey: event.target.value,
      };
  
   axios.post( '/Dashboard/GetCheckintListForDashboard',Param,config)
      .then( res => {
          const fetchedRoomTypeList = res.data.result;
          if(fetchedRoomTypeList.length>0)
          {
            this.setState({CheckInList:fetchedRoomTypeList});
          //this.AddDefaultRooms();
          }
          else {this.setState({CheckInList:[]})}
      } )
      .catch( err => {
          toast.error("Error in accessing data")
        
      } );
      }
  }

  SearchcheckoutHandler = (event)=>{
    if(event.target.value.length >2 || event.target.value.length==0)
    {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` }
    };
  
    const Param = {
      SearchKey: event.target.value,
      };
  
    axios.post( '/Dashboard/GetCheckoutListForDashboard',Param,config)
          .then( res => {
              const fetchedRoomTypeList = res.data.result;
              if(fetchedRoomTypeList.length>0)
              {
                this.setState({CheckoutList:fetchedRoomTypeList});
              
              }
              else {this.setState({CheckoutList:[]})}
          } )
          .catch( err => {
              toast.error("Error in accessing data")
            //this.setState({loading: false});
          } );
      }
  }

  DataTrayPopUpHandler = (searchkey)=>{
    this.setState({trayicon:searchkey})
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` }
    };
  
    const Param = {
      SearchKey: searchkey,
      };
  
    axios.post( '/Dashboard/GetDataForDashboardTray',Param,config)
          .then( res => {
              const fetchedRoomTypeList = res.data.result;
              if(fetchedRoomTypeList.length>0)
              {
                this.setState({DashboardTrayDataDetails:fetchedRoomTypeList});
              
              }
              else {this.setState({DashboardTrayDataDetails:[]})}
          } )
          .catch( err => {
              toast.error("Error in accessing data")
            //this.setState({loading: false});
          } );
     
  }

  BPopUpHandler = (bookingID,showcheckout)=>{
    //event.preventDefault();
    //this.setState({bpopupdata:bookingID})
    //return (<PopUp bookingID = {bookingID}/>)
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` }
    };
  
    const Param = {
      SearchKey: bookingID,
      };
  
    axios.post( '/Booking/GetBookingDataByIDForPopUp',Param,config)
        .then( res => {
            if(res.data.result.bookingID != undefined )
            {
              this.setState({bdata:res.data.result});
            //this.AddDefaultRooms();
            }
            else{
              this.setState({bdata:undefined});
            }
            
        } )
        .catch( err => {
            toast.error("Error in accessing data")
          
        } );
  }
  
    render () {
      if(this.state.RedirectPath !="")
      {
          // return <Redirect to={this.state.RedirectPath}/>
          return <Redirect to={{
            search:(this.state.Tab == "CheckOut2"?this.state.bookingID:this.state.Tab),
              pathname: this.state.RedirectPath,
              //state: { stateName: this.state.anyState}
              state: (this.state)
              //state: this.state
            }} />;
      }
     return (
      <>
      <section onClick={()=>this.CloseNav()} className="middleContainer">
        <div onClick={() => this.CloseNav("N")} className="dashBoardContainer">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="currentStatus ">
                  <div className="row align-items-center">
                    <div className="col-md-2 text-center">
                      <button style={{cursor:'pointer'}} className="btn btn-primary" onClick={()=>this.AddBookingHandler()}>Add Booking</button>
                      
                    </div>
                    <div className="col-md-2">
                      <div className="media" data-toggle="modal" data-target=".checkinModal" data-whatever="Check-in" onClick={()=>this.DataTrayPopUpHandler('checkin')}>
                        <img className="align-self-center mr-2" src={Arrivalimg} alt="" />
                        <div className="media-body align-self-center">
                          <h5>{this.state.DashboardTrayData.checkIn}</h5>
                          <p>Total Rooms Occupied</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-2">
                      <div className="media" data-toggle="modal" data-target=".checkoutModal" data-whatever="Check-out" onClick={()=>this.DataTrayPopUpHandler('checkout')}>
                        <img className="align-self-center mr-2" src={Checkoutimg} alt="" />
                        <div className="media-body align-self-center">
                          <h5>{this.state.DashboardTrayData.checkOut}</h5>
                          <p>Rooms Chkd-Out (Today)</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-2">
                      <div className="media" data-toggle="modal" data-target=".overtimeModal" data-whatever="Over Time" onClick={()=>this.DataTrayPopUpHandler('overtime')}>
                        <img className="align-self-center mr-2" src={Overtimeimg} alt="" />
                        <div className="media-body align-self-center">
                          <h5>{this.state.DashboardTrayData.overTime}</h5>
                          <p>Over Time</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-2">
                      <div className="media" data-toggle="modal" data-target=".currentStatusModal" data-whatever="Waiting" onClick={()=>this.DataTrayPopUpHandler('waiting')}>
                        <img className="align-self-center mr-2" src={Waitingimg} alt="" />
                        <div className="media-body align-self-center">
                          <h5>{this.state.DashboardTrayData.waiting}</h5>
                          <p>Waiting</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-2">
                      <div className="media" data-toggle="modal" data-target=".maintenanceModal" data-whatever="maintenance" onClick={()=>this.DataTrayPopUpHandler('maintenance')}>
                        <img className="align-self-center mr-2" src={Maintenanceimg} alt="" />
                        <div className="media-body align-self-center">
                          <h5>{this.state.DashboardTrayData.maintenance}</h5>
                          <p>Maintenance</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container-fluid dashboardMinHgt">
            <div className="row h-100">
              <div className="col-8">
                <div className="wrapper  h-100">
                  <div className="upcomingBooking">
                    <div className="row">
                      <div className="col-6">
                        <div className="checkInVisitors">
                          <h2 className>Check-In (Today)</h2>
                          <form>
                            <div className="searchBox ">
                              {/* <input type="search" className="form-control" placeholder="Search" /> */}
                              <input type="search" maxlength="100" className="form-control" placeholder="Search Booking ID, ITS, Name" onChange={event=>this.SearchcheckinHandler(event)}/>
     
                            </div>
                          </form>
                          <CustomScroll >
                          <ul className="list-unstyled">
                          {this.state.CheckInList.length<1 ?
                          <div className="media ">
                          <img className="align-self-center mr-2" src={noData} alt="" />
                          <div className="media-body align-self-center">
                            <p className="m-0 text-uppercase">No Data Available</p>
                          </div>
                          </div>
                          :null}
                          {this.state.CheckInList.map(items => (
                            <Aux1>
                            <li>
                              <div className="d-flex mb-2">
                                <div className="p-1">
                                  <div className="media">
                                    <img className="mr-1 align-self-center" src={Userimg} alt="Generic placeholder image" />
                                    <div className="media-body align-self-center">
                                      <h5 title={items.itsName}>{items.itsName}</h5>
                                      <p title={items.itsID}>{items.itsID}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="ml-auto p-1">
                                  {/* <span className="badge badge-pill badge-warning">Not yet arrived</span> */}
                                  {items.checkinflag == 0 ?
                                    <button style={{cursor:'pointer'}} className="btn btnArrow" onClick={()=>this.ReservationHandler()}>Reservation</button>
                                    :<span className="badge badge-pill badge-success">Checked-In</span>
                                  }
                                  {/* <p className="bookingIDPopUp2" title={items.bookingID}>{items.bookingID}</p> */}
                                  <p title={items.bookingID} className="bookingIDPopUp2" data-toggle="modal" data-target=".reportModal" data-whatever="" onClick={event=>this.BPopUpHandler(items.bookingID,true)}>{items.bookingID}</p>
                                </div>
                              </div>
                              <div className="d-flex justify-content-between">
                                <div className="p-1">
                                  <h6>{items.checkinflag == 1 ? "Booked":"Reserved"}</h6>
                                  <p>{items.checkIn}</p>
                                </div>
                                <div className="p-1">
                                  <h6>Room</h6>
                                <p>{items.roomCount}</p>
                                </div>
                                <div className="p-1">
                                  <h6>Till date</h6>
                                  <p>{items.checkOut}</p>
                                </div>
                              </div>
                            </li>
                             </Aux1>
                          ))}
                         </ul>
                          </CustomScroll>
                          {this.state.CheckInList.length>0?
                          <div className="text-center"><a style={{cursor:'pointer'}} className="seeMore" onClick={()=>this.SeeMoreHandler("CheckIn")}>See more</a> </div>
                            :null}
                          </div>
                      </div>
                      <div className="col-6 border-left">
                        <div className="checkOutVisitors">
                          <h2 className>Check-out (Today)</h2>
                          <form>
                            <div className="searchBox ">
                              {/* <input type="search" className="form-control" placeholder="Search" /> */}
                              <input type="search"  maxlength="100" className="form-control" placeholder="Search Booking ID, ITS, Name" onChange={event=>this.SearchcheckoutHandler(event)}/>
     
                            </div>
                          </form>
                          <CustomScroll >
                          <ul className="list-unstyled">
                          {this.state.CheckoutList.length<1 ?
                          <div className="media ">
                          <img className="align-self-center mr-2" src={noData} alt="" />
                          <div className="media-body align-self-center">
                            <p className="m-0 text-uppercase">No Data Available</p>
                          </div>
                          </div>
                          :null}
                          {this.state.CheckoutList.map(items => (
                            <Aux1>
                               
                              <li>
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="p-1">
                                  <h5 title={items.itsName}>{items.itsName}</h5>
                                  
                                  {items.roomList.map(items => (
                                  <p  title={items.roomNumber+ ' ('+items.buildingName +')'}>{items.roomNumber} ({items.buildingName})</p>
                                  ))}
                                </div>
                               
                                <div className="p-1 text-right">
                                {/* <p className="bookingIDPopUp2">{items.bookingID}</p> */}
                                <p title={items.bookingID} className="bookingIDPopUp2" data-toggle="modal" data-target=".reportModal" data-whatever="" onClick={event=>this.BPopUpHandler(items.bookingID,true)}>{items.bookingID}</p>
                                  {items.checkoutflag == 1?null:
                                    items.statusDescription == "Checked-Out"?
                                    <span className="badge badge-pill badge-pending">{items.statusDescription}</span>
                                    :<span className="badge badge-pill badge-warning">{items.statusDescription}</span>
                                  }
                                  <h6>{items.days} Days</h6>
                                  <p>{items.checkOut}</p>
                                </div>
                              </div>
                            
                            <div className="text-center">
                                  {items.checkoutflag == 1?
                                  <button style={{cursor:'pointer'}} className="btn btnArrow" onClick={()=>this.CheckOutHandler(items)}>Check-Out</button>
                                  :null
                                  }
                            </div>
                            </li>
                            
                            </Aux1>
                          ))}
                          </ul>
                          </CustomScroll>
                          {this.state.CheckoutList.length>0?
                          <div className="text-center"><a style={{cursor:'pointer'}} className="seeMore" onClick={()=>this.SeeMoreHandler("CheckOut")}>See more</a> </div>
                          :null}
                          </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-4 ">
                <div className="wrapper h-100">
                  <div className="additionalDetails h-100">
                   
                    <div className="container-fluid d-flex flex-column h-100">
                    <h2 className>Rooms Occupied/Available</h2>
                      <div className="row align-items-center">
                        <ul className="nav nav-tabs tabButton col-7 p-0" id="tabs" role="tablist">
                          <li className="nav-item">
                            <a className="nav-link active" id="room-tab" data-toggle="tab" href="#rooms" role="tab" aria-controls="rooms" aria-selected="true">Rooms</a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link" id="building-tab" data-toggle="tab" href="#buildings" role="tab" aria-controls="buildings" aria-selected="false">Buildings</a>
                          </li>
                        </ul>
                        <div className="col-4">
                          <h5>total</h5>
                        </div>
                        <div className="col-12 p-0">
                          <div className="tab-content" id="tabContent">
                            <div className="tab-pane fade show active" id="rooms" role="tabpanel" aria-labelledby="room-tab">
                              <div className="table-responsive-sm">
                           
                                <table className="table borderless table-fixed">
                                  <thead>
                                    <tr className="d-flex">
                                      <th className="col-6" scope="col" />
                                      <th className="col-3 occupiedTh" scope="col">{this.state.DashboardTrayData.roomTypeList != undefined? this.state.DashboardTrayData.roomTypeList.length>0?this.state.DashboardTrayData.roomTypeList[0].grandTotalO:0:0}
                                      <span>Occupied</span></th>
                                      <th className="col-3 availableTh" scope="col">{this.state.DashboardTrayData.roomTypeList != undefined? this.state.DashboardTrayData.roomTypeList.length>0?this.state.DashboardTrayData.roomTypeList[0].grandTotalA:0:0}
                                      <span>Available</span></th>
                                    </tr>
                                  </thead>
                                  <CustomScroll >
                                  <tbody>
                                  {this.state.DashboardTrayData.roomTypeList != undefined && this.state.DashboardTrayData.roomTypeList.length>0?
                                    this.state.DashboardTrayData.roomTypeList.map(items => (
                                      items.isRoom ==1 ?
                                      <tr className="d-flex">
                                      <th className="col-6" scope="row">{items.name}</th>
                                      <td className="col-3 occupiedTd"><span className="badge badge-danger">{items.occupied}</span></td>
                                      <td className="col-3 availableTd"><span className="badge badge-success">{items.available}</span></td>
                                      </tr>:
                                      null
                                      
                                      )):null
                                    }
                                    {this.state.DashboardTrayData.roomTypeList != undefined && this.state.DashboardTrayData.roomTypeList.length>0?
                                    this.state.DashboardTrayData.roomTypeList[this.state.DashboardTrayData.roomTypeList.length-1].isRoom ==2 ?
                                      <tr className="text-center">
                                      <td>------- Hall Details Below -------</td></tr>:null:null
                                    }
                                    {this.state.DashboardTrayData.roomTypeList != undefined && this.state.DashboardTrayData.roomTypeList.length>0?
                                      this.state.DashboardTrayData.roomTypeList.map(items => (
                                      items.isRoom ==2 ?
                                      <tr className="d-flex">
                                      <th className="col-6" scope="row">{items.name}</th>
                                      <td className="col-3 occupiedTd"><span className="badge badge-danger">{items.occupied}</span></td>
                                      <td className="col-3 availableTd"><span className="badge badge-success">{items.available}</span></td>
                                      </tr>:
                                      null
                                      )):null
                                  }
                                  </tbody>
                                  </CustomScroll>
                                </table>
                            
                              </div>
                            </div>
                            <div className="tab-pane fade" id="buildings" role="tabpanel" aria-labelledby="building-tab">
                              <div className="table-responsive-sm">
                                <table className="table borderless table-fixed">
                                  <thead>
                                    <tr className="d-flex">
                                      <th className="col-6" scope="col" />
                                      <th className="col-3 occupiedTh" scope="col">{this.state.DashboardTrayData.buildingTypeList != undefined? this.state.DashboardTrayData.buildingTypeList.length>0?this.state.DashboardTrayData.buildingTypeList[0].grandTotalO:0:0}
                                      <span>Occupied</span></th>
                                      <th className="col-3 availableTh" scope="col">{this.state.DashboardTrayData.buildingTypeList != undefined? this.state.DashboardTrayData.buildingTypeList.length>0?this.state.DashboardTrayData.buildingTypeList[0].grandTotalA:0:0}
                                      <span>Available</span></th>
                                    </tr>
                                  </thead>
                                  <CustomScroll style={{ height: 100 }}>
                                  <tbody>
                                  {this.state.DashboardTrayData.buildingTypeList != undefined && this.state.DashboardTrayData.buildingTypeList.length>0?
                                    this.state.DashboardTrayData.buildingTypeList.map(items => (
                                      <tr className="d-flex">
                                      <th className="col-6" scope="row">{items.name}</th>
                                      <td className="col-3 occupiedTd"><span className="badge badge-danger">{items.occupied}</span></td>
                                      <td className="col-3 availableTd"><span className="badge badge-success">{items.available}</span></td>
                                    </tr>
                                      )):null
                                  }
                                   
                                  </tbody>
                                  </CustomScroll>
                                </table>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                     
                      <div className="mt-auto">
                      <div className="row">
                        <div className="col-12">
                        <hr className="ruler" />
                        </div>
                        <div className="col-6 text-center">
                          <div className="totalCount">
                            <div className="badge">
                            {this.state.DashboardTrayData.oneTimeNiyaz}
                              <span>Total</span>
                            </div>
                            <h4>One Time Niyaz {this.state.DashboardTrayData.niyazType=='B'?'Breakfast':this.state.DashboardTrayData.niyazType=='L'?'Lunch':'Dinner'}</h4>
                          </div>
                        </div>
                        <div className="col-6 text-center">
                          <div className="totalCount">
                            <div className="badge">
                            {this.state.DashboardTrayData.thalCount}
                              <span>Total</span>
                            </div>
                            <h4>Thal Count For {this.state.DashboardTrayData.niyazType=='B'?'Breakfast':this.state.DashboardTrayData.niyazType=='L'?'Lunch':'Dinner'}</h4>
                          </div>
                        </div>
                        <div className="col-12">
                        <hr className="ruler" />
                        </div>
                        </div>
                      </div>
                  <div className="mt-auto">
                      {/* <div className="row ">
                        <div className="col-12">
                          <h2>Visitors - <b>{this.state.DashboardTrayData.male + this.state.DashboardTrayData.female+ this.state.DashboardTrayData.child}</b></h2>
                        </div>
                        <div className="col-4 text-center">
                          <div className="guestCount maleCount">
                            <div className="badge">
                            {this.state.DashboardTrayData.male}
                            </div>
                            <h4>Male</h4>
                          </div>
                        </div>
                        <div className="col-4 text-center">
                          <div className="guestCount femaleCount">
                            <div className="badge">
                            {this.state.DashboardTrayData.female}
                            </div>
                            <h4>Female</h4>
                          </div>
                        </div>
                        <div className="col-4 text-center">
                          <div className="guestCount childCount">
                            <div className="badge">
                            {this.state.DashboardTrayData.child}
                            </div>
                            <h4>Child</h4>
                          </div>
                        </div>
                      </div> */}
                   
                      </div>
                    </div>
                   
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="modal fade currentStatusModal" tabIndex={-1} role="dialog" aria-hidden="true">
          <div className="modal-dialog modal-xl" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Waiting</h5>
                <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                </button>
              </div>
              <div className="modal-body">
                <div className="table-responsive-sm">
                  <table className="table table-fixed">
                    <thead>
                      <tr>
                        <th scope="col">Wating No.</th>
                        <th scope="col">Booking ID</th>
                        <th scope="col">ITS No.</th>
                        <th scope="col">Name</th>
                        <th scope="col">From</th>
                        <th scope="col">To</th>
                        <th scope="col">Room</th>
                        <th scope="col">Visitor</th>
                        {/* <th scope="col">Room Type</th> */}
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <CustomScroll>
                      <tbody>
                      {this.state.trayicon == 'waiting' ?
                        this.state.DashboardTrayDataDetails.map(items => (
                        <tr>
                          {/* <td>01</td> */}
                          <td title={items.statusDescription}>{items.statusDescription}</td>
                          <td title={items.bookingID} className="bookingIDPopUp" data-toggle="modal" data-target=".reportModal" data-whatever="" onClick={event=>this.BPopUpHandler(items.bookingID,false)}>{items.bookingID}</td>
                          <td title={items.itsID}>{items.itsID}</td>
                          <td title={items.itsName}>{items.itsName}</td>
                          <td title={items.checkIn}>{items.checkIn}</td>
                          <td title={items.checkOut}>{items.checkOut}</td>
                          <td title={items.action}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{items.action}</td>
                          <td title={items.visitorCount}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{items.visitorCount}</td>
                          {/* <td>{items.bookingID}</td> */}
                          <td title="Go to Waiting page"><button style={{cursor:'pointer'}} className="btn btnSmall" data-dismiss="modal" onClick={()=>this.WaitingHandler(items)}>Waiting List</button></td>
                        </tr>
                      )):null}
                       </tbody>
                    </CustomScroll>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="modal fade checkinModal" tabIndex={-1} role="dialog" aria-hidden="true">
          <div className="modal-dialog modal-xl" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Total Rooms Occupied</h5>
                <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                </button>
              </div>
              <div className="modal-body">
                <div className="table-responsive-sm">
                  <table className="table table-fixed">
                    <thead>
                      <tr>
                        {/* <th scope="col">Wating No.</th> */}
                        <th scope="col">Booking ID</th>
                        <th scope="col">ITS No.</th>
                        <th scope="col">Name</th>
                        <th scope="col">From</th>
                        <th scope="col">To</th>
                        <th scope="col">Room No.</th>
                        <th scope="col">Visitor</th>
                        {/* <th scope="col">Room Type</th> */}
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <CustomScroll>
                      <tbody>
                      {this.state.trayicon == 'checkin' ?
                      this.state.DashboardTrayDataDetails.map(items => (
                        <tr>
                          {/* <td>01</td> */}
                          <td title={items.bookingID} className="bookingIDPopUp" data-toggle="modal" data-target=".reportModal" data-whatever="" onClick={event=>this.BPopUpHandler(items.bookingID,false)}>{items.bookingID}</td>
                          <td title={items.itsID}>{items.itsID}</td>
                          <td title={items.itsName}>{items.itsName}</td>
                          <td title={items.checkIn}>{items.checkIn}</td>
                          <td title={items.checkOut}>{items.checkOut}</td>
                          <td >{items.roomList.map(items => (
                                  <div title = {items.roomNumber +' ('+ items.buildingName+')'}>{items.roomNumber} ({items.buildingName})<br/></div>
                                  ))}</td>
                          <td title={items.visitorCount}>{items.visitorCount}</td>
                          {/* <td>{items.bookingID}</td> */}
                          <td>{items.action == 1?
                          <button style={{cursor:'pointer'}} className="btn btnSmall" data-dismiss="modal" onClick={()=>this.CheckOutHandler(items)}>Check-Out</button>
                          :<span className="badge badge-pill badge-warning">Bldg Check-out Pndg</span>}
                          </td>
                        </tr>
                      )):null}
                      </tbody>
                    </CustomScroll>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="modal fade checkoutModal" tabIndex={-1} role="dialog" aria-hidden="true">
          <div className="modal-dialog modal-xl" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Rooms Checked-Out (Today)</h5>
                <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                </button>
              </div>
              <div className="modal-body">
                <div className="table-responsive-sm">
                  <table className="table table-fixed">
                    <thead>
                      <tr>
                        {/* <th scope="col">Wating No.</th> */}
                        <th scope="col">Booking ID</th>
                        <th scope="col">ITS No.</th>
                        <th scope="col">Name</th>
                        <th scope="col">From</th>
                        <th scope="col">To</th>
                        <th scope="col">Room No.</th>
                        <th scope="col">Visitor</th>
                        {/* <th scope="col">Room Type</th> */}
                        {/* <th scope="col">Status</th> */}
                      </tr>
                    </thead>
                    <CustomScroll>
                      <tbody>
                      {this.state.trayicon == 'checkout' ?
                      this.state.DashboardTrayDataDetails.map(items => (
                        <tr>
                          {/* <td>01</td> */}
                          <td title={items.bookingID} className="bookingIDPopUp" data-toggle="modal" data-target=".reportModal" data-whatever="" onClick={event=>this.BPopUpHandler(items.bookingID,false)}>{items.bookingID}</td>
                          <td title={items.itsID}>{items.itsID}</td>
                          <td title={items.itsName}>{items.itsName}</td>
                          <td title={items.checkIn}>{items.checkIn}</td>
                          <td title={items.checkOut}>{items.checkOut}</td>
                          <td>{items.roomList.map(items => (
                                  <div title = {items.roomNumber +' ('+ items.buildingName+')'}>{items.roomNumber} ({items.buildingName})<br/></div>
                                  ))}</td>
                          <td title={items.visitorCount}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{items.visitorCount}</td>
                          {/* <td>{items.statusDescription}</td> */}
                          {/* <td>{items.bookingID}</td> */}
                          {/* <td><a style={{cursor:'pointer'}} className="btn btnSmall" data-dismiss="modal" onClick={()=>this.CheckOutHandler(items)}>Check-Out</a></td> */}
                        </tr>
                      )):null}
                      </tbody>
                    </CustomScroll>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="modal fade overtimeModal" tabIndex={-1} role="dialog" aria-hidden="true">
          <div className="modal-dialog modal-xl" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Over Time</h5>
                <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                </button>
              </div>
              <div className="modal-body">
                <div className="table-responsive-sm">
                  <table className="table table-fixed">
                    <thead>
                      <tr>
                        {/* <th scope="col">Wating No.</th> */}
                        <th scope="col">Booking ID</th>
                        <th scope="col">ITS No.</th>
                        <th scope="col">Name</th>
                        <th scope="col">From</th>
                        <th scope="col">To</th>
                        <th scope="col">Room No.</th>
                        <th scope="col">Visitor</th>
                        {/* <th scope="col">Room Type</th> */}
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <CustomScroll>
                      <tbody>
                      {this.state.trayicon == 'overtime' ?
                      this.state.DashboardTrayDataDetails.map(items => (
                        <tr>
                          {/* <td>01</td> */}
                          <td title={items.bookingID} className="bookingIDPopUp" data-toggle="modal" data-target=".reportModal" data-whatever="" onClick={event=>this.BPopUpHandler(items.bookingID,false)}>{items.bookingID}</td>
                          <td title={items.itsID}>{items.itsID}</td>
                          <td title={items.itsName}>{items.itsName}</td>
                          <td title={items.checkIn}>{items.checkIn}</td>
                          <td title={items.checkOut}>{items.checkOut}</td>
                          <td>{items.roomList.map(items => (
                                  <div title = {items.roomNumber +' ('+ items.buildingName+')'}>{items.roomNumber} ({items.buildingName})<br/></div>
                                  ))}</td>
                          <td title={items.visitorCount}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{items.visitorCount}</td>
                          <td title={items.statusDescription}>{items.statusDescription =="Occupied"?
                              <span className="badge badge-pill badge-pending">{items.statusDescription}</span>
                              :<span className="badge badge-pill badge-warning">Bldg Check-out Pndg</span>}</td>
                          {/* <td>{items.bookingID}</td> */}
                          {/* <td><a style={{cursor:'pointer'}} className="btn btnSmall" data-dismiss="modal" onClick={()=>this.CheckOutHandler(items)}>Check-Out</a></td> */}
                        </tr>
                      )):null}
                      </tbody>
                    </CustomScroll>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="modal fade maintenanceModal" tabIndex={-1} role="dialog" aria-hidden="true">
          <div className="modal-dialog modal-xl" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Maintenance</h5>
                <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                </button>
              </div>
              <div className="modal-body">
                <div className="table-responsive-sm">
                  <table className="table table-fixed">
                    <thead>
                      <tr>
                        {/* <th scope="col">Wating No.</th> */}
                        <th scope="col">Room No.</th>
                        <th scope="col">Building</th>
                        <th scope="col">Room Type</th>
                        {/* <th scope="col">ITS No.</th>
                      <th scope="col">Name</th> */}
                        <th scope="col">Under Maintenance Since</th>
                        <th scope="col">Remarks</th>

                        {/* <th scope="col">Visitor</th>
                      <th scope="col">Room Type</th> */}
                        {/* <th scope="col">Status</th> */}
                      </tr>
                    </thead>
                    <CustomScroll>
                      <tbody>
                      {this.state.trayicon == 'maintenance' ?
                      this.state.DashboardTrayDataDetails.map(items => (
                        <tr>
                          {/* <td>01</td> */}
                          <td title={items.bookingID}>{items.bookingID}</td>
                          <td title={items.itsName}>{items.itsName}</td>
                          <td title={items.action}>&nbsp;&nbsp;&nbsp;{items.action}</td>
                          <td title={items.checkIn}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{items.checkIn}</td>
                          <td title={items.statusDescription}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{items.statusDescription}</td>
                          {/* <td><a style={{cursor:'pointer'}} className="btn btnSmall" data-dismiss="modal" onClick={()=>this.CheckOutHandler(items)}>Check-Out</a></td> */}
                        </tr>
                      )):null}
                      </tbody>
                    </CustomScroll>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

     

      </section>
 
    <PopUp bdata = {this.state.bdata} showcheckout={this.state.showcheckout}/>
    </>
      );
    }
  }

  export default Dashboard;