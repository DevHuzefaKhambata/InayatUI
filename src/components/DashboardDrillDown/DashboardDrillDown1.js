import React, { Component } from "react";
import { Route, Redirect } from 'react-router-dom';
import CustomScroll from "react-custom-scroll";
import DatePicker from "react-datepicker";
import MultiSelect from 'react-multiselect-checkboxes';
import axios from '../../axios-api';
import { toast } from 'react-toastify';
import { Bar, ResponsiveBar } from "@nivo/bar";
import { Line, ResponsiveLine } from '@nivo/line';
import './DashboardDrillDown.css';
const noData = require("../../styles/img/exclamIcon.png");

class DashboardMgr extends Component {
    state = {
        RedirectPath: "",
        Tab: "",
        CameFromComponent: "MgrDashboard",
        visitorlist: [],
        roomlist: [],
        thallist: [],
        accountlist: [],
        klist: [],
        rolelist: [],
        accountid: "",
        ATotal: 0,
        KTotal: 0,
        VTotal: 0,
        RTotal: 0,
        TTotal: 0,
        accountdropdownlist: [],
        startdate: new Date(),
        enddate: new Date(),
        defaultstartdate: new Date(),
        defaultenddate: new Date(),
        GraphType: "W",
        mcount: 0,
        fcount: 0,
        ccount: 0,
        datafetchtime: ''
    }
    colors = { 'One Time Niyaz': '#ffb925', 'Child': '#f47560', 'Female': '#2bd1b8', 'Male': '#1f77b4' }
    getColor = bar => this.colors[bar.id]
    colors2 = { 'Dinner': '#f47560', 'Lunch': '#2bd1b8', 'Breakfast': '#1f77b4' }
    getColor2 = bar => this.colors2[bar.id]

    componentDidMount() {

        const config = {
            headers: { Authorization: `Bearer ${localStorage.token}` }
        };

        const Param = {
            StartDate: new Date().toISOString(),
            EndDate: new Date().toISOString(),
            SearchKey: "W",
        };

        axios.post('/MgrDashboard/GetMgrDashboardData', Param, config)
            .then(res => {
                const dlist = res.data.result;
                if (dlist) {
                    let vdata = []
                    let rdata = []
                    let tdata = []
                    let adata = []

                    let vtotal = 0
                    let rtotal = 0
                    let ttotal = 0
                    for (let i in dlist.visitorlist) {
                        vdata.push({
                            "week": dlist.visitorlist[i].wday,
                            "Male": dlist.visitorlist[i].c1,
                            "Female": dlist.visitorlist[i].c2,
                            "Child": dlist.visitorlist[i].c3,
                            "One Time Niyaz": dlist.visitorlist[i].otn,
                            "Total": dlist.visitorlist[i].total
                        })
                        vtotal = vtotal + dlist.visitorlist[i].total
                    }

                    for (let i in dlist.roomlist) {
                        rdata.push({
                            "x": dlist.roomlist[i].wday,
                            "y": dlist.roomlist[i].c1
                        })
                        rtotal = rtotal + dlist.roomlist[i].c1
                    }

                    for (let i in dlist.thallist) {
                        tdata.push({
                            "week": dlist.thallist[i].wday,
                            "Breakfast": dlist.thallist[i].c1,
                            "Lunch": dlist.thallist[i].c2,
                            "Dinner": dlist.thallist[i].c3,
                            "Total": dlist.thallist[i].total
                        })
                        ttotal = ttotal + dlist.thallist[i].total
                    }
                    var total = 0
                    for (let i in dlist.accountlist) {
                        adata.push({
                            "week": dlist.accountlist[i].wday,
                            "Total": dlist.accountlist[i].c1
                        })
                        total = total + dlist.accountlist[i].c1;
                    }

                    var KTotal = 0
                    for (let i in dlist.kamountlist) {

                        KTotal = KTotal + dlist.kamountlist[i].total;
                    }

                    this.setState({
                        visitorlist: vdata, roomlist: rdata, thallist: tdata, accountlist: adata
                        , klist: dlist.kamountlist, ATotal: total, KTotal: KTotal, VTotal: vtotal, RTotal: rtotal, TTotal: ttotal,
                        mcount: dlist.mcount, fcount: dlist.fcount, ccount: dlist.ccount, datafetchtime: dlist.datafetchtime
                    });
                }

            })
            .catch(err => {
                toast.error("Error in accessing data")

            });

        axios.get('/MgrDashboard/GetMgrDashboardKList', config)
            .then(res => {
                const fetchedList = res.data.result;
                if (fetchedList.length > 0) {
                    this.setState({ rolelist: fetchedList });
                }
            })
            .catch(err => {
                toast.error("Error in accessing data")
                //this.setState({loading: false});
            });

        axios.get('/MgrDashboard/GetAccountListForMgrDashboard', config)
            .then(res => {
                const fetchedList = res.data.result;
                if (fetchedList.length > 0) {
                    this.setState({ accountdropdownlist: fetchedList });
                }
            })
            .catch(err => {
                toast.error("Error in accessing data")
                //this.setState({loading: false});
            });

    }

    AccountSelectChange = (event) => {
        var a = 0
        if (event.target.selectedIndex != 0) {
            a = this.state.accountdropdownlist[event.target.selectedIndex - 1].itsid
        }
        this.setState({ accountid: a })
        const config = {
            headers: { Authorization: `Bearer ${localStorage.token}` }
        };

        const Param = {
            StartDate: this.state.startdate.toISOString(),
            EndDate: this.state.enddate.toISOString(),
            SearchKey: this.state.GraphType,
            ID: a
        };

        axios.post('/MgrDashboard/GetMgrDashboardAccountWiseData', Param, config)
            .then(res => {
                const dlist = res.data.result;
                if (dlist) {
                    let adata = []

                    var total = 0
                    for (let i in dlist.accountlist) {
                        adata.push({
                            "week": dlist.accountlist[i].wday,
                            "Total": dlist.accountlist[i].c1
                        })
                        total = total + dlist.accountlist[i].c1;
                    }

                    var KTotal = 0
                    for (let i in dlist.kamountlist) {

                        KTotal = KTotal + dlist.kamountlist[i].total;
                    }

                    this.setState({
                        accountlist: adata
                        , klist: dlist.kamountlist, ATotal: total, KTotal: KTotal
                    });
                }

            })
            .catch(err => {
                toast.error("Error in accessing data")

            });
    }

    EditHandler = () => {
        //event.preventDefault();
        this.setState({ RedirectPath: "/Tools" });
    }

    TabHandler = (GraphType) => {
        this.setState({ GraphType: GraphType, startdate: this.state.defaultstartdate, enddate: this.state.defaultenddate })
        this.GetDashboardData(this.state.defaultstartdate, this.state.defaultenddate, GraphType)
    }

    setStartDate = (date) => {
        if (date == null) {
            this.setState({ startdate: date })
            toast.error("Please select start date")
        }
        else {
            this.setState({ startdate: date, enddate: date })
            this.GetDashboardData(date, date, this.state.GraphType)
        }
    }

    setEndDate = (date) => {
        if (date == null) {
            this.setState({ enddate: date })
            toast.error("Please select end date")
        }
        else {
            this.setState({ enddate: date })
            if (date < this.state.startdate) {
                toast.error("End date should be greater than or equal to start date")
            }
            else {
                this.GetDashboardData(this.state.startdate, date, this.state.GraphType)
            }
        }
    }

    GetDashboardData = (Startdate, EndDate, GraphType) => {
        const config = {
            headers: { Authorization: `Bearer ${localStorage.token}` }
        };

        const Param = {
            StartDate: Startdate.toISOString(),
            EndDate: EndDate.toISOString(),
            SearchKey: GraphType,
        };

        axios.post(GraphType == "W" ? '/MgrDashboard/GetMgrDashboardData' : '/MgrDashboard/GetMgrDashboardDataR', Param, config)
            .then(res => {
                const dlist = res.data.result;
                if (dlist) {
                    let vdata = []
                    let rdata = []
                    let tdata = []
                    let adata = []

                    let vtotal = 0
                    let rtotal = 0
                    let ttotal = 0
                    for (let i in dlist.visitorlist) {
                        vdata.push({
                            "week": dlist.visitorlist[i].wday,
                            "Male": dlist.visitorlist[i].c1,
                            "Female": dlist.visitorlist[i].c2,
                            "Child": dlist.visitorlist[i].c3,
                            "One Time Niyaz": dlist.visitorlist[i].otn,
                            "Total": dlist.visitorlist[i].total
                        })
                        vtotal = vtotal + dlist.visitorlist[i].total
                    }

                    for (let i in dlist.roomlist) {
                        rdata.push({
                            "x": dlist.roomlist[i].wday,
                            "y": dlist.roomlist[i].c1
                        })
                        rtotal = rtotal + dlist.roomlist[i].c1
                    }

                    for (let i in dlist.thallist) {
                        tdata.push({
                            "week": dlist.thallist[i].wday,
                            "Breakfast": dlist.thallist[i].c1,
                            "Lunch": dlist.thallist[i].c2,
                            "Dinner": dlist.thallist[i].c3,
                            "Total": dlist.thallist[i].total
                        })
                        ttotal = ttotal + dlist.thallist[i].total
                    }
                    var total = 0
                    for (let i in dlist.accountlist) {
                        adata.push({
                            "week": dlist.accountlist[i].wday,
                            "Total": dlist.accountlist[i].c1
                        })
                        total = total + dlist.accountlist[i].c1;
                    }

                    var KTotal = 0
                    for (let i in dlist.kamountlist) {

                        KTotal = KTotal + dlist.kamountlist[i].total;
                    }

                    this.setState({
                        visitorlist: vdata, roomlist: rdata, thallist: tdata, accountlist: adata
                        , klist: dlist.kamountlist, ATotal: total, KTotal: KTotal, VTotal: vtotal, RTotal: rtotal, TTotal: ttotal,
                        mcount: dlist.mcount, fcount: dlist.fcount, ccount: dlist.ccount, datafetchtime: dlist.datafetchtime
                    });
                }

            })
            .catch(err => {
                toast.error("Error in accessing data")

            });

    }

    render() {
        if (this.state.RedirectPath != "") {
            return <Redirect to={this.state.RedirectPath} />
        }
        const styles = {
            fontFamily: "sans-serif",
            textAlign: "center"
        };
        return (

            <section className="middleContainer">
                <div className="dashboardMgrpage">
                    <div className="container-fluid h-100 h-auto-mob">
                        <div className="row align-items-center mb-2">
                            <div className="col-12 col-md-1"><h2 className="m-0">Dashboard ({this.state.GraphType == "W" ? "By Week" : "By Range"})</h2></div>
                            <div className="col-12 col-md-2">
                                <div className="form-group multiSelectWrap m-0">
                                   
                                    <MultiSelect
                                        // value={this.state.SAccountList}
                                        // onChange={event =>
                                        //     this.ASelect(event)
                                        // }
                                        isClearable={true}
                                        className="multiListWrap"
                                        // options={this.state.AccountList} 
                                        />
                                </div></div>
                            {this.state.GraphType == "R" ? <>
                                <label><b>Start Date</b></label>
                                <div className="col-12 col-md-2 mr-md-auto">
                                    <DatePicker selected={this.state.startdate}
                                        //showTimeSelect
                                        timeIntervals={30}
                                        timeCaption="Time"
                                        dateFormat="d MMM, yyyy"
                                        todayButton="Today"
                                        isClearable
                                        showPopperArrow={false}
                                        className="calendarIcon form-control"
                                        onChange={date => this.setStartDate(date)} />
                                </div>
                                <label><b>End Date</b></label>
                                <div className="col-12 col-md-2 mr-md-auto">
                                    <DatePicker selected={this.state.enddate}
                                        //showTimeSelect
                                        timeIntervals={30}
                                        timeCaption="Time"
                                        dateFormat="d MMM, yyyy"
                                        todayButton="Today"
                                        isClearable
                                        showPopperArrow={false}
                                        className="calendarIcon form-control"
                                        onChange={date => this.setEndDate(date)} />
                                </div></> : <>
                                    <label style={{ color: "transparent", display: "none" }}><b>end tes</b></label>

                                    <label><b>Date</b></label>
                                    <div className="col-12 col-md-2 mr-md-auto">
                                        <DatePicker selected={this.state.startdate}
                                            //showTimeSelect
                                            timeIntervals={30}
                                            timeCaption="Time"
                                            dateFormat="d MMM, yyyy"
                                            todayButton="Today"
                                            isClearable
                                            showPopperArrow={false}
                                            className="calendarIcon form-control"
                                            onChange={date => this.setStartDate(date)} />
                                    </div></>}
                            <div className="col-12 col-md-4">
                                <ul className="nav nav-pills justify-content-center justify-content-md-end mt-2 mb-2 mt-md-0 mb-md-0">
                                    <li className="nav-item">
                                        <button className={this.state.GraphType == "W" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("W")}>Week</button>
                                    </li>
                                    <li className="nav-item">
                                        <button className={this.state.GraphType == "R" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("R")}>Range</button>
                                    </li>
                                    <li className="nav-item">
                                        <button className={this.state.GraphType == "M" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("M")}>Month</button>
                                    </li>
                                    <li className="nav-item">
                                        <button className={this.state.GraphType == "Y" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("Y")}>Year</button>
                                    </li>
                                    {/* <li className="nav-item">
          <button className="nav-link" style={{cursor:'pointer'}}>Year</button>
        </li> */}

                                </ul>
                            </div>
                        </div>
                        <div className="allChartWrapper">
                            <div className="row h-100">
                                <div className="col-12">
                                    <div className="wrapper h-100 h-auto-mob">
                                        <div className="row h-100">
                                            <div className="col-md-12 col-12 h-50">
                                                <div className="wrapper2 h-100">
                                                    <div className="row">
                                                        <div className="col-8"><h2>Zuwar Count 1</h2></div>
                                                        <div className="col text-right">icon</div>
                                                        {this.state.GraphType != 'W' ? <div className="col-4 text-right">
                                                            <p className="m-0 totalNumber">Total: {this.state.VTotal}</p>
                                                        </div> : null}
                                                    </div>

                                                    <div className="chartWrap scrolled">

                                                        <div className="chartContainer">
                                                            <ResponsiveBar


                                                                //margin={{ top: 60, right: 80, bottom: 60, left: 80 }}
                                                                data={[
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 305,
                                                                        "Male": 283,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 588,
                                                                        "week": "Mon25"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Tue26"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Wed27"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Thu28"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Fri29"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Tue1"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Wed2"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Thu3"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Fri4"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Tue5"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Wed6"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Thu7"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Fri8"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Tue9"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Wed10"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Thu11"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Fri12"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Tue13"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Wed14"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Thu15"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Fri16"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Tue17"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Wed18"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Thu19"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Fri20"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Tue21"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Wed22"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Thu23"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Fri24"
                                                                    }
                                                                ]}


                                                                keys={['One Time Niyaz', 'Child', 'Female', 'Male']}
                                                                indexBy="week"
                                                                margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                                innerPadding={1}
                                                                padding={0.25}
                                                                // colors={{ scheme: 'category10' }}
                                                                // 2bd1b8
                                                                // ffb925
                                                                // 5872fd
                                                                // fe8296
                                                                // 3da4f1
                                                                //colors={['#ffb925', '#2bd1b8', '#f47560', '#1f77b4']}
                                                                colors={this.getColor}
                                                                borderRadius={2}
                                                                borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}

                                                                axisBottom={{
                                                                    tickSize: 5,
                                                                    tickPadding: 5,
                                                                    tickRotation: 0,
                                                                    legend: '',
                                                                    legendPosition: 'middle',
                                                                    legendOffset: 32
                                                                }}

                                                                onMouseEnter={(_data, event) => {
                                                                    event.target.style.cursor = 'pointer';
                                                                }}
                                                                //axisLeft={null}
                                                                labelSkipWidth={5}
                                                                labelSkipHeight={10}
                                                                tooltip={({ id, value, color, data, index }) => (
                                                                    <>
                                                                        <strong style={{ color: '#1f77b4' }}>
                                                                            {/* {id}: {value} */}
                                                                            {/* {'Male'} : {this.state.visitorlist[index].Male} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#2bd1b8' }}>
                                                                            {/* {'Female'} : {this.state.visitorlist[index].Female} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#f47560' }}>
                                                                            {/* {'Child'} : {this.state.visitorlist[index].Child} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#ffb925' }}>
                                                                            {/* {'One Time Niyaz'} : {this.state.visitorlist[index]["One Time Niyaz"]} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#071f3d' }}>
                                                                            {/* {'Total'} : {this.state.visitorlist[index].Total} */}
                                                                        </strong>
                                                                    </>
                                                                )}
                                                                //layers={['annotations', 'axes', 'bars', 'markers', 'legends','grid']}
                                                                // var maximumY = {d3.max(data, function(d) {
                                                                //     return d.frequency;
                                                                // })}
                                                                //y.domain([-(maximumY * .02), maximumY]);
                                                                //labelFormat={ () => <tspan y={ -10 }>{ 'Total' }</tspan>}
                                                                //labelFormat={ d => <tspan y={ -10 }>{ 'abc' }</tspan>}

                                                                labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                                legends={[
                                                                    {
                                                                        dataFrom: 'keys',
                                                                        anchor: 'bottom',
                                                                        direction: 'row',
                                                                        justify: false,
                                                                        translateX: 9,
                                                                        translateY: 47,
                                                                        itemWidth: 75,
                                                                        itemHeight: 23,
                                                                        itemsSpacing: 0,
                                                                        symbolSize: 11,
                                                                        itemDirection: 'left-to-right'
                                                                    }
                                                                ]}
                                                                animate={false}
                                                                motionStiffness={60}
                                                                motionDamping={15}
                                                            />
                                                        </div>

                                                    </div>


                                               <div className="controllers d-flex justify-content-around">
                                                   <div className="prev">&lt;</div>
                                                   <div className="prev">&gt;</div>
                                               </div>
                                                </div>
                                            </div>
                                         <div className="col-md-6 col-12 h-50 mt-2">
                                                <div className="wrapper2 h-100">
                                                    <div className="row"><div className="col-8"><h2>Zuwar Count scroll 2</h2></div>
                                                        {this.state.GraphType != 'W' ? <div className="col-4 text-right">
                                                            <p className="m-0 totalNumber">Total: {this.state.VTotal}</p>
                                                        </div> : null}
                                                    </div>

                                                    <div className="chartWrap scrolled">

                                                        <div className="chartContainer">
                                                            <ResponsiveBar


                                                                //margin={{ top: 60, right: 80, bottom: 60, left: 80 }}
                                                                data={[
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 305,
                                                                        "Male": 283,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 588,
                                                                        "week": "Mon"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Tue"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Wed"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Thu"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Fri"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sat"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun2"
                                                                    }
                                                                    ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun3"
                                                                    }
                                                                    ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun4"
                                                                    }
                                                                    ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun5"
                                                                    }
                                                                    ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun6"
                                                                    }
                                                                    ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun7"
                                                                    }
                                                                    ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun8"
                                                                    }
                                                                    ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun9"
                                                                    }
                                                                    ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun9"
                                                                    } ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun9"
                                                                    } ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun9"
                                                                    } ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun9"
                                                                    } ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun9"
                                                                    } ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun9"
                                                                    } ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun9"
                                                                    } ,
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun9"
                                                                    }
                                                                ]}


                                                                keys={['One Time Niyaz', 'Child', 'Female', 'Male']}
                                                                indexBy="week"
                                                                margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                                innerPadding={1}
                                                                padding={0.25}
                                                                // colors={{ scheme: 'category10' }}
                                                                // 2bd1b8
                                                                // ffb925
                                                                // 5872fd
                                                                // fe8296
                                                                // 3da4f1
                                                                //colors={['#ffb925', '#2bd1b8', '#f47560', '#1f77b4']}
                                                                colors={this.getColor}
                                                                borderRadius={2}
                                                                borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}

                                                                axisBottom={{
                                                                    tickSize: 5,
                                                                    tickPadding: 5,
                                                                    tickRotation: 0,
                                                                    legend: '',
                                                                    legendPosition: 'middle',
                                                                    legendOffset: 32
                                                                }}

                                                                onMouseEnter={(_data, event) => {
                                                                    event.target.style.cursor = 'pointer';
                                                                }}
                                                                //axisLeft={null}
                                                                labelSkipWidth={5}
                                                                labelSkipHeight={10}
                                                                tooltip={({ id, value, color, data, index }) => (
                                                                    <>
                                                                        <strong style={{ color: '#1f77b4' }}>
                                                                            {/* {id}: {value} */}
                                                                            {/* {'Male'} : {this.state.visitorlist[index].Male} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#2bd1b8' }}>
                                                                            {/* {'Female'} : {this.state.visitorlist[index].Female} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#f47560' }}>
                                                                            {/* {'Child'} : {this.state.visitorlist[index].Child} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#ffb925' }}>
                                                                            {/* {'One Time Niyaz'} : {this.state.visitorlist[index]["One Time Niyaz"]} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#071f3d' }}>
                                                                            {/* {'Total'} : {this.state.visitorlist[index].Total} */}
                                                                        </strong>
                                                                    </>
                                                                )}
                                                                //layers={['annotations', 'axes', 'bars', 'markers', 'legends','grid']}
                                                                // var maximumY = {d3.max(data, function(d) {
                                                                //     return d.frequency;
                                                                // })}
                                                                //y.domain([-(maximumY * .02), maximumY]);
                                                                //labelFormat={ () => <tspan y={ -10 }>{ 'Total' }</tspan>}
                                                                //labelFormat={ d => <tspan y={ -10 }>{ 'abc' }</tspan>}

                                                                labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                                legends={[
                                                                    {
                                                                        dataFrom: 'keys',
                                                                        anchor: 'bottom',
                                                                        direction: 'row',
                                                                        justify: false,
                                                                        translateX: 9,
                                                                        translateY: 47,
                                                                        itemWidth: 75,
                                                                        itemHeight: 23,
                                                                        itemsSpacing: 0,
                                                                        symbolSize: 11,
                                                                        itemDirection: 'left-to-right'
                                                                    }
                                                                ]}
                                                                animate={false}
                                                                motionStiffness={60}
                                                                motionDamping={15}
                                                            />
                                                        </div>

                                                    </div>


                                                    <div className="controllers d-flex justify-content-around">
                                                   <div className="prev">&lt;</div>
                                                   <div className="prev">&gt;</div>
                                               </div>
                                                </div>
                                            </div>
                                            <div className="col-md-6 col-12 h-50 mt-2">
                                                <div className="wrapper2 h-100">
                                                    <div className="row"><div className="col-8"><h2>Zuwar Count year</h2></div>
                                                        {this.state.GraphType != 'W' ? <div className="col-4 text-right">
                                                            <p className="m-0 totalNumber">Total: {this.state.VTotal}</p>
                                                        </div> : null}
                                                    </div>

                                                    <div className="chartWrap">

                                                        <div className="chartContainer">
                                                            <ResponsiveBar


                                                                //margin={{ top: 60, right: 80, bottom: 60, left: 80 }}
                                                                data={[
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 305,
                                                                        "Male": 283,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 588,
                                                                        "week": "Mon"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Tue"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Wed"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Thu"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Fri"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sat"
                                                                    },
                                                                    {
                                                                        "Child": 0,
                                                                        "Female": 200,
                                                                        "Male": 183,
                                                                        "One Time Niyaz": 0,
                                                                        "Total": 388,
                                                                        "week": "Sun"
                                                                    }
                                                                ]}


                                                                keys={['One Time Niyaz', 'Child', 'Female', 'Male']}
                                                                indexBy="week"
                                                                margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                                innerPadding={1}
                                                                padding={0.25}
                                                                // colors={{ scheme: 'category10' }}
                                                                // 2bd1b8
                                                                // ffb925
                                                                // 5872fd
                                                                // fe8296
                                                                // 3da4f1
                                                                //colors={['#ffb925', '#2bd1b8', '#f47560', '#1f77b4']}
                                                                colors={this.getColor}
                                                                borderRadius={2}
                                                                borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}

                                                                axisBottom={{
                                                                    tickSize: 5,
                                                                    tickPadding: 5,
                                                                    tickRotation: 0,
                                                                    legend: '',
                                                                    legendPosition: 'middle',
                                                                    legendOffset: 32
                                                                }}

                                                                onMouseEnter={(_data, event) => {
                                                                    event.target.style.cursor = 'pointer';
                                                                }}
                                                                //axisLeft={null}
                                                                labelSkipWidth={5}
                                                                labelSkipHeight={10}
                                                                tooltip={({ id, value, color, data, index }) => (
                                                                    <>
                                                                        <strong style={{ color: '#1f77b4' }}>
                                                                            {/* {id}: {value} */}
                                                                            {/* {'Male'} : {this.state.visitorlist[index].Male} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#2bd1b8' }}>
                                                                            {/* {'Female'} : {this.state.visitorlist[index].Female} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#f47560' }}>
                                                                            {/* {'Child'} : {this.state.visitorlist[index].Child} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#ffb925' }}>
                                                                            {/* {'One Time Niyaz'} : {this.state.visitorlist[index]["One Time Niyaz"]} */}
                                                                        </strong>
                                                                        <br />
                                                                        <strong style={{ color: '#071f3d' }}>
                                                                            {/* {'Total'} : {this.state.visitorlist[index].Total} */}
                                                                        </strong>
                                                                    </>
                                                                )}
                                                                //layers={['annotations', 'axes', 'bars', 'markers', 'legends','grid']}
                                                                // var maximumY = {d3.max(data, function(d) {
                                                                //     return d.frequency;
                                                                // })}
                                                                //y.domain([-(maximumY * .02), maximumY]);
                                                                //labelFormat={ () => <tspan y={ -10 }>{ 'Total' }</tspan>}
                                                                //labelFormat={ d => <tspan y={ -10 }>{ 'abc' }</tspan>}

                                                                labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                                legends={[
                                                                    {
                                                                        dataFrom: 'keys',
                                                                        anchor: 'bottom',
                                                                        direction: 'row',
                                                                        justify: false,
                                                                        translateX: 9,
                                                                        translateY: 47,
                                                                        itemWidth: 75,
                                                                        itemHeight: 23,
                                                                        itemsSpacing: 0,
                                                                        symbolSize: 11,
                                                                        itemDirection: 'left-to-right'
                                                                    }
                                                                ]}
                                                                animate={false}
                                                                motionStiffness={60}
                                                                motionDamping={15}
                                                            />
                                                        </div>

                                                    </div>


                                                </div>
                                            </div>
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


export default DashboardMgr;
