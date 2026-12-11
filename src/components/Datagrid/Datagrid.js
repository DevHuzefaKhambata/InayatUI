import React, { Component } from "react";
import CustomScroll from "react-custom-scroll";
//import DatePicker from "react-datepicker";
//import Moment from "react-moment";
import "./DataTableDemo.css";
//import { Route, Switch } from 'react-router-dom';

class TravelHistory extends Component {
  render() {
    return (
      <section className="middleContainer">
        <div className="travleHistoryPageContainer ">
          <div className="container-fluid h-100">
            <div className="row h-100">
              <div className="col-12 h-100">
                <div className="wrapper h-100">
                  <h2>Travel history</h2>
                  {this.props.Travelform}
                  <div className="travleHistoryList table-responsive">
                    <table className="table table-fixed">
                      <thead>
                        <tr>
                          <th scope="col">ITS No.</th>
                          <th scope="col">Name</th>
                          <th scope="col">Booking ID</th>
                          <th scope="col">Visit Type</th>
                          <th scope="col">Mazar</th>
                          <th scope="col">Phone</th>
                          <th scope="col">Arrival Date</th>
                          <th scope="col">Departure Date</th>
                          <th scope="col">Visitor</th>
                          <th scope="col">Warning</th>
                          <th scope="col"></th>
                          <th scope="col">Khidmat</th>
                        </tr>
                      </thead>
                      <CustomScroll>
                        <tbody>
                          <tr
                            data-toggle="collapse"
                            data-target=".collapseRowTaherabaad"
                            aria-expanded="true"
                            aria-controls="collapseRowTaherabaad"
                            className="mainRow"
                          >
                            <td title="30910240">30910240</td>
                            <td title="Abdeali bhai  Aliasgar bhai Tandawala">
                              Abdeali bhai Aliasgar bhai Tandawala
                            </td>
                            <td
                              className="bookingIDPopUp"
                              data-toggle="modal"
                              data-target=".reportModal"
                              data-whatever=""
                            >
                              TAH2020-2270
                            </td>
                            <td title="Stay">Stay</td>
                            <td title="Taherabaad">Taherabaad</td>
                            <td title="+918005618868">+918005618868</td>
                            <td title="29 Dec,2020">29 Dec,2020</td>
                            <td title="30 Dec,2020">30 Dec,2020</td>
                            <td title="8">8</td>
                            <td title="">
                              <input
                                type="text"
                                maxlength="100"
                                title=""
                                className="form-control"
                                placeholder="-"
                                value=""
                              />
                            </td>
                            <td>
                              <button
                                title="Add Warning"
                                className="plusIcon"
                              ></button>
                            </td>
                            <td>-</td>
                          </tr>
                          <tr
                            data-toggle=""
                            data-target=""
                            aria-expanded="true"
                            aria-controls=""
                            className="collapseRowTaherabaad collapse show"
                          >
                            <td title="30910240"></td>
                            <td title="Abdeali bhai  Aliasgar bhai Tandawala"></td>
                            <td
                              className="bookingIDPopUp"
                              data-toggle="modal"
                              data-target=".reportModal"
                              data-whatever=""
                            >
                              TAH2020-1903
                            </td>
                            <td title="Stay">Stay</td>
                            <td title="Taherabaad">Taherabaad</td>
                            <td title="+918005618868"></td>
                            <td title="24 Dec,2020">24 Dec,2020</td>
                            <td title="24 Dec,2020">24 Dec,2020</td>
                            <td title="11">11</td>
                            <td title="">
                              <input
                                type="text"
                                maxlength="100"
                                title=""
                                className="form-control"
                                placeholder="-"
                                value=""
                              />
                            </td>
                            <td>
                              <button
                                title="Add Warning"
                                className="plusIcon"
                              ></button>
                            </td>
                            <td></td>
                          </tr>
                        </tbody>
                        {/* <tbody> */}
                        {/* {this.props.NoDataAvailable}
                          {this.props.TravelList} */}
                        {/* <tr>
                            <td>1245678</td>
                            <td>Mr. Yusuf Hammond</td>
                            <td>Place</td>
                            <td>9800098000</td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="exclamBtn" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>  
                          <tr className=" collapseRow1" >
                            <td></td>
                            <td></td>
                            <td>Place</td>
                            <td></td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="plusIcon" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>
                          <tr className="collapse " >
                            <td></td>
                            <td></td>
                            <td>Place</td>
                            <td></td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="plusIcon" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>
                          <tr className="collapse collapseRow1 show" >
                            <td></td>
                            <td></td>
                            <td>Place</td>
                            <td></td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="plusIcon" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>
                          <tr  data-toggle="collapse" data-target=".collapseRow2" aria-expanded="false" 
                          aria-controls="collapseRow2">
                            <td>1245678</td>
                            <td>Mr. Yusuf Hammond</td>
                            <td>Place</td>
                            <td>9800098000</td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="exclamBtn" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>  
                          <tr className="collapse collapseRow2" >
                            <td></td>
                            <td></td>
                            <td>Place</td>
                            <td></td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="plusIcon" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>
                          <tr className="collapse collapseRow2" >
                            <td></td>
                            <td></td>
                            <td>Place</td>
                            <td></td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="plusIcon" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>
                          <tr className="collapse collapseRow2" >
                            <td></td>
                            <td></td>
                            <td>Place</td>
                            <td></td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="plusIcon" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>
                        */}
                        {/* <tr  data-toggle="collapse" data-target=".collapseRow3" aria-expanded="false" 
                          aria-controls="collapseRow3">
                            <td>1245678</td>
                            <td>Mr. Yusuf Hammond</td>
                            <td>Place</td>
                            <td>9800098000</td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="exclamBtn" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>  
                          <tr className="collapse collapseRow3" >
                            <td></td>
                            <td></td>
                            <td>Place</td>
                            <td></td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="plusIcon" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>
                          <tr className="collapse collapseRow3" >
                            <td></td>
                            <td></td>
                            <td>Place</td>
                            <td></td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="plusIcon" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>
                          <tr className="collapse collapseRow3" >
                            <td></td>
                            <td></td>
                            <td>Place</td>
                            <td></td>
                            <td>25 JAN 19</td>
                            <td>27 JAN 19</td>
                            <td>202</td>
                            <td>6</td>
                            <td><input type="text" className="form-control" placeholder="Remark goes here" /></td>
                            <td><button className="plusIcon" /></td>
                            <td>
                              <button className="contriIcon" />
                            </td>
                          </tr>
                        */}

                        {/* </tbody> */}
                      </CustomScroll>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {this.props.DialogBOX}
      </section>
    );
  }
}

export default TravelHistory;
