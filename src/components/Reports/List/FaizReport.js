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
      
                const Param = {
                    startdate:new Date().toISOString(),
                    enddate: new Date().toISOString(),
                  }; 
                  axios
                      .post("/Report/Report_GetActualThalCountList",Param, config)
                      .then(res => {
                          if (res.data.result.length>0) {
                            this.setState({ReceiptList:res.data.result})
                            this.PaginationData();
                          } 
                          else {
                            //toast.info("No Data Available");
                          }
                        
                      })
                      .catch(err => {
                          toast.error("Error in accessing data");
                          //this.setState({ loading: false });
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

    
    SearchButtonHandler = (event)=>{
            if(this.state.startdate!=null && this.state.enddate!=null)
            {
            const config = {
                headers: { Authorization: `Bearer ${localStorage.token}` }
            };
        
            const Param = {
                startdate:this.state.startdate.toISOString(),
                enddate: this.state.enddate.toISOString()
            }; 
            axios
            .post("/Report/Report_GetActualThalCountList",Param, config)
            .then(res => {
                if (res.data.result.length>0) {
                  this.setState({ReceiptList:res.data.result})
                  this.PaginationData();
                } 
                else {
                  toast.info("No Data Available");
                  this.setState({ReceiptList:[]})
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
                        <td title = {items.displayDate}>{items.displayDate}</td>
                        <td title = {items.bactual}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{items.bactual}</td>
                        <td title = {items.lactual}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{items.lactual}</td>
                        <td title = {items.dactual}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{items.dactual}</td>
                        <td title = {items.lmodby}>{items.lmodby == ""?"-":items.lmodby}</td>
                        <td title = {items.lmodon}>{items.lmodon}</td>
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
              url: 'Report/Faizpdf', //your url
              method: 'POST',
              responseType: 'blob',
              headers: { Authorization: `Bearer ${localStorage.token}` },
              data: {
                startdate:this.state.startdate.toISOString(),
                enddate: this.state.enddate.toISOString()
              }
             
            }).then((response) => {
               const url = window.URL.createObjectURL(new Blob([response.data]));
               const link = document.createElement('a');
               link.href = url;
               link.setAttribute('download', 'Faiz Report.pdf'); //or any other extension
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
        <div className="form-group col-md-2"></div>
        <div className="form-group col-md-2"></div>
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

    let NoDataAvailable = (
        <div className="media ">
          <img className="align-self-center mr-2" src={noData} alt="" />
          <div className="media-body align-self-center">
            <p className="m-0 text-uppercase">No Data Available</p>
          </div>
        </div>
      );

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
   
    return (
      <Aux1>
        <div className={this.props.classType} id="List" role="tabpanel">
        <div className="row h-100">
                      <div className="col-12 h-100">
                      <div className="wrapper h-100">
                  {SearchArea}
                  <div className="reportFaizListPage mt-1">
                  <table className="table borderless table-fixed receiptListPage">
                      <thead>
                        <tr>
                          <th scope="col">Date</th>
                          <th scope="col">Breakfast Actual Thal Count</th>
                          <th scope="col">Lunch Actual Thal Count</th>
                          <th scope="col">Dinner Actual Thal Count</th>
                          <th scope="col">Last Modified By</th>
                          <th scope="col">Last Modified On</th> 
                          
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
