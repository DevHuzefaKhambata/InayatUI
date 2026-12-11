import React, { Component } from 'react';
import { Redirect } from 'react-router-dom';
import withErrorHandler from '../../../hoc/withErrorHandler/withErrorHandler';
import axios from '../../../axios-api';
//import Input from '../../../components/UI/Input/Input';
//import { updateObject,checkValidity } from "../../../shared/utility";
import Aux1 from '../../../hoc/Aux1/Aux1';
import Users_C from "./Users_C";
import { toast } from 'react-toastify';
import Togglebtn from '../../../components/SwitchBtn/SwitchBtn';
import MultiSelect from 'react-multiselect-checkboxes';
const noData = require("../../../styles/img/exclamIcon.png");

class Khidmatguzar_C extends Component {
  state = {
   
    RedirectPath:"",
    KhidmatguzarList: [],
    ShowAdd: true,
    NoDataAvailableShow: false,
    EditItem:0,
    CameFromComponent: "Users",
    CameFromRoute: "/Tools",
    DeleteItem: 0,
    isActive : true,
    RoleList:[],
    RselectedOption:[],
    itsid:"",
    itsName:"",
    KhidmatGuzarOptions:[],
    ShowBuilding:[]
  };

  componentDidMount() {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` }
    };

    axios
      .get("/Tools/GetUserRoleList", config)
      .then(res => {
        const fetchedList = res.data.result;
        if (fetchedList.length > 0) {
          this.setState({ KhidmatguzarList: fetchedList });
        } else {
          this.setState({ NoDataAvailableShow: true });
        }
      })
      .catch(err => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/Tools/GetMasterRoleListUser", config)
      .then(res => {
        const fetchedList = res.data.result;
        if (fetchedList.length > 0) {
          this.setState({ RoleList: fetchedList });
        } 
      })
      .catch(err => {
        toast.error("Error in accessing data");
        
      });

    axios
      .get("/Tools/GetKhidmatGuzarList", config)
      .then(res => {
        const fetchedList = res.data.result;
        if (fetchedList.length > 0) {
       
        this.setState({ KhidmatGuzarOptions: fetchedList });
        }
      })
      .catch(err => {
        toast.error("Error in accessing data");
        
      });
  }

  KhidmatguzarHandler = (event) => {
      if(event.target.selectedIndex === 0) 
      {
        this.setState({ itsid:"",itsName:""});
      } 
      else{
        this.setState({ itsid:this.state.KhidmatGuzarOptions[event.target.selectedIndex - 1].itsid,
                        itsName:this.state.KhidmatGuzarOptions[event.target.selectedIndex - 1].searchKey });
        }
      };

    EditSHandler = (items) => {
        this.setState({itsid:items.itsid,itsName:items.itsName,ShowAdd:false,
                        EditItem:items.itsid,isActive:items.isActive
                      , RselectedOption:items.roleList})
    };
    

    DeleteStateSHandler = (items)=>{
        this.setState({DeleteItem:items.itsid})
    };

    DeleteSHandler = () => {
        //const items=this.state.DeleteItem;

        const config = {
            headers: { Authorization: `Bearer ${localStorage.token}` }
          };

        const Param = {
            ID: parseInt(this.state.DeleteItem),
        }; 
        axios
            .post("/Tools/CancelUserRole",Param, config)
            .then(res => {
                const fetchedList = res.data.result;
                if (fetchedList.length > 0) {
                this.setState({ KhidmatguzarList: fetchedList });
                } else {
                this.setState({ NoDataAvailableShow: true, KhidmatguzarList: fetchedList });
                }
                toast.success("Record deleted successfully")
            })
            .catch(err => {
                toast.error("Error in accessing data");
                this.setState({ loading: false });
            });
         
    };
    
    ClearSDataHandler =()=>{
        this.setState({itsid:"",itsName:"",ShowAdd:true,isActive:true,
                        RselectedOption:[]});
    };
    
    AddSHandler = (event) => {
        event.preventDefault();
        if (this.state.ShowAdd) {
            if(this.state.itsid === "" || this.state.itsName === "")
            {
                toast.error("Please Select Khidmatguzar");
            }if(this.state.RselectedOption.length === 0)
              {
                toast.error("Please Select Role");
              }
            else{
                const Param = {
                    itsid:this.state.itsid,
                    itsName:this.state.itsName,
                    roleList:this.state.RselectedOption,
                    isActive:(this.state.isActive === true ? 1:0)  
                };
                const config = {
                    headers: { Authorization: `Bearer ${localStorage.token}` }
                };
                
                axios.post( '/Tools/AddUserRole',Param,config)
                    .then( res => {
                        //const fetchedRoomList = res.data.roomList;
                        const fetchedList = res.data.result;
                        if (fetchedList.length > 0) {
                        this.setState({ KhidmatguzarList: fetchedList, NoDataAvailableShow: false });
                        } else {
                        this.setState({ NoDataAvailableShow: true });
                        }
                        toast.success("Record added successfully")
                        this.ClearSDataHandler();
                    } )
                    .catch( err => {
                        toast.error("Error while adding record")
                    } );
            
                }
        }

        //Update data of Zuwar details List
        else{  
            if(this.state.itsid === "" || this.state.itsName === "")
            {
                toast.error("Please Select Khidmatguzar");
            }
          if(this.state.RselectedOption.length === 0)
            {
              toast.error("Please Select Role");
            }
          else{
            const Param = {
                itsid:this.state.itsid,
                itsName:this.state.itsName,
                roleList:this.state.RselectedOption,
                isActive:(this.state.isActive === true ? 1:0)  
            };
            const config = {
                headers: { Authorization: `Bearer ${localStorage.token}` }
            };
            
            axios.post( '/Tools/EditUserRole',Param,config)
                .then( res => {
                    //const fetchedRoomList = res.data.roomList;
                    const fetchedList = res.data.result;
                    if (fetchedList.length > 0) {
                    this.setState({ KhidmatguzarList: fetchedList, NoDataAvailableShow: false });
                    } else {
                    this.setState({ NoDataAvailableShow: true });
                    }
                    toast.success("Record updated successfully")
                    this.ClearSDataHandler();
                } )
                .catch( err => {
                    toast.error("Error while updating record")
                } );
            }
        }
      };
    
    OnChangeHandle = () =>{
        this.setState({isActive:!this.state.isActive})
    }

    RSelect = (event) =>{
      this.setState({RselectedOption:event});
    }

  render() {
    if (this.state.RedirectPath !== "") {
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

    let NoDataAvailable = (
      <div className="media ">
        <img className="align-self-center mr-2" src={noData} alt="" />
        <div className="media-body align-self-center">
          <p className="m-0 text-uppercase">No Data Available</p>
        </div>
      </div>
    );

    let KhidmatGuzarOptions = (
        <div className="form-group col-md-3">
        <label>Name</label>
          <select
            className="form-control "
            onChange={event => this.KhidmatguzarHandler(event)}
            value = {this.state.itsName}
          >
            <option>Select Khidmatguzar</option>
            {this.state.KhidmatGuzarOptions.map(items => (
              <option value={items.searchKey}>{items.searchKey}</option>
            ))}
          </select>
        </div>
        
      );

    let ITSName = (
        <div className="form-group col-md-2">
        <label>ITS ID</label>
        <input type="text" 
            className="form-control" 
            maxLength = {100}
            placeholder="ITS ID"
            disabled
            value = {this.state.itsid} />
       
        </div>
    )
    let ActiveSwitch = (
      <div className="form-group col-md-1 ">
        <label htmlFor>Active/Inactive</label>

        <Togglebtn checked={this.state.isActive} onChange= {() => this.OnChangeHandle()}/>
      </div>
    );

    let RoleList = (
      <div className="form-group col-md-2 multiSelectWrap">
      <label>Khidmatguzar Role</label><span style={{color: "red"}}>*</span>
      <MultiSelect
        value={this.state.RselectedOption}
        onChange={event =>
          this.RSelect(event)
        }
        className ="multiListWrap"  
        options={this.state.RoleList} />
      </div>
      
    )

    let SList = (
      <Aux1>
        {this.state.KhidmatguzarList.map(items => (
          <tr>
            <td title={items.itsid}>{items.itsid}</td>
            <td title={items.itsName}>{items.itsName}</td>
            <td>{items.roleList.length > 0 ?
                items.roleList.map(items => (
                <div title = {items.label}>{items.label}</div>
                )):'-'}</td>
            <td><Togglebtn checked = {items.isActive === 1? true:false} disabled={true}/></td>
            <td>
              <button
               title="Edit"
                className="editBtn"
                onClick={() => this.EditSHandler(items)}
              />
              {this.state.ShowAdd ? (
                <button
                title="Delete"
                  style={{cursor:'pointer'}}
                  className="close"
                  data-toggle="modal"
                  data-target=".deleteDialogueK"
                  onClick={() => this.DeleteStateSHandler(items)}
                />
              ) : null}
            </td>
          </tr>
        ))}
      </Aux1>
    );

    // CheckOut buttons
    let SButtons = (
        <div className="form-group col-md-2 mt-auto ">
        <button className="btn ml-4 mr-2" onClick={(event) => this.AddSHandler(event)}>{this.state.ShowAdd?"Add":"Update"}</button>
        {!this.state.ShowAdd?<button className="btn btn-bordered" onClick={this.ClearSDataHandler}>Clear</button>:null}
      </div>
    );

    let DialogBOX = (
        <div className="modal fade deleteDialogueK" tabIndex={-1} role="dialog" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content">
            <div className="modal-header">
            <h5 className="modal-title">Confirmation</h5>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
            </button>
            </div>
            <div className="modal-body text-center">
            <p className="m-0">Are you sure you want to delete this record ?</p>
            </div>
            <div className="modal-footer justify-content-center">
            <button type="button" className="btn btn-secondary" data-dismiss="modal" onClick={()=>this.DeleteSHandler()} >Yes</button>
            <button type="button" className="btn btn-primary" data-dismiss="modal">Cancel</button>
            </div>
        </div>
        </div>
    </div>
    )

    return (
      <Aux1>
        <Users_C
          classType={this.props.classType}
          KhidmatGuzarOptions={KhidmatGuzarOptions}
          ITSName={ITSName}
          NoDataAvailable={
            this.state.NoDataAvailableShow === true ? NoDataAvailable : ""
          }
          SList = {SList}
          DialogBOX = {DialogBOX}
          ActiveSwitch = {ActiveSwitch}
          SButtons = {SButtons}
          RoleList = {RoleList}
          
        />
      </Aux1>
    );
  }
}
export default withErrorHandler(Khidmatguzar_C, axios);
