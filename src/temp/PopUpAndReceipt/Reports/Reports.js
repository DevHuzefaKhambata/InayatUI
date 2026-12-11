import React, { Component } from 'react';
import CustomScroll from 'react-custom-scroll';
import { Route, Redirect } from 'react-router-dom';
import DatePicker from "react-datepicker";
import Moment from 'react-moment';

import './Reports.css';

let Userimg = require('../../styles/img/user.png');
class Reports extends Component {
  render() {
    return (

      <section className="middleContainer">
        <div className="reportPageContainer">
          <div className="container-fluid h-100">
            <div className="row h-100" >
              <div className="col-12">
                <div className="wrapper h-100">
                  <div className="waitingWrapper ">
                    <div className="row mb-4 align-items-center">
                      <div className="col-6"><h2 className="mb-0 flowerHead">Report</h2></div>
                      <div className="media" data-toggle="modal" data-target=".reportModal" data-whatever="">
                        <p>call Modal</p>

                      </div>
                      <div className="col-3 ml-auto">
                        <div className="searchBox">
                          <input className="form-control" maxlength="100"  type="search" placeholder="search" />
                        </div>
                      </div>
                      <div className="col-1">
                        <button className="excelIcon" />
                      </div>
                    </div>

                    <div className="reportFields">
                      <form>
                        <div className="form-row">
                          <div className="form-group col-md-2">
                            <label htmlFor>Report Type</label>
                            <input type="text" className="form-control" id placeholder="Report Type" />
                          </div>
                          <div className="form-group col-md-3">
                            <label htmlFor>ITS No.\Visitor Name</label>
                            <input type="text" className="form-control" id placeholder="ITS No.\Visitor Name" />
                          </div>
                          <div className="form-group col-md-2">
                            <label htmlFor>City</label>
                            <input type="text" className="form-control" id placeholder="City" />
                          </div>
                          <div className="form-group col-md-2">
                            <label htmlFor>Start Date</label>
                            <DatePicker selected={new Date()}
                              showTimeSelect
                              timeIntervals={30}
                              timeCaption="Time"
                              dateFormat="d MMM, yyyy h:mm aa"
                              todayButton="Today"
                              isClearable
                              showPopperArrow={false} className="calendarIcon form-control" />    </div>
                          <div className="form-group col-md-2">
                            <label htmlFor>End Date</label>
                            <DatePicker selected={new Date()}
                              showTimeSelect
                              timeIntervals={30}
                              timeCaption="Time"
                              dateFormat="d MMM, yyyy h:mm aa"
                              todayButton="Today"
                              isClearable
                              showPopperArrow={false} className="calendarIcon form-control" />    </div>
                          <div className="form-group ml-auto mt-auto">
                            <a style={{cursor:'pointer'}} className="btn">Search</a>
                          </div>
                        </div>

                      </form>
                    </div>
                    <div className="reportListTable">
                      <table className="table borderless table-fixed h-100">
                        <thead>
                          <tr>
                            <th scope="col">ITS No.</th>
                            <th scope="col">Name</th>
                            <th scope="col">Phone</th>
                            <th scope="col">Email</th>
                            <th scope="col">From</th>
                            <th scope="col">To</th>
                            <th scope="col">City</th>
                            <th scope="col">Amount</th>
                            <th scope="col">Mode of payment</th>
                            <th scope="col">Status</th>
                          </tr>
                        </thead>
                        <CustomScroll >
                          <tbody>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusPartially">Partially Received</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusReceived">Received</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusPending">Pending</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusPartially">Partially Received</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusReceived">Received</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusPending">Pending</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusPartially">Partially Received</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusReceived">Received</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusPending">Pending</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusPartially">Partially Received</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusReceived">Received</span></td>
                            </tr>
                            <tr>
                              <td>1245678</td>
                              <td>Mr. Yusuf Hammond</td>
                              <td>9880098800</td>
                              <td>NAme@Name.com</td>
                              <td>25 JAN 19</td>
                              <td>27 JAN 19</td>
                              <td>Location</td>
                              <td>2000</td>
                              <td>Cash</td>
                              <td><span className="statusPending">Pending</span></td>
                            </tr>

                          </tbody>
                        </CustomScroll>
                      </table>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
          <div className="modal fade reportModal " tabIndex={-1} role="dialog" aria-hidden="true" >
            <div className="modal-dialog modal-xl" role="document">
              <div className="modal-content">

                <div className="modal-body">
                  <div className="container-fluid">
                    <div className="row mb-4">
                      <div className="col-8"><h2 className="m-0">Occupation Details</h2></div>
                      <div className="col-4 text-right"></div>
                    </div>
                    <div className="row">

                      <div className="col-3">
                        <div className="personalInfo">
                          <div className="nameAndIts text-center">
                            <div className="img"><img src={Userimg} alt="Generic placeholder image" /></div>
                              <p className="name ">Mr. Yusuf Hammond</p>
                              <p className="itsNo">ITS. 1245678</p>
                          </div>
                          <div className="d-flex justify-content-between ">
                                <div className="p-1">
                                  <h5>Visitor Phone No.</h5>
                                  <p>9898989898</p>
                                </div>
                              
                                <div className="p-1 text-right">
                                  <h5>Gender</h5>
                                  <p>Male-Married</p>
                                </div>
                              </div>
                              <div className="d-flex justify-content-between ">
                                <div className="p-1">
                                  <h5>From</h5>
                                  <p>Pune</p>
                                </div>
                              
                                <div className="p-1 text-right">
                                  <h5>Last Visit</h5>
                                  <p>12/03/16</p>
                                </div>
                              </div>
                        </div>
                      </div>
                      <div className="col-3 borderLR">
                        <div className="userServiceInfo">
                        <div className="d-flex justify-content-between ">
                                <div className="p-1">
                                  <h5>Check In</h5>
                                  <p>02/06/2019</p>
                                  <p>09:12 am</p>
                                </div>
                              
                                <div className="p-1 text-right">
                                  <h5>Check Out</h5>
                                  <p>03/06/2019</p>
                                  <p>10:30 am</p>
                                </div>
                              </div>
                              <div className="d-flex justify-content-between ">
                                <div className="p-1">
                                  <h5>Room No.</h5>
                                  <p>204</p>
                                  <p>210</p>
                                </div>
                              
                                <div className="p-1 text-right">
                                  <h5>Room Type</h5>
                                  <p>Single</p>
                                  <p>Double</p>
                                </div>
                              </div>

                              <div className="d-flex justify-content-between ">
                                <div className="p-1">
                                  <h5>Room </h5>
                                  <p>2</p>
                                  
                                </div>
                              
                                <div className="p-1 text-right">
                                  <h5>Visitor</h5>
                                  <p>6</p>
                                  
                                </div>
                              </div>
                              <div className="d-flex justify-content-between ">
                                <div className="p-1">
                                  <h5>Gender</h5>
                                  <p>Male 2, Female 3</p>
                                  
                                </div>
                              
                              
                              </div>
                       
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="otherVisitorDetails">
                          <h5>Other Visitor Details</h5>
                          <div>
                          <table className="table borderless table-fixed">
                      <thead>
                        <tr>
                          <th></th>
                          <th>ITS Number</th>
                          <th>Visitor Name</th>
                          <th>Age</th>
                          
                        </tr>
                      </thead>
                      <CustomScroll>
                        <tbody>
                          <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        <tr>
                          <td><img src={Userimg} alt="Generic placeholder image" /></td>
                          <td>45789</td>
                          <td>Other Visitor Name</td>
                          <td>40</td>
                          
                        </tr>
                        </tbody>
                      </CustomScroll>
                    </table>
                          </div>
                        </div>
                      </div>
                      <div className="col-12 text-center mt-4"><button className="btn" data-dismiss="modal" aria-label="Close">Close</button></div>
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

export default Reports;