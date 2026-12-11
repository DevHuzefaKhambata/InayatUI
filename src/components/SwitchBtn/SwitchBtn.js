import React, { Component } from 'react';
import Switch from "react-switch";
import './SwitchBtn.css';
//import { Route, Switch } from 'react-router-dom';

class SwitchBtn extends Component {
    constructor() {
        super();
        this.state = { checked: false };
        this.handleChange = this.handleChange.bind(this);
    }

    handleChange(checked) {
        this.setState({ checked });
    }
    render() {
        return (
            <div className="switchButton">
                <Switch
                    checked={this.props.checked}
                    onChange={this.props.onChange}
                    disabled = {this.props.disabled}
                    width={70}
                    offColor="#ff8282"
                    uncheckedIcon={
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "100%",
                                fontSize: 14,
                                color: "#483704",
                                paddingRight: 2
                            }}
                        >
                            No
                        </div>
                    }
                    checkedIcon={
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "100%",
                                fontSize: 14,
                                color: "#fff",
                                paddingRight: 2
                            }}
                        >
                            Yes
            </div>
                    }
                    className="react-switch"
                />
            </div>
        );
    }
}


export default SwitchBtn;