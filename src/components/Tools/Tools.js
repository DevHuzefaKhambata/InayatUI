import React, {Component } from 'react';
import './Tools.css';
import Users from '../../components/Tools/Users/Users';

class Tools extends Component {
  state = {
    currectComponent:"Users"
    };

    UsersHandler = () => {
      this.setState({currectComponent:"Users"});
    };
    // AccountHandler = () => {
    //   this.setState({currectComponent:"Account"});
    // };
    // RoomCategoryHandler = () => {
    //   this.setState({currectComponent:"RoomCategory"});
    // }; 
    // RoomGridHandler = () => {
    //   this.setState({currectComponent:"RoomGrid"});
    // };
    // NiyazTimeHandler = () => {
    //   this.setState({currectComponent:"NiyazTime"});
    // };  
    // RoomListHandler = () => {
    //   this.setState({currectComponent:"RoomList"});
    // };    

  render() {
    if(this.props.location.state !== undefined && this.props.location.state !== null)
    {
      if( this.props.location.state.Tab !=="" && this.props.location.state.Tab !== this.state.currectComponent)
      {
      switch(this.props.location.state.Tab) {
 
        case 'Users':
          this.setState({currectComponent:"Users"});
          this.props.history.replace("/Tools",null)
          break;
        
        // case 'Account':
        //   // this.setState({diplayComponent:<AddBooking classType="tab-pane fade show active" propsData={this.props.location.state}/>,currectComponent:"PartialCheckOut"});
        //   this.setState({currectComponent:"Account"});
        //   this.props.history.replace("/Tools",null)
        //   break;
   
        // case 'RoomCategory':
        //   this.setState({currectComponent:"RoomCategory"});
        //   this.props.history.replace("/Tools",null)
        //   break;

        // case 'RoomGrid':
        //   this.setState({currectComponent:"RoomGrid"});
        //   this.props.history.replace("/Tools",null)
        //   break; 

        //   case 'NiyazTime':
        //     this.setState({currectComponent:"NiyazTime"});
        //     this.props.history.replace("/Tools",null)
        //     break;
        // case 'RoomList':
        //   this.setState({currectComponent:"RoomList"});
        //   this.props.history.replace("/Tools",null)
        //   break;    
   
        
        default:
          this.setState({currectComponent:"Users"});
          
        }
      }
    }

    return (
      <section className="middleContainer">
        <div className="toolsPageContainer">
          <div className="container-fluid h-100">
            {/* <div className="row h-100"> */}
              {/* <div className="col-12"> */}

                <div className="row align-items-center">
                  <ul className="nav nav-tabs flex-md-wrap col-12 col-md-8" role="tablist">
                    <li className="nav-item">
                      {/* <a className="nav-link active" data-toggle="tab" href="#usersTools" role="tab" aria-selected="true">Users</a> */}
                      <a className={this.state.currectComponent==="Users"?"nav-link active":"nav-link"} data-toggle="tab" href="#usersTools" role="tab" aria-selected="true" onClick={this.UsersHandler}>Users</a>
                    </li>
                    {/* <li className="nav-item ">
                      <a className={this.state.currectComponent=="Account"?"nav-link active":"nav-link"} data-toggle="tab" href="#accountTools" role="tab" aria-selected="true" onClick={this.AccountHandler}>Account</a>
                    </li>
                    <li className="nav-item ">
                      <a className={this.state.currectComponent=="RoomCategory"?"nav-link active":"nav-link"} data-toggle="tab" href="#roomCategoryTools" role="tab" aria-selected="true" onClick={this.RoomCategoryHandler}>Buillding / Room Type</a>
                    </li>
                    <li className="nav-item ">
                      <a className={this.state.currectComponent=="NiyazTime"?"nav-link active":"nav-link"} data-toggle="tab" href="#niyazTime" role="tab" aria-selected="true" onClick={this.NiyazTimeHandler}>Niyaz Timing</a>
                    </li>
                    <li className="nav-item ">
                      <a className={this.state.currectComponent=="RoomGrid"?"nav-link active":"nav-link"} data-toggle="tab" href="#roomGridTools" role="tab" aria-selected="true" onClick={this.RoomGridHandler}>Room Grid</a>
                    </li> */}
                    
                  </ul>
                </div>
                <div className="tab-content ">
                    {this.state.currectComponent==="Users"?<Users classType="tab-pane fade show active" propsData={this.props.location.state}/>:null}
                    {/* {this.state.currectComponent=="Account"?<Account classType="tab-pane fade show active"/>:null}
                    {this.state.currectComponent=="RoomCategory"?<RoomCategory classType="tab-pane fade show active"/>:null}
                    {this.state.currectComponent=="NiyazTime"?<NiyazTime classType="tab-pane fade show active"/>:null}
                    {this.state.currectComponent=="RoomGrid"?<RoomGrid classType="tab-pane fade show active"/>:null}
                     */}
                </div>
              {/* </div> */}
            {/* </div> */}
          </div>
        </div>

      </section>

    );
  }
}

export default Tools;