import React, { Component } from 'react';
import { Redirect } from 'react-router-dom';
import withErrorHandler from '../../../hoc/withErrorHandler/withErrorHandler';
import axios from '../../../axios-api';
import Aux1 from '../../../hoc/Aux1/Aux1';
import { toast } from 'react-toastify';
import DatePicker from "react-datepicker";
import MultiSelect from 'react-multiselect-checkboxes';
import CustomScroll from "react-custom-scroll";

import ReactPaginate from 'react-paginate';

const noData = require("../../../styles/img/exclamIcon.png");

class List extends Component {
  state = {
   
    RedirectPath:"",
    CameFromComponent: "List",
    CameFromRoute: "/Receipt",
    ReceiptList:[],
    showadd:true,
    startdate:new Date(),
    enddate:new Date(),
    defaultstartdate:new Date(),
    defaultenddate:new Date(),
    searchkey:"",
    amount:"",
    Total:0,
    Receipts:0,
    AccountList:[],
    AccountForList:[],
    ModeList:[],
    UserList:[],
    UserITS:0,
    UserName:"All",
    SAccountList:[],
    SAccountForList:[],
    SModeList:[],
    CounterList:[],
    SCounterList:[],
    DeleteItem:{},
    DeleteRemark:"",
    PrintData:{},

    offset: 0,
    data: [],
    perPage: 10,
    currentPage: 0,
    perPageList:[{id:5},{id:10},{id:15},{id:25},{id:50}]
  };


  componentDidMount() {
    const config = {
        headers: { Authorization: `Bearer ${localStorage.token}` }
      };
      
      axios
          .get("/Report/Report_GetDropDownListForReport", config)
          .then(res => {
              if (res.data.result.accountList.length>0) {
                this.setState({AccountList:res.data.result.accountList,
                                AccountForList:res.data.result.accountForList,
                                ModeList:res.data.result.modeOfPaymentList,
                                UserList:res.data.result.userList,
                                CounterList:res.data.result.counterList,
                                SAccountList:[res.data.result.accountList[0]],
                                SAccountForList:[res.data.result.accountForList[0]],
                                SModeList:[res.data.result.modeOfPaymentList[0]],
                                SCounterList:[res.data.result.counterList[0]]
                                })

                  const Param = {
                    startdate:new Date().toISOString(),
                    enddate: new Date().toISOString(),
                    searchkey : "",
                    itsid:0,
                    accountList:[res.data.result.accountList[0]],
                    accountForList:[res.data.result.accountForList[0]],
                    modeOfPaymentList:[res.data.result.modeOfPaymentList[0]],
                    counterList:[res.data.result.counterList[0]]
                  }; 
                  axios
                      .post("/Report/Report_GetAccountsReport",Param, config)
                      .then(res => {
                          if (res.data.result.length>0) {
                            this.setState({ReceiptList:res.data.result,
                                Total:res.data.result[0].totalAmount,
                                Receipts:res.data.result.length})
                            
                                this.PaginationData();
                          } 
                          else {
                           // toast.info("No Data Available");
                          }
                        
                      })
                      .catch(err => {
                          toast.error("Error in accessing data");
                          //this.setState({ loading: false });
                      });

              } 
              else {
                toast.info("No Data Available");
              }
              
          })
          .catch(err => {
              toast.error("Error in accessing data");
              this.setState({ loading: false });
          });

    
  }

    setStartDate = (date) =>{
        if(date == null)
        {
            this.setState({startdate:this.state.defaultstartdate})
            toast.error("Please select start date")
        }
        {
            this.setState({startdate:date})
        }
        }

    setEndDate = (date) =>{
            if(date == null)
            {
                toast.error("Please select end date")
                //this.setState({enddate:this.state.defaultenddate})
                this.setState({enddate:this.state.defaultenddate})
            }
            {
                this.setState({enddate:date})
            }
        }

    // SearchHandler = (event)=>{
    //         this.setState({searchkey:event.target.value})
    //     }

    SearchButtonHandler = (event)=>{
            if(this.state.startdate!=null && this.state.enddate!=null)
            {
            const config = {
                headers: { Authorization: `Bearer ${localStorage.token}` }
            };
        
            const Param = {
                startdate:this.state.startdate.toISOString(),
                enddate: this.state.enddate.toISOString(),
                searchkey : this.state.searchkey,
                itsid:this.state.UserITS,
                accountList:this.state.SAccountList,
                accountForList:this.state.SAccountForList,
                modeOfPaymentList:this.state.SModeList,
                counterList:this.state.SCounterList
            }; 
            axios
            .post("/Report/Report_GetAccountsReport",Param, config)
            .then(res => {
                if (res.data.result.length>0) {
                  this.setState({ReceiptList:res.data.result,
                      Total:res.data.result[0].totalAmount,
                      Receipts:res.data.result.length})

                    this.PaginationData();
                                // Receipts:res.data.result[0].receipts})
                } 
                else {
                  toast.info("No Data Available");
                  this.setState({ReceiptList:[],Total:0,Receipts:0})
                  this.PaginationData();
                }
              
            })
            .catch(err => {
                toast.error("Error in accessing data");
                //this.setState({ loading: false });
            });
                }
                else{
                    toast.error("Please Select Start/End Date")
                }
        }
   
    ASelect = (event) =>{
      const Index = event.findIndex(x => x.label =="All");
      if(Index == 0 && event.length > 1)
      {
        event.splice(0,1)
        this.setState({SAccountList:event});
      }
      else if(event.length ==0)
      {
        this.setState({SAccountList:[this.state.AccountList[0]]});
      }
      else if(Index != 0 && Index !=-1 && event.length > 1)
      {
        this.setState({SAccountList:[this.state.AccountList[0]]});
      }
      else{
        this.setState({SAccountList:event});
      }
      
    }
    AFSelect = (event) =>{
      const Index = event.findIndex(x => x.label =="All");
      if(Index == 0 && event.length > 1)
      {
        event.splice(0,1)
        this.setState({SAccountForList:event});
      }
      else if(event.length ==0)
      {
        this.setState({SAccountForList:[this.state.AccountForList[0]]});
      }
      else if(Index != 0 && Index !=-1 && event.length > 1)
      {
        this.setState({SAccountForList:[this.state.AccountForList[0]]});
      }
      else{
        this.setState({SAccountForList:event});
      }
    }

    MSelect = (event) =>{
      const Index = event.findIndex(x => x.label =="All");
      if(Index == 0 && event.length > 1)
      {
        event.splice(0,1)
        this.setState({SModeList:event});
      }
      else if(event.length ==0)
      {
        this.setState({SModeList:[this.state.ModeList[0]]});
      }
      else if(Index != 0 && Index !=-1 && event.length > 1)
      {
        this.setState({SModeList:[this.state.ModeList[0]]});
      }
      else{
        this.setState({SModeList:event});
      }
    }
      
    handleUserSelectChange=(event)=>{
        const index = event.target.selectedIndex; 
        this.setState({UserITS:this.state.UserList[index].itsid,
                        UserName:this.state.UserList[index].itsName})
    }
    
    CSelect = (event) =>{
      const Index = event.findIndex(x => x.label =="All");
      if(Index == 0 && event.length > 1)
      {
        event.splice(0,1)
        this.setState({SCounterList:event});
      }
      else if(event.length ==0)
      {
        this.setState({SCounterList:[this.state.CounterList[0]]});
      }
      else if(Index != 0 && Index !=-1 && event.length > 1)
      {
        this.setState({SCounterList:[this.state.CounterList[0]]});
      }
      else{
        this.setState({SCounterList:event});
      }
    }

    PaginationData =(perpagetemp)=>{
      let perPage = 0;
      if(perpagetemp != undefined)
      {
        perPage = perpagetemp
      }
      else{
        perPage = this.state.perPage
      }
      const data = this.state.ReceiptList;
              const slice = data.slice(this.state.offset, this.state.offset + perPage)
              const postData = slice.map(items => <React.Fragment>
                   <tr>
                      <td title = {items.createdOn}>{items.createdOn}</td>
                      <td title = {items.counter}>{items.counter}</td>
                      <td title = {items.receiptID} style={{ color: items.cancellationRemark !="" ?"red":null }}>{items.receiptID}&nbsp;{items.cancellationRemark !=""?<span style={{cursor:'pointer'}} title = {"Cancellation Remark :  "+items.cancellationRemark} className="exclamBtn" />:null}</td>
                      <td title = {items.accountName}>{items.accountName}</td>
                      <td title = {items.accountForName}>{items.accountForName}</td>
                      <td title = {items.itsid + ' ('+ items.itsName +')'}>{items.itsid} ({items.itsName})</td>
                      <td title = {items.modeOfPayment}>{items.modeOfPayment}</td>
                      <td title = {items.comments==""?items.amount:items.comments}>{items.comments==""?items.amount:items.comments}</td>
                      <td title = {items.createdBy}>{items.createdBy}</td>
                      
                  </tr>
                  
              </React.Fragment>)

              this.setState({
                  pageCount: Math.ceil(data.length / perPage),
                  perPage:perPage,
                 
                  postData
              })

    }
    handlePageClick = (e) => {
          const selectedPage = e.selected;
          const offset = selectedPage * this.state.perPage;

          this.setState({
              currentPage: selectedPage,
              offset: offset
          }, () => {
              this.PaginationData()
          });

      };
    handlePageCount = (event)=>{
      this.PaginationData(parseInt(event.target.value));
    }

    pdfGenerator = ()=>{
      if(this.state.startdate!=null && this.state.enddate!=null)
            {
           
            axios({
              url: 'Report/Accountpdf', //your url
              method: 'POST',
              responseType: 'blob',
              headers: { Authorization: `Bearer ${localStorage.token}` },
              data: {
                startdate:this.state.startdate.toISOString(),
                enddate: this.state.enddate.toISOString(),
                searchkey : this.state.searchkey,
                itsid:this.state.UserITS,
                accountList:this.state.SAccountList,
                accountForList:this.state.SAccountForList,
                modeOfPaymentList:this.state.SModeList,
                counterList:this.state.SCounterList
              }
             
            }).then((response) => {
               const url = window.URL.createObjectURL(new Blob([response.data]));
               const link = document.createElement('a');
               link.href = url;
               link.setAttribute('download', 'Voluntary Contribution Report.pdf'); //or any other extension
               document.body.appendChild(link);
               link.click();
            });
              }
                else{
                    toast.error("Please Select Start/End Date")
                }
    }
   
    render() {
    if (this.state.RedirectPath != "") {
      // return <Redirect to={this.state.RedirectPath}/>
      return (
        <Redirect
          to={{
            pathname: this.state.RedirectPath,
            //state: { stateName: this.state.anyState}
            state: this.state
          }}
        />
      );
    }

    let SearchArea = (
      <Aux1>
    <div className="row align-items-center">
        <div className="col-2">
    <h2 className="mb-0 flowerHead">{this.props.reportName}</h2>
        </div>
        <div className="form-group col-md-2 multiSelectWrap">
            <label htmlFor>Account List</label>
            <MultiSelect
                value={this.state.SAccountList}
                onChange={event =>
                    this.ASelect(event)
                }
                isClearable = {true}
                className ="multiListWrap"
                options={this.state.AccountList} />
        </div>
        <div className="form-group col-md-2 multiSelectWrap">
            <label htmlFor>Donation Category</label>
            <MultiSelect
                value={this.state.SAccountForList}
                onChange={event =>
                    this.AFSelect(event)
                }
                isClearable = {true}
                className ="multiListWrap"
                options={this.state.AccountForList} />
        </div>
        <div className="form-group col-md-2 multiSelectWrap">
            <label htmlFor>Donation Mode</label>
            <MultiSelect
                value={this.state.SModeList}
                onChange={event =>
                    this.MSelect(event)
                }
                isClearable = {true}
                className ="multiListWrap"
                options={this.state.ModeList} />
        </div>
        <div className="form-group col-md-2 ">
            <label htmlFor>Created By</label>
            <select
                className="form-control "
                value={this.state.UserName}
                onChange={event =>
                  this.handleUserSelectChange(event)
                }
              >
                {/* <option>Select Account</option> */}
                {this.state.UserList.map(items => (
                    
                  <option value = {items.itsName}>{items.itsName}</option>
                ))}
              </select>
        </div>
        <div className="form-group col-md-2 multiSelectWrap">
            <label htmlFor>Counter</label>
            <MultiSelect
                value={this.state.SCounterList}
                onChange={event =>
                    this.CSelect(event)
                }
                isClearable = {true}
                className ="multiListWrap"
                options={this.state.CounterList} />
        </div>
    </div>
      
      <div className="row align-items-center">
      <div className="col-2">
           
        </div>
        <div className="form-group col-md-2">
            <label>Start Date</label>
                <DatePicker
                selected={this.state.startdate}
                //showTimeSelect
                timeIntervals={30}
                timeCaption="Time"
                dateFormat="d MMM, yyyy"
                todayButton="Today"
                //isClearable
                showPopperArrow={false}
                className="calendarIcon form-control"
                onChange={date => this.setStartDate(date)}
            />
        </div>
        
        <div className="form-group col-md-2">
        <label>End Date</label>
          <DatePicker
            selected={this.state.enddate}
            //showTimeSelect
            timeIntervals={30}
            timeCaption="Time"
            dateFormat="d MMM, yyyy"
            todayButton="Today"
            //isClearable
            showPopperArrow={false}
            className="calendarIcon form-control"
            onChange={date => this.setEndDate(date)}
          />
        </div>
        <div className="form-group col-md-2">
            <label>Total Amount</label>
            <h2 className="mb-0 ml-1"><b>Rs. {((this.state.Total).toFixed(1).replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')).slice(0,-2)}</b></h2>
        </div>
        <div className="form-group col-md-2">
            <label>Receipts</label>
            <h2 className="mb-0 ml-1"><b>{this.state.Receipts}</b></h2>
        </div>
        <div className="form-group col-md-1">
        <button className="btn mt-4" onClick={(event)=>this.SearchButtonHandler(event)}>
            Search
          </button>
        </div>
        <div className="form-group col-md-1">
        <button className="pdfIcon mt-4" title="Download as PDF" onClick={()=>this.pdfGenerator()}></button>
        </div>
        </div>
        
      </Aux1>
    );

    let ReceiptList=(
       
        this.state.postData
        
       
      )

      let Pagination =(
        this.state.ReceiptList.length > 0?
        <div className="d-flex align-items-center justify-content-end">
     
          <select
            className="form-controlp "
            value={this.state.perPage}
            onChange={event =>
              this.handlePageCount(event)
            }
            >
            {this.state.perPageList.map(items => (
                
              <option value = {items.id}>{items.id}</option>
            ))}
          </select>
            <ReactPaginate
              previousLabel={"Prev"}
              nextLabel={"Next"}
              breakLabel={"..."}
              breakClassName={"break-me"}
              pageCount={this.state.pageCount}
              marginPagesDisplayed={1}
              pageRangeDisplayed={1}
              onPageChange={this.handlePageClick}
              containerClassName={"pagination"}
              subContainerClassName={"pages pagination"}
              activeClassName={"active"}/>
         
          </div>:null
      )
    let NoDataAvailable = (
        <div className="media ">
          <img className="align-self-center mr-2" src={noData} alt="" />
          <div className="media-body align-self-center">
            <p className="m-0 text-uppercase">No Data Available</p>
          </div>
        </div>
      );
   
    return (
      <Aux1>
        <div className={this.props.classType} id="List" role="tabpanel">
        <div className="row h-100">
                      <div className="col-12 h-100">
                      <div className="wrapper h-100">
                  {SearchArea}
                  <div className="reportListPage mt-1">
                  <table className="table borderless table-fixed receiptListPage">
                      <thead>
                        <tr>
                          <th scope="col">Receipt Date</th>
                          <th scope="col">Counter</th> 
                          <th scope="col">Receipt No</th>
                          <th scope="col">Account</th>
                          <th scope="col">Category</th>
                          <th scope="col">ITS No</th>
                          <th scope="col">Mode</th>                  
                          <th scope="col">Vol. Cont. Hub</th>
                          <th scope="col">Created By</th>
                          
                        </tr>
                      </thead>
                      <CustomScroll >
                        <tbody>
                          {this.state.ReceiptList.length > 0? null:NoDataAvailable}
                          {ReceiptList}
                        </tbody>
                      </CustomScroll>
                      
                    </table>
                  </div>
                  <div className="paginationMain">
                  {/* <div class="row">
                    <div class="col-7">
                      <h2>Add Details</h2>
                      </div>
                      <div class="col-5 text-right">
                        <div class="searchBox">
                          <input type="search" maxlength="100" class="form-control" placeholder="Search ITS, Name"/>
                            </div>
                            </div>
                            </div> */}
                    
                    
                    {Pagination}
                    
                  </div>
                </div>
          </div>
        </div>
      </div>
        
      </Aux1>
    );
  }
}
export default withErrorHandler(List, axios);
