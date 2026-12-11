import React, { Component } from 'react';
import { Redirect } from 'react-router-dom';
import withErrorHandler from '../../../hoc/withErrorHandler/withErrorHandler';
import axios from '../../../axios-api';
import Users from '../../../components/Tools/Users/Users'
import Input from '../../../components/UI/Input/Input';
import { updateObject,checkValidity } from "../../../shared/utility";
import Aux1 from '../../../hoc/Aux1/Aux1';
import { toast } from 'react-toastify';
import Togglebtn from '../../../components/SwitchBtn/SwitchBtn';
import MultiSelect from 'react-multiselect-checkboxes';
const noData = require("../../../styles/img/exclamIcon.png");

class Users_C extends Component {
  state = {
    AddDetailsForm: {
      name: {
        elementType: "input",
        elementConfig: {
          type: "text",
          maxlength: "100"
          //placeholder: "Street"
        },
        value: "",
        validation: {
          required: true
        },
        validationMessage: "",
        valid: false,
        touched: false,
        divClassType: "form-group col-md-2",
        labelClassType: "",
        labelName: "Name",
        inputClassType: "form-control"
      },
      loginName: {
        elementType: "input",
        elementConfig: {
          type: "text",
          maxlength: "100"
          //placeholder: "Street"
        },
        value: "",
        validation: {
          required: true
        },
        validationMessage: "",
        valid: false,
        touched: false,
        divClassType: "form-group col-md-2",
        labelClassType: "",
        labelName: "Login Name",
        inputClassType: "form-control"
      },
      password: {
        elementType: "input",
        elementConfig: {
          type: "text",
          maxlength: "100"
          //placeholder: "Street"
        },
        value: "",
        validation: {
          required: true
        },
        validationMessage: "",
        valid: false,
        touched: false,
        divClassType: "form-group col-md-1",
        labelClassType: "",
        labelName: "Password",
        inputClassType: "form-control"
      },
    //   assignedRole: {
    //     elementType: 'select',
    //     elementConfig: {
    //         options: [
    //             {value: 'Housekeeping', displayValue: 'Housekeeping'},
    //             {value: 'Laundry', displayValue: 'Laundry'}
    //         ]
    //     },
    //     value: "Housekeeping",
    //     validation: {
    //       required: true
    //     },
    //     validationMessage: "",
    //     valid: false,
    //     touched: false,
    //     divClassType: "form-group col-md-2",
    //     labelClassType: "",
    //     labelName: "Role",
    //     inputClassType: "form-control"
    // }
    },
   
    RedirectPath:"",
    StaffList: [],
    ShowAdd: true,
    NoDataAvailableShow: false,
    EditItem:0,
    CameFromComponent: "Users",
    CameFromRoute: "/Tools",
    DeleteItem: 0,
    isActive : true,
    RoleList:[],
    BuildingList:[],
    RselectedOption:[],
    BselectedOption:[],
    ShowBuilding:[],
  };

  componentDidMount() {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` }
    };

    axios
      .get("/Tools/GetStaffList", config)
      .then(res => {
        const fetchedList = res.data.result;
        if (fetchedList.length > 0) {
          this.setState({ StaffList: fetchedList });
        } else {
          this.setState({ NoDataAvailableShow: true });
        }
      })
      .catch(err => {
        toast.error("Error in accessing data");
        this.setState({ loading: false });
      });

    axios
      .get("/Tools/GetMasterRoleListStaff", config)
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
      .get("/Tools/GetBuildingListForStaff", config)
      .then(res => {
        const fetchedList = res.data.result;
        if (fetchedList.length > 0) {
          this.setState({ BuildingList: fetchedList });
        }
      })
      .catch(err => {
        toast.error("Error in accessing data");
        
      });
  }

    inputChangedHandler = (event, inputIdentifier) => {
        const updatedFormElement = updateObject(
        this.state.AddDetailsForm[inputIdentifier],
        {
            value: event.target.value
        }
        );
        const updatedDetailsForm = updateObject(this.state.AddDetailsForm, {
        [inputIdentifier]: updatedFormElement
        });

        this.setState({ AddDetailsForm: updatedDetailsForm });
    };

    EditSHandler = (items) => {
        const Tempformdata={};
        //const index = this.state.StaffList.findIndex(x => x.staffID ==items.staffID);
        for (let item in this.state.AddDetailsForm) {
            const updatedFormElement = updateObject(
                this.state.AddDetailsForm[item],
                {
                    value: items[item],
                    valid: true,
                    touched: true
                }
            );
            Tempformdata[item]=updatedFormElement;
              }
            let temprlist=items.roleList;
            // for (let key in temprlist) {
            //   temprlist[key].value = String(temprlist[key].value);
            //    }
            
            let tempblist=items.buildingList
            // for (let key in tempblist) {
            //   tempblist[key].value = String(tempblist[key].value)
            //   }

            let RIndex = items.roleList.findIndex(x => x.value === 5)
            if(RIndex !== -1)
            (
              this.setState({ShowBuilding:true})
            )
            else(
              this.setState({ShowBuilding:false})
            )
        this.setState({AddDetailsForm:Tempformdata,ShowAdd:false,EditItem:items.staffID,isActive:items.isActive
                      , RselectedOption:temprlist, BselectedOption:tempblist})
    };
    

    DeleteStateSHandler = (items)=>{
        this.setState({DeleteItem:items.staffID})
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
            .post("/Tools/CancelStaff",Param, config)
            .then(res => {
                const fetchedList = res.data.result;
                if (fetchedList.length > 0) {
                this.setState({ StaffList: fetchedList });
                } else {
                this.setState({ NoDataAvailableShow: true, StaffList: fetchedList });
                }
                toast.success("Record deleted successfully")
            })
            .catch(err => {
                toast.error("Error in accessing data");
                this.setState({ loading: false });
            });
         
    };
    
    ClearSDataHandler =()=>{
        let Clearformdata={};
        for (let item in this.state.AddDetailsForm) {
            const updatedFormElement = updateObject(
                this.state.AddDetailsForm[item],
                {
                    value: "",
                    valid: false,
                    touched: false
                }
            );
            Clearformdata[item]=updatedFormElement;
        }
        this.setState({AddDetailsForm:Clearformdata,ShowAdd:true,isActive:true,
                        RselectedOption:[],BselectedOption:[],ShowBuilding:false});
    };
    
    AddSHandler = (event) => {
        event.preventDefault();
        const TempErrorList = [];
            for (let inputIdentifier in this.state.AddDetailsForm) {
                const ValidationMessage = checkValidity(
                                this.state.AddDetailsForm[inputIdentifier].value,
                                this.state.AddDetailsForm[inputIdentifier].validation,
                                this.state.AddDetailsForm[inputIdentifier].labelName
                            )[1]
                if(ValidationMessage !=="")
                {
                    TempErrorList.push(ValidationMessage)
                }
            }
        if (this.state.ShowAdd) {
            if(TempErrorList.length > 0)
            {
                for (let item in TempErrorList)
                {
                    toast.error(TempErrorList[item]);
                }
            }if(this.state.RselectedOption.length === 0)
              {
                toast.error("Please Select Role");
              }
            else if (this.state.ShowBuilding === true && this.state.BselectedOption.length === 0)
              {
                toast.error("Please Select Building");
              }
            else{
                const Param = {
                    name:this.state.AddDetailsForm["name"].value,
                    loginName:this.state.AddDetailsForm["loginName"].value,
                    password:this.state.AddDetailsForm["password"].value,
                    roleList:this.state.RselectedOption,
                    buildingList:this.state.BselectedOption,
                    isActive:(this.state.isActive === true ? 1:0)  
                };
                const config = {
                    headers: { Authorization: `Bearer ${localStorage.token}` }
                };
                
                axios.post( '/Tools/AddStaff',Param,config)
                    .then( res => {
                        //const fetchedRoomList = res.data.roomList;
                        const fetchedList = res.data.result;
                        if(fetchedList.length === undefined && fetchedList === 2)
                        {
                          toast.error("Login Name already used");
                        }
                        else if (fetchedList.length > 0) {
                        this.setState({ StaffList: fetchedList, NoDataAvailableShow: false });
                        toast.success("Record added successfully")
                        this.ClearSDataHandler();
                        } else {
                        this.setState({ NoDataAvailableShow: true });
                        }
                        
                    } )
                    .catch( err => {
                        toast.error("Error while adding record")
                    } );
            
                }
        }

        //Update data of Zuwar details List
        else{  
            if(TempErrorList.length > 0)
            {
                for (let item in TempErrorList)
                {
                    toast.error(TempErrorList[item]);
                }
            }
          if(this.state.RselectedOption.length === 0)
            {
              toast.error("Please Select Role");
            }
          else if (this.state.ShowBuilding === true && this.state.BselectedOption.length === 0)
            {
              toast.error("Please Select Building");
            }
          else{
            const Param = {
                staffID:this.state.EditItem,
                name:this.state.AddDetailsForm["name"].value,
                loginName:this.state.AddDetailsForm["loginName"].value,
                password:this.state.AddDetailsForm["password"].value,
                roleList:this.state.RselectedOption,
                buildingList:this.state.BselectedOption,
                isActive:(this.state.isActive === true ? 1:0) 
            };
            const config = {
                headers: { Authorization: `Bearer ${localStorage.token}` }
            };
            
            axios.post( '/Tools/EditStaff',Param,config)
                .then( res => {
                    //const fetchedRoomList = res.data.roomList;
                    const fetchedList = res.data.result;
                    if (fetchedList.length > 0) {
                    this.setState({ StaffList: fetchedList, NoDataAvailableShow: false });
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

      const Index = event.findIndex(x => x.label ==="KIOSK");
      const RoleListIndex = this.state.RoleList.findIndex(x => x.label ==="KIOSK");
      // if(Index == 0 && event.length > 1)
      // {
      //   event.splice(0,1)
      //   this.setState({RselectedOption:event});
      // }
      // else 
    if(Index !== -1)
    {
      if(Index === 0 && event.length > 1)
      {
        event.splice(0,1)
        let RIndex2 = event.findIndex(x => x.value ===5)
        if(RIndex2 !== -1)
        {
          this.setState({ShowBuilding:true})
        }
        else {
          this.setState({ShowBuilding:false,BselectedOption:[]})
        }
          
        this.setState({RselectedOption:event});
        }
        else{
        this.setState({RselectedOption:[this.state.RoleList[RoleListIndex]],ShowBuilding:false,BselectedOption:[]});
        }
    }
    if (Index === -1)
    {
      let RIndex = event.findIndex(x => x.value ===5)
      if(RIndex !== -1)
      {
        this.setState({ShowBuilding:true})
      }
      else {
        this.setState({ShowBuilding:false,BselectedOption:[]})
      }
         
      this.setState({RselectedOption:event});
    }
    }

    BSelect = (event) =>{
      this.setState({BselectedOption:event});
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
    ///for BD dynamic inputs
    const formElementsArray = [];
    for (let key in this.state.AddDetailsForm) {
      formElementsArray.push({
        id: key,
        config: this.state.AddDetailsForm[key]
      });
    }
    let Sform = [];
    for (let key in formElementsArray) {
      const formElement = (
        <div className={formElementsArray[key].config.divClassType}>
          <label>{formElementsArray[key].config.labelName}</label>
          <Input
            key={formElementsArray[key].config.id}
            classType={formElementsArray[key].config.inputClassType}
            elementType={formElementsArray[key].config.elementType}
            elementConfig={formElementsArray[key].config.elementConfig}
            value={formElementsArray[key].config.value}
            title={formElementsArray[key].config.value}
            invalid={!formElementsArray[key].config.valid}
            shouldValidate={formElementsArray[key].config.validation}
            touched={formElementsArray[key].config.touched}
            changed={event =>
              this.inputChangedHandler(event, formElementsArray[key].id)
            }
          />
        </div>
      );
      Sform.push(formElement);
    }

    let ActiveSwitch = (
      <div className="form-group col-md-1 ">
        <label htmlFor>Active/Inactive</label>

        <Togglebtn checked={this.state.isActive} onChange= {() => this.OnChangeHandle()}/>
      </div>
    );

    let RoleList = (
      <div className="form-group col-md-2 multiSelectWrap">
      <label>Role</label><span style={{color: "red"}}>*</span>
      <MultiSelect
        value={this.state.RselectedOption}
        onChange={event =>
          this.RSelect(event)
        }
        className ="multiListWrap"  
        options={this.state.RoleList} />
      </div>
      
    )

    let BuildingList = (
      <div className="form-group col-md-2 multiSelectWrap">
      <label>Building</label><span style={{color: "red"}}>*</span>
      <MultiSelect
        value={this.state.BselectedOption}
        onChange={event =>
          this.BSelect(event)
        }
        className ="multiListWrap"  
        options={this.state.BuildingList} />
      </div>
      
    )

    let SList = (
      <Aux1>
        {this.state.StaffList.map(items => (
          <tr>
            <td title={items.name}>{items.name}</td>
            <td title={items.loginName}>{items.loginName}</td>
            <td title={items.password}>{items.password}</td>
            <td>{items.roleList.length > 0 ?
                items.roleList.map(items => (
                <div title = {items.label}>{items.label}</div>
                )):'-'}</td>
            <td>{items.buildingList.length > 0 ?
                items.buildingList.map(items => (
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
                  data-target=".deleteDialogue"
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
        <div className="modal fade deleteDialogue" tabIndex={-1} role="dialog" aria-hidden="true">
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
        <Users
          classType={this.props.classType}
          Sform = {Sform}
          NoDataAvailable={
            this.state.NoDataAvailableShow === true ? NoDataAvailable : ""
          }
          SList = {SList}
          DialogBOX = {DialogBOX}
          ShowAdd = {this.state.ShowAdd}
          ActiveSwitch = {ActiveSwitch}
          SButtons = {SButtons}
          RoleList = {RoleList}
          BuildingList = { this.state.ShowBuilding === true? BuildingList:null}

          KhidmatGuzarOptions = {this.props.KhidmatGuzarOptions}
          ITSName = {this.props.ITSName}
          BNoDataAvailable={this.props.NoDataAvailable}
          BList = {this.props.SList}
          BDialogBOX = {this.props.DialogBOX}
          BActiveSwitch = {this.props.ActiveSwitch}
          BButtons = {this.props.SButtons}
          BRoleList = {this.props.RoleList}
        />
      </Aux1>
    );
  }
}
export default withErrorHandler(Users_C, axios);
