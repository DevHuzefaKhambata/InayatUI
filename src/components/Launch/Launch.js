import React, { Component } from 'react';
import { Redirect } from 'react-router-dom';
import "./Launch.css";

// import { GlobalHotKeys,configure } from "react-hotkeys";
// const keyMap = {
//     c : "c"
//   };

//const logoIcon = require('../../styles/img/logo-2.png');

class Launch extends Component {
    state={
        templink : ""
    }
    componentDidMount() {
        localStorage.removeItem('templink');
    }
    // ClickHandler=()=>{
    //     this.setState({RedirectPath:""});
    // }
    render() {
  return (
    <div style={{ color: "white", padding: "40px", fontSize: "30px" }}>
      Launch Component Working
    </div>
  );
}
}

export default Launch;