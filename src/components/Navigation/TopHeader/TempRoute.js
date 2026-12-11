import React, { Component } from 'react';
import { Redirect } from 'react-router-dom';

class topheader extends Component {

  render() {
  return (
    <Redirect
    to={{
      pathname: '/Reports',
      state: this.props.location.state
    }}
  />
    
    );
  }
}
export default topheader;
