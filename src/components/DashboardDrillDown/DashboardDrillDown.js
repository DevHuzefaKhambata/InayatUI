import React, { Component } from "react";
import {  Redirect } from 'react-router-dom';
import CustomScroll from "react-custom-scroll";
import DatePicker from "react-datepicker";
import MultiSelect from 'react-multiselect-checkboxes';
import axios from '../../axios-api';
import { toast } from 'react-toastify';
import { ResponsiveBar } from "@nivo/bar";
//import { Line, ResponsiveLine } from '@nivo/line';
import { BoxLegendSvg } from "@nivo/legends";
import 'primeicons/primeicons.css';
import './DashboardDrillDown.css';
import Spinner from "../UI/Spinner/Spinner";

//const noData = require("../../styles/img/exclamIcon.png");
//const drilldownicon = require("../../styles/img/Drilldown.svg");
const config = { headers: { Authorization: `Bearer ${localStorage.token}` }};
const keys = ['male', 'female', 'child','otn'];
const keysT = ['actualThalT', 'estimatedThalT'];
const keysO = ['roomOccupancy','roomTotal'];
const date = new Date((new Date()).valueOf() - 1000*60*60*24);
//const areaColor = "#0095ff";
const BarLegend = ({ height, legends, width }) => (
    <React.Fragment>
      {legends.map(legend => (
        <BoxLegendSvg
          key={JSON.stringify(legend.data.map(({ id }) => id))}
          {...legend}
          containerHeight={height}
          containerWidth={width}
        />
      ))}
    </React.Fragment>
  );
 
class DashboardMgr extends Component {
    state = {
        RedirectPath: "",
        Tab: "",
        CameFromComponent: "MgrDashboard",
        showlistg1:false,
        showlistg2:false,
        showlistg3:false,
        showlistg4:false,
        zuwarlist: [],
        roomlist: [],
        thallist: [],
        accountlist: [],
        mazarlist:[],
        selectedmazarlist:[],
        ATotal: 0,
        ZTotal: {},
        RTotal: {},
        TTotal: {},
        accountdropdownlist: [],
        startdate: date,//new Date((new Date()).valueOf() - 1000*60*60*24),
        enddate: date,//new Date((new Date()).valueOf() - 1000*60*60*24),
        defaultstartdate: date,//new Date((new Date()).valueOf() - 1000*60*60*24),
        defaultenddate: date,//new Date((new Date()).valueOf() - 1000*60*60*24),
        GraphType: "R",
        loading:true,
        dateRange:"",
        next:0,
        daysdiff:0,
        selectedOptions:[],
        // graphSelected : "",
        Reload : '',
        graphSelected: JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Zuwar Data") !== -1 ?'Z':
                       JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Occupancy Data") !== -1 ? 'R':
                       JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Account Data") !== -1 ? 'A':
                       JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Thal Data") !== -1 ? 'T':'Z'
     }
    colors = { 'otn': '#ffb925', 'child': '#f47560', 'female': '#2bd1b8', 'male': '#1f77b4','top':'#ffffff00','amount':'#1f77b4',"actualThalT":'#1f77b4' , "estimatedThalT": '#2bd1b8' }
    getColor = bar => this.colors[bar.id]
    colors2 = { 'Dinner': '#f47560', 'Lunch': '#2bd1b8', 'Breakfast': '#1f77b4' }
    getColor2 = bar => this.colors2[bar.id]

    colorsO = { 'roomAvailability': '#d8e0e2','top':'#ffffff00', 'roomOccupancy': '#2237f2' }
    getColorO = bar => this.colorsO[bar.id]
    
    componentDidMount() {
        let graphSelected = this.state.graphSelected;
        let sdate = date.toISOString();
        let edate = date.toISOString();
        let next = 0;
        let GraphType ='R';
        let daysdiff = 0;
        let selectedOptions = [];
        
        if(this.props.location.state !== undefined && this.props.location.state !== null)
        {
            graphSelected = this.props.location.state.graphSelected;
            sdate = this.props.location.state.startdate;
            edate = this.props.location.state.enddate;
            next = this.props.location.state.next;
            GraphType = this.props.location.state.GraphType;
            daysdiff = this.props.location.state.daysdiff;
            selectedOptions = this.props.location.state.selectedOptions
        
        axios.get('/Dashboard/GetMazarList', config)
            .then(res => {
                const List = res.data.result;
                if (List.length > 0) {
                    //this.setState({ mazarlist: List });
                    const Param = {
                        dashboardType: GraphType,
                        startDate: sdate.toISOString(),
                        endDate: edate.toISOString(),
                        next:next,
                        previous:0,
                        mazarlist: selectedOptions,
                        graphType : graphSelected     
                            };
            
                    axios.post('/Dashboard/GetDashboardDrillDownData',Param, config)
                        .then(res => {
                            const dataList = res.data.result;
                            this.setState({dateRange:dataList.dateRange,
                             ZTotal : dataList.zuwarlist[dataList.zuwarlist.length - 1],
                             RTotal : dataList.roomlist[dataList.roomlist.length - 1],
                             ATotal : dataList.accountlist[dataList.accountlist.length - 1],
                             TTotal : dataList.thallist[dataList.thallist.length - 1],
                            })
                            dataList.zuwarlist.splice(dataList.zuwarlist.length-1,1);
                            dataList.roomlist.splice(dataList.roomlist.length-1,1);
                            dataList.accountlist.splice(dataList.accountlist.length-1,1);
                            dataList.thallist.splice(dataList.thallist.length-1,1);
                            
                            this.setState({
                                zuwarlist : dataList.zuwarlist,
                                roomlist : dataList.roomlist,
                                accountlist : dataList.accountlist,
                                thallist : dataList.thallist,
                                mazarlist : List,
                                selectedOptions : selectedOptions,//[{ label: "All", value: "0" }, ...List],
                                loading:false,
                                graphSelected:graphSelected,
                                startdate:sdate,
                                enddate : edate,
                                next:next,
                                GraphType:GraphType,
                                daysdiff:daysdiff
                            })
                        })
                        .catch(err => {
                            toast.error("Error in accessing data")
                            this.setState({loading: false});
                        });
                }
            })
            .catch(err => {
                toast.error("Error in accessing data")
                this.setState({loading: false});
            });
        }
        else
        {
            axios.get('/Dashboard/GetMazarList', config)
            .then(res => {
                const List = res.data.result;
                if (List.length > 0) {
                    //this.setState({ mazarlist: List });
                    const Param = {
                        dashboardType: GraphType,
                        startDate: sdate,
                        endDate: edate,
                        next:next,
                        previous:0,
                        mazarlist: List,
                        graphType : graphSelected     
                            };
            
                    axios.post('/Dashboard/GetDashboardDrillDownData',Param, config)
                        .then(res => {
                            const dataList = res.data.result;
                            this.setState({dateRange:dataList.dateRange,
                             ZTotal : dataList.zuwarlist[dataList.zuwarlist.length - 1],
                             RTotal : dataList.roomlist[dataList.roomlist.length - 1],
                             ATotal : dataList.accountlist[dataList.accountlist.length - 1],
                             TTotal : dataList.thallist[dataList.thallist.length - 1],
                            })
                            dataList.zuwarlist.splice(dataList.zuwarlist.length-1,1);
                            dataList.roomlist.splice(dataList.roomlist.length-1,1);
                            dataList.accountlist.splice(dataList.accountlist.length-1,1);
                            dataList.thallist.splice(dataList.thallist.length-1,1);
                            
                            this.setState({
                                zuwarlist : dataList.zuwarlist,
                                roomlist : dataList.roomlist,
                                accountlist : dataList.accountlist,
                                thallist : dataList.thallist,
                                mazarlist : List,
                                selectedOptions : [{ label: "All", value: "0" }, ...List],
                                loading:false,
                                graphSelected:graphSelected,
                                startdate:this.state.startdate,
                                enddate : this.state.enddate,
                                next:next,
                                GraphType:GraphType,
                                daysdiff:daysdiff
                            })
                        })
                        .catch(err => {
                            toast.error("Error in accessing data")
                            this.setState({loading: false});
                        });
                }
            })
            .catch(err => {
                toast.error("Error in accessing data")
                this.setState({loading: false});
            });

        }
        // if(this.props.location.state === null || this.props.location.state === undefined)
        // {
        //     this.setState({Reload:'1', RedirectPath: "/Dashboard" });
        // }

    }

    DrillDownCloseHandler = () => {
        //event.preventDefault();
        this.setState({ RedirectPath: "/Dashboard" });
    }

    TabHandler = (GraphType) => {
        this.setState({ GraphType: GraphType,startdate: this.state.defaultstartdate,enddate: this.state.defaultenddate,daysdiff:0,next:0 })
        this.GetDashboardData(this.state.defaultstartdate, this.state.defaultenddate, GraphType,this.state.graphSelected)
    }

    GraphHandler = (graphSelected) => {
        //this.setState({ startdate: this.state.defaultstartdate,enddate: this.state.defaultenddate,daysdiff:0,next:0})
        //this.GetDashboardData(this.state.defaultstartdate, this.state.defaultenddate, this.state.GraphType,graphSelected)

        this.setState({loading:true});
        const Startdate = this.state.startdate;
        const EndDate = this.state.enddate;
        const GraphType = this.state.GraphType;
        //const graphSelected = graphselected;
        const Param = {
            dashboardType: GraphType,
            startDate: Startdate.toISOString(),
            endDate: EndDate.toISOString(),
            next:this.state.next,
            previous:0,
            mazarlist: this.state.selectedOptions,
            graphType : graphSelected
        };

        axios.post('/Dashboard/GetDashboardDrillDownData',Param, config)
                        .then(res => {
                            const dataList = res.data.result;
                            if(graphSelected === 'Z')
                            {
                                this.setState({dateRange:dataList.dateRange,
                                    ZTotal : dataList.zuwarlist[dataList.zuwarlist.length - 1],
                                    })
                                    dataList.zuwarlist.splice(dataList.zuwarlist.length-1,1);
                                this.setState({
                                zuwarlist : dataList.zuwarlist,
                                loading:false,
                                graphSelected : graphSelected
                            })
                            }
                            else if (graphSelected === 'R')
                            {
                                this.setState({dateRange:dataList.dateRange,
                                    RTotal : dataList.roomlist[dataList.roomlist.length - 1],
                                    })
                                   dataList.roomlist.splice(dataList.roomlist.length-1,1);
                                   
                                   this.setState({
                                       roomlist : dataList.roomlist,
                                       loading:false,
                                       graphSelected : graphSelected
                                   })
                            }
                            else if (graphSelected === 'A')
                            {
                                this.setState({dateRange:dataList.dateRange,
                                    ATotal : dataList.accountlist[dataList.accountlist.length - 1],
                                   })
                                   dataList.accountlist.splice(dataList.accountlist.length-1,1);
                                   
                                   this.setState({
                                       accountlist : dataList.accountlist,
                                       loading:false,
                                       graphSelected : graphSelected
                                   })
                            }
                            else if (graphSelected === 'T')
                            {
                                this.setState({dateRange:dataList.dateRange,
                                    TTotal : dataList.thallist[dataList.thallist.length - 1],
                                   })
                                   dataList.thallist.splice(dataList.thallist.length-1,1);
                                   
                                   this.setState({
                                       thallist : dataList.thallist,
                                       loading:false,
                                       graphSelected : graphSelected
                                   })
                            }
                            // this.setState({dateRange:dataList.dateRange,
                            //  ZTotal : dataList.zuwarlist[dataList.zuwarlist.length - 1],
                            //  RTotal : dataList.roomlist[dataList.roomlist.length - 1],
                            //  ATotal : dataList.accountlist[dataList.accountlist.length - 1],
                            //  TTotal : dataList.thallist[dataList.thallist.length - 1],
                            // })
                            // dataList.zuwarlist.splice(dataList.zuwarlist.length-1,1);
                            // dataList.roomlist.splice(dataList.roomlist.length-1,1);
                            // dataList.accountlist.splice(dataList.accountlist.length-1,1);
                            // dataList.thallist.splice(dataList.thallist.length-1,1);
                            
                            // this.setState({
                            //     zuwarlist : dataList.zuwarlist,
                            //     roomlist : dataList.roomlist,
                            //     accountlist : dataList.accountlist,
                            //     thallist : dataList.thallist,
                            //     loading:false,
                            //     graphSelected : graphSelected
                            // })
                        })
                        .catch(err => {
                            toast.error("Error in accessing data")
                            this.setState({loading: false});
                        });

    }

    setStartDate = (date) => {
        if (date == null) {
            this.setState({ startdate: date })
            toast.error("Please select start date")
        }
        else {
            this.setState({ startdate: date, enddate: date,daysdiff:0 })
            this.GetDashboardData(date, date, this.state.GraphType,this.state.graphSelected)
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
                toast.error("End date should be greater than start date")
            }
            else {
                function treatAsUTC(date) {
                    var result = new Date(date);
                    result.setMinutes(result.getMinutes() - result.getTimezoneOffset());
                    return result;
                }
                
                function daysBetween(date1, date2) {
                    var millisecondsPerDay = 24 * 60 * 60 * 1000;
                    return (treatAsUTC(date2) - treatAsUTC(date1)) / millisecondsPerDay;
                }
                var Difference_In_Days = daysBetween(this.state.startdate, date);
                this.setState({daysdiff:Difference_In_Days})
                this.GetDashboardData(this.state.startdate, date, this.state.GraphType, this.state.graphSelected)
            }
        }
    }

    GetDashboardData = (Startdate, EndDate, GraphType,graphSelected,TempSelectedOptions,loading) => {
        this.setState({loading:loading === false ? false:true});
        const Param = {
            dashboardType: GraphType,
            startDate: Startdate.toISOString(),
            endDate: EndDate.toISOString(),
            next:0,
            previous:0,
            mazarlist: TempSelectedOptions === undefined ? this.state.selectedOptions : TempSelectedOptions,
            graphType : graphSelected
        };

        axios.post('/Dashboard/GetDashboardDrillDownData',Param, config)
                        .then(res => {
                            const dataList = res.data.result;
                            this.setState({dateRange:dataList.dateRange,
                             ZTotal : dataList.zuwarlist[dataList.zuwarlist.length - 1],
                             RTotal : dataList.roomlist[dataList.roomlist.length - 1],
                             ATotal : dataList.accountlist[dataList.accountlist.length - 1],
                             TTotal : dataList.thallist[dataList.thallist.length - 1],
                            })
                            dataList.zuwarlist.splice(dataList.zuwarlist.length-1,1);
                            dataList.roomlist.splice(dataList.roomlist.length-1,1);
                            dataList.accountlist.splice(dataList.accountlist.length-1,1);
                            dataList.thallist.splice(dataList.thallist.length-1,1);
                            
                            this.setState({
                                zuwarlist : dataList.zuwarlist,
                                roomlist : dataList.roomlist,
                                accountlist : dataList.accountlist,
                                thallist : dataList.thallist,
                                loading:false,
                                graphSelected : graphSelected
                            })
                        })
                        .catch(err => {
                            toast.error("Error in accessing data")
                            this.setState({loading: false});
                        });

    }

    ShowListHanlder = (value)=>{
        var x;
        if(value === "showlistg1")
        {
            this.setState({showlistg1:!this.state.showlistg1})
            x = document.getElementById("navgraph1").getAttribute("aria-expanded"); 
            if (x === "true") 
            {
            x = "false"
            } else {
            x = "true"
            }
            document.getElementById("navgraph1").setAttribute("aria-expanded", x);
        }
        if(value === "showlistg2")
        {
            this.setState({showlistg2:!this.state.showlistg2})
            x = document.getElementById("navgraph2").getAttribute("aria-expanded"); 
            if (x === "true") 
            {
            x = "false"
            } else {
            x = "true"
            }
            document.getElementById("navgraph2").setAttribute("aria-expanded", x);
        }
        if(value === "showlistg3")
        {
            this.setState({showlistg3:!this.state.showlistg3})
            x = document.getElementById("navgraph3").getAttribute("aria-expanded"); 
            if (x === "true") 
            {
            x = "false"
            } else {
            x = "true"
            }
            document.getElementById("navgraph3").setAttribute("aria-expanded", x);
        }
        if(value === "showlistg4")
        {
            this.setState({showlistg4:!this.state.showlistg4})
            x = document.getElementById("navgraph4").getAttribute("aria-expanded"); 
            if (x === "true") 
            {
            x = "false"
            } else {
            x = "true"
            }
            document.getElementById("navgraph4").setAttribute("aria-expanded", x);
        }
    }

    NextHandler = (value) =>{
        this.setState({loading:true})
        let param = {}
        if(value === 'N')
        {
            param = {
                dashboardType: this.state.GraphType,
                startDate: this.state.startdate.toISOString(),
                endDate: this.state.enddate.toISOString(),
                next:this.state.next + 1,
                previous:0,
                mazarlist: this.state.selectedOptions,
                graphType : this.state.graphSelected   
                    };
            this.setState({next:this.state.next + 1})
        }
        else
        {
            param = {
                dashboardType: this.state.GraphType,
                startDate: this.state.startdate.toISOString(),
                endDate: this.state.enddate.toISOString(),
                next:this.state.next - 1,
                previous:0,
                mazarlist: this.state.selectedOptions,
                graphType : this.state.graphSelected       
                    };
            this.setState({next:this.state.next - 1})
        }
        axios.post('/Dashboard/GetDashboardDrillDownData',param, config)
                        .then(res => {
                            const dataList = res.data.result;
                            this.setState({dateRange:dataList.dateRange,
                             ZTotal : dataList.zuwarlist[dataList.zuwarlist.length - 1],
                             RTotal : dataList.roomlist[dataList.roomlist.length - 1],
                             ATotal : dataList.accountlist[dataList.accountlist.length - 1],
                             TTotal : dataList.thallist[dataList.thallist.length - 1],
                            })
                            dataList.zuwarlist.splice(dataList.zuwarlist.length-1,1);
                            dataList.roomlist.splice(dataList.roomlist.length-1,1);
                            dataList.accountlist.splice(dataList.accountlist.length-1,1);
                            dataList.thallist.splice(dataList.thallist.length-1,1);
                            
                            this.setState({
                                zuwarlist : dataList.zuwarlist,
                                roomlist : dataList.roomlist,
                                accountlist : dataList.accountlist,
                                thallist : dataList.thallist,
                                loading:false
                            })
                        })
                        .catch(err => {
                            toast.error("Error in accessing data")
                            this.setState({loading: false});
                        });
    }

    getDropdownButtonLabel = ({ placeholderButtonLabel, value }) => {
        if (value && value.some((o) => o.value === "0")) {
          return `${placeholderButtonLabel}: All`;
        } else {
          return `${placeholderButtonLabel}: ${value === undefined ? 0 : value.length} selected`;
        }
      }

    onChange = (value, event) => {
        let TempSelectedOptions = []
        if (event.action === "select-option" && event.option.value === "0") {
          TempSelectedOptions = [{ label: "All", value: "0" }, ...this.state.mazarlist];
        } else if (
          event.action === "deselect-option" &&
          event.option.value === "0"
        ) {
          TempSelectedOptions = [];
        } else if (event.action === "deselect-option") {
          TempSelectedOptions = value.filter((o) => o.value !== "0");
        } else if (value.length === this.state.mazarlist.length) {
          TempSelectedOptions = [{ label: "All", value: "0" }, ...this.state.mazarlist];
        } else {
          TempSelectedOptions = value;
        }
        this.GetDashboardData(this.state.startdate,this.state.enddate,this.state.GraphType,this.state.graphSelected,TempSelectedOptions,false);
        this.setState({selectedOptions : TempSelectedOptions})
      }

      CloseNav = () =>{
        if(document.getElementsByClassName("navbar-toggler")[0].className !== "navbar-toggler collapsed")
        {
        document.querySelector('.navbar-toggler').click();
        }
    }

    exportExcelZ() {
        if (this.state.zuwarlist.length > 0) {
            let filteredData = this.state.zuwarlist;
        let TempList = []
        for (let i in filteredData) {
            TempList.push({
                "Sr": parseInt(i) + 1,
                "Mazar": filteredData[i].xaxis,
                "Male": filteredData[i].male,
                "Female": filteredData[i].female,
                "Child":filteredData[i].child,
                "One Time Niyaz":filteredData[i].otn,
                "Total":filteredData[i].total,
            })
        }

        TempList.push({
            "Sr":"",
            "Mazar": "",
            "Male": this.state.ZTotal.male.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
            "Female": this.state.ZTotal.female.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
            "Child":this.state.ZTotal.child.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
            "One Time Niyaz":this.state.ZTotal.otn.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
            "Total":this.state.ZTotal.total.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
        })

        import('xlsx').then(xlsx => {
            const worksheet = xlsx.utils.json_to_sheet(TempList);
            const workbook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
            const excelBuffer = xlsx.write(workbook, { bookType: 'xlsx', type: 'array' });
            this.saveAsExcelFile(excelBuffer, 'Zuwar Count');
        });
    }
    }

    exportExcelR() {
        if (this.state.roomlist.length > 0) {
            let filteredData = this.state.roomlist;
        let TempList = []
        for (let i in filteredData) {
            TempList.push({
                "Sr": parseInt(i) + 1,
                "Mazar": filteredData[i].xaxis,
                "Rooms Occupied": filteredData[i].roomOccupancy,
                "Total Rooms": filteredData[i].roomTotal,
                "Capacity Occupied":filteredData[i].capacityOccupancy,
                "Total Capacity":filteredData[i].capacityTotal,
            })
        }

        TempList.push({
            "Sr":"",
            "Mazar": "",
            "Rooms Occupied": this.state.RTotal.roomOccupancy.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
            "Total Rooms": this.state.RTotal.roomTotal.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
            "Capacity Occupied":this.state.RTotal.capacityOccupancy.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
            "Total Capacity":this.state.RTotal.capacityTotal.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
        })

        import('xlsx').then(xlsx => {
            const worksheet = xlsx.utils.json_to_sheet(TempList);
            const workbook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
            const excelBuffer = xlsx.write(workbook, { bookType: 'xlsx', type: 'array' });
            this.saveAsExcelFile(excelBuffer, 'Occupancy');
        });
    }
    }

    exportExcelA() {
        if (this.state.accountlist.length > 0) {
            let filteredData = this.state.accountlist;
        let TempList = []
        for (let i in filteredData) {
            TempList.push({
                "Sr": parseInt(i) + 1,
                "Mazar": filteredData[i].xaxis,
                "Amount": filteredData[i].amount,
            })
        }

        TempList.push({
            "Sr":"",
            "Mazar": "",
            "Amount": this.state.ATotal.amount.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
        })

        import('xlsx').then(xlsx => {
            const worksheet = xlsx.utils.json_to_sheet(TempList);
            const workbook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
            const excelBuffer = xlsx.write(workbook, { bookType: 'xlsx', type: 'array' });
            this.saveAsExcelFile(excelBuffer, 'Amount');
        });
    }
    }

    exportExcelT() {
        if (this.state.thallist.length > 0) {
            let filteredData = this.state.thallist;
        let TempList = []
        for (let i in filteredData) {
            TempList.push({
                "Sr": parseInt(i) + 1,
                "Mazar": filteredData[i].xaxis,
                "Actual Thal": filteredData[i].actualThalT,
                "Actual Thal Details" : "B-"+ filteredData[i].actualThalB +" L-" + filteredData[i].actualThalL +" D-"+filteredData[i].actualThalD,
                "Estimated Thal": filteredData[i].estimatedThalT,
                "Estimated Thal Details" : "B-"+ filteredData[i].estimatedThalB +" L-" + filteredData[i].estimatedThalL +" D-"+filteredData[i].estimatedThalD,
            })
        }

        TempList.push({
            "Sr":"",
            "Mazar": "",
            "Actual Thal": this.state.TTotal.actualThalT.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
            "Actual Thal Details" : "",
            "Estimated Thal": this.state.TTotal.estimatedThalT.toString().replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"),
            "Estimated Thal Details":""
        })

        import('xlsx').then(xlsx => {
            const worksheet = xlsx.utils.json_to_sheet(TempList);
            const workbook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
            const excelBuffer = xlsx.write(workbook, { bookType: 'xlsx', type: 'array' });
            this.saveAsExcelFile(excelBuffer, 'Thal Count');
        });
    }
    }

    saveAsExcelFile(buffer, fileName) {
        import('file-saver').then(FileSaver => {
            let EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            let EXCEL_EXTENSION = '.xlsx';
            const data = new Blob([buffer], {
                type: EXCEL_TYPE
            });
            FileSaver.saveAs(data, fileName + EXCEL_EXTENSION);
        });
    }

    render() {
        if (this.state.RedirectPath !== "") {
            return <Redirect to={{
                pathname:this.state.RedirectPath,
                state: (this.state)}} />
        }
        // const styles = {
        //     fontFamily: "Lato-Regular",
        //     textAlign: "center",
        //     fontSize: "1rem"
        // };
        return (

            <section onClick={()=>this.CloseNav()} className="middleContainer">
                {this.state.loading === true ? <Spinner /> : null}
                <div className="dashboardMgrpage">
                    <div className="container-fluid h-100 h-auto-mob">
                        <div className="row align-items-center mb-2">
                            <div className="col-12 col-md-1"><h2 className="m-0">Mazar-wise ({this.state.GraphType === "W" ? "Week" : this.state.GraphType === "M" ? "Month":this.state.GraphType === "Y" ? "Year" : "Range"})</h2></div>
                            <div className="col-12 col-md-2">
                                <div className="form-group multiSelectWrap m-0">
                                   
                                    <MultiSelect
                                        options={[{ label: "All", value: "0" }, ...this.state.mazarlist]}
                                        placeholderButtonLabel="Mazar"
                                        getDropdownButtonLabel={this.getDropdownButtonLabel}
                                        value={this.state.selectedOptions}
                                        onChange={this.onChange}
                                        isClearable={true}
                                        className="multiListWrap"
                                        />
                                </div></div>
                            {this.state.GraphType === "R" ? <>
                                <label><b>From</b></label>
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
                                {/* <label><b>To</b></label>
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
                                </div> */}
                                </> : <>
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
                                            showMonthDropdown
                                            showYearDropdown
                                            showMonthYearPicker={this.state.GraphType === 'M'? true:false}
                                            showYearPicker = {this.state.GraphType === 'Y' ? true:false }
                                            onChange={date => this.setStartDate(date)} />
                                            
                                    </div></>}
                            <div className="col-12 col-md-4">
                                <ul className="nav nav-pills justify-content-center justify-content-md-end mt-2 mb-2 mt-md-0 mb-md-0">
                                    <li className="nav-item">
                                        {/* <button className={this.state.GraphType === "R" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("R")}>Day</button> */}
                                    </li>
                                    <li className="nav-item">
                                        <button className={this.state.GraphType === "R" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("R")}>Day</button>
                                    </li>
                                    <li className="nav-item">
                                        <button className={this.state.GraphType === "W" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("W")}>Week</button>
                                    </li>
                                    <li className="nav-item">
                                        <button className={this.state.GraphType === "M" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("M")}>Month</button>
                                    </li>
                                    {/* <li className="nav-item">
                                        <button className={this.state.GraphType === "Y" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("Y")}>Year</button>
                                    </li> */}
                                    {/* <li className="nav-item">
                                        <button className={this.state.GraphType === "R" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.TabHandler("R")}>Range</button>
                                    </li> */}
                                    
                                    {/* <li className="nav-item">
          <button className="nav-link" style={{cursor:'pointer'}}>Year</button>
        </li> */}

                                </ul>
                            </div>
                        </div>
                        <div className="allChartWrapper">
                            <div className="row h-100">
                                <div className="col-12">
                                <div className="controllers d-flex justify-content-center mb-2">
                                {JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Super Admin") !== -1 || JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Admin") !== -1 || JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="IT Developer") !== -1 ?
                            
                            <ul className="nav nav-pills justify-content-center justify-content-md-end mt-2 mb-2 mt-md-0 mb-md-0">
                            <li className="nav-item">
                                <button className={this.state.graphSelected === "Z" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.GraphHandler("Z")}>Zuwar Count</button>
                            </li>
                            <li className="nav-item">
                                <button className={this.state.graphSelected === "R" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.GraphHandler("R")}>Occupancy</button>
                            </li>

                            <li className="nav-item">
                                <button className={this.state.graphSelected === "A" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.GraphHandler("A")}>Amount</button>
                            </li>

                            <li className="nav-item">
                                <button className={this.state.graphSelected === "T" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.GraphHandler("T")}>Thal Count</button>
                            </li>
                            </ul>
                            :<ul className="nav nav-pills justify-content-center justify-content-md-end mt-2 mb-2 mt-md-0 mb-md-0">
                            {JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Zuwar Data") !== -1 ?
                                <li className="nav-item">
                                    <button className={this.state.graphSelected === "Z" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.GraphHandler("Z")}>Zuwar Count</button>
                                </li>:null}

                                {JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Occupancy Data") !== -1 ?
                                <li className="nav-item">
                                    <button className={this.state.graphSelected === "R" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.GraphHandler("R")}>Occupancy</button>
                                </li>:null}

                                {JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Account Data") !== -1 ?
                                <li className="nav-item">
                                    <button className={this.state.graphSelected === "A" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.GraphHandler("A")}>Amount</button>
                                </li>:null}

                                {JSON.parse(localStorage.getItem("role")).findIndex(x => x.roleName ==="Thal Data") !== -1 ?
                                <li className="nav-item">
                                    <button className={this.state.graphSelected === "T" ? "nav-link active" : "nav-link"} style={{ cursor: 'pointer' }} onClick={() => this.GraphHandler("T")}>Thal Count</button>
                                </li>:null}
                                
                            </ul>}
                                    {/* <div className="pointer" onClick={() => this.NextHandler("P")}><i class="pi pi-arrow-circle-left"></i></div>
                                    <div className="">{this.state.dateRange}</div>
                                    <div className="pointer" onClick={() => this.NextHandler("N")}><i class="pi pi-arrow-circle-right"></i></div>
                                     */}
                                </div>
                                    <div className="wrapper h-100 h-auto-mob">
                                        <div className="row h-100">
                                            {this.state.graphSelected === 'Z' ?
                                            <>
                                            <div className="col-md-12 col-12 h-50">
                                                <div className="wrapper2 h-100">
                                                {/* <div className="controllers d-flex justify-content-around">
                                                    <div>
                                                        <span className="mr-5" onClick={() => this.NextHandler("P")}>&lt;</span>
                                                        <span className="prevSmall">{this.state.dateRange}</span>
                                                        <span className="ml-5" onClick={() => this.NextHandler("N")}>&gt;</span>
                                                        </div>
                                                    </div> */}
                                                <div className="row">
                                                    
                                                        <div className="col-md-8 col-2"><h2>Zuwar Count {" ("+(this.state.ZTotal !== undefined ? this.state.ZTotal.total === undefined ? 0 : this.state.ZTotal.total.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"):0)+ ")"}</h2></div>
                                    
                                                        <div className="col text-right">
                                                        <button style={{cursor:'pointer'}} className="btn btnSmall btn-bordered" onClick={() => this.DrillDownCloseHandler()}>View Date-wise graph</button>
                                                        <button className="excelIcon ml-1" title="Download Excel" onClick={()=>this.exportExcelZ()}></button>
                                                            </div>

                                                        
                                                    </div>
                                                    {
                                                 this.state.selectedOptions.length <= 20 ?
                                                    <div className="chartWrap">

                                                    <div className="chartContainer">
                                                        <ResponsiveBar


                                                            data={this.state.zuwarlist}

                                                            keys={['otn', 'child', 'female', 'male','top']}
                                                            indexBy="xaxis"
                                                            margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                            innerPadding={1}
                                                            padding={0.25}
                                                            colors={this.getColor}
                                                            borderRadius={2}
                                                            borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}
                                                            //enableGridY={false}
                                                            axisBottom={{
                                                                tickSize: 5,
                                                                tickPadding: 5,
                                                                tickRotation: this.state.GraphType === "" ? 0:-20,
                                                                legend: '',
                                                                legendPosition: 'middle',
                                                                legendOffset: 32,
                                                            }}
                                                            axisLeft={null}
                                                            
                                                            // onMouseEnter={(_data, event) => {
                                                            //     event.target.style.cursor = 'pointer';
                                                            // }}
                                                            //axisLeft={null}
                                                            labelSkipWidth={5}
                                                            labelSkipHeight={10}
                                                            tooltip={({ id, value, color, data, index }) => (
                                                                <>
                                                                <strong style={{ color: '#071f3d' }}><u>
                                                                        {data.xaxis}
                                                                        </u>
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#1f77b4' }}>
                                                                        {/* {id}: {value} */}
                                                                        {'Male'} : {this.state.zuwarlist[index].male.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#2bd1b8' }}>
                                                                        {'Female'} : {this.state.zuwarlist[index].female.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#f47560' }}>
                                                                        {'Child'} : {this.state.zuwarlist[index].child.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#ffb925' }}>
                                                                        {'OTN (One Time Niyaz)'} : {this.state.zuwarlist[index].otn.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        {'Total'} : {this.state.zuwarlist[index].total.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                </>
                                                            )}
                                                             label={d => d.id === 'top'?<tspan y={ 0 }>{d.data.total.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>:d.value.toString()
                                                             .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                            layers={["grid", "axes", "bars", "markers", BarLegend]}
                                                            labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                            legends={[
                                                                {
                                                                    dataFrom: 'keys',
                                                                    data: keys.map((id) => ({
                                                                        color: this.colors[id],
                                                                        id,
                                                                        label: id === "male" ? "Male ("+ (this.state.ZTotal !== undefined ? this.state.ZTotal.male === undefined ? 0 : this.state.ZTotal.male.toString()
                                                                        .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"):0) +")" : 
                                                                               id === "female" ? "Female ("+ (this.state.ZTotal !== undefined ? this.state.ZTotal.female === undefined ? 0 : this.state.ZTotal.female.toString()
                                                                               .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"):0) +")" : 
                                                                               id === "child" ? "Child ("+ (this.state.ZTotal !== undefined ? this.state.ZTotal.child === undefined ? 0 : this.state.ZTotal.child.toString()
                                                                               .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"):0) +")" : "OTN ("+ (this.state.ZTotal !== undefined ? this.state.ZTotal.otn === undefined ? 0 : this.state.ZTotal.otn.toString()
                                                                               .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"):0) +")" 
                                                                      })),
                                                                    anchor: 'top',
                                                                    direction: 'row',
                                                                    justify: false,
                                                                    translateX: 9,
                                                                    translateY: -35,
                                                                    itemWidth: 75,
                                                                    itemHeight: 23,
                                                                    itemsSpacing: 70,
                                                                    symbolSize: 11,
                                                                    itemDirection: 'left-to-right'
                                                                }
                                                            ]}
                                                            animate={false}
                                                            motionStiffness={60}
                                                            motionDamping={15}
                                                            theme={{
                                                                fontSize: 14,
                                                               }}
                                                            />
                                                    </div>

                                                </div>

                                                :
                                                <div className="chartWrap scrolled">

                                                    <div className="chartContainer">
                                                        <ResponsiveBar


                                                            data={this.state.zuwarlist}

                                                            keys={['otn', 'child', 'female', 'male','top']}
                                                            indexBy="xaxis"
                                                            margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                            innerPadding={1}
                                                            padding={0.25}
                                                            colors={this.getColor}
                                                            borderRadius={2}
                                                            borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}
                                                            axisBottom={{
                                                                tickSize: 5,
                                                                tickPadding: 5,
                                                                tickRotation: this.state.GraphType === "" ? 0:-20,
                                                                legend: '',
                                                                legendPosition: 'middle',
                                                                legendOffset: 32,
                                                            }}
                                                            axisLeft={null}
                                                            // onMouseEnter={(_data, event) => {
                                                            //     event.target.style.cursor = 'pointer';
                                                            // }}
                                                            labelSkipWidth={5}
                                                            labelSkipHeight={10}
                                                            tooltip={({ id, value, color, data, index }) => (
                                                                <>
                                                                <strong style={{ color: '#071f3d' }}><u>
                                                                        {data.xaxis}
                                                                        </u>
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#1f77b4' }}>
                                                                        {'Male'} : {this.state.zuwarlist[index].male.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#2bd1b8' }}>
                                                                        {'Female'} : {this.state.zuwarlist[index].female.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#f47560' }}>
                                                                        {'Child'} : {this.state.zuwarlist[index].child.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#ffb925' }}>
                                                                        {'OTN (One Time Niyaz)'} : {this.state.zuwarlist[index].otn.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        {'Total'} : {this.state.zuwarlist[index].total.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                </>
                                                            )}
                                                            label={d => d.id === 'top'?<tspan y={ 0 }>{d.data.total.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>:d.value.toString()
                                                             .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                            layers={["grid", "axes", "bars", "markers", BarLegend]}
                                                            labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                            legends={[
                                                                {
                                                                    dataFrom: 'keys',
                                                                    data: keys.map((id) => ({
                                                                        color: this.colors[id],
                                                                        id,
                                                                        label: id === "male" ? "Male ("+ (this.state.ZTotal.male === undefined ? 0 : this.state.ZTotal.male.toString()
                                                                        .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : 
                                                                               id === "female" ? "Female ("+ (this.state.ZTotal.female === undefined ? 0 : this.state.ZTotal.female.toString()
                                                                               .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : 
                                                                               id === "child" ? "Child ("+ (this.state.ZTotal.child === undefined ? 0 : this.state.ZTotal.child.toString()
                                                                               .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : "OTN ("+ (this.state.ZTotal.otn === undefined ? 0 : this.state.ZTotal.otn.toString()
                                                                               .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" 
                                                                      })),
                                                                      anchor: 'top',
                                                                      direction: 'row',
                                                                      justify: false,
                                                                      translateX: -70,
                                                                      translateY: -35,
                                                                      itemWidth: 75,
                                                                      itemHeight: 23,
                                                                      itemsSpacing: 70,
                                                                      symbolSize: 11,
                                                                      itemDirection: 'left-to-right'
                                                                }
                                                            ]}
                                                            animate={false}
                                                            motionStiffness={60}
                                                            motionDamping={15}
                                                            theme={{
                                                                fontSize: 14,
                                                               }}
                                                        />
                                                    </div>

                                                </div>
                                               }
                                                                    
                                                </div>
                                            </div>
                                            <div className="controllers d-flex justify-content-center mb-2 w-100 mt-2">
                                                <div className="pointer" onClick={() => this.NextHandler("P")}><i className="pi pi-arrow-circle-left"></i></div>
                                                <div className="">{this.state.dateRange}</div>
                                                <div className="pointer" onClick={() => this.NextHandler("N")}><i className="pi pi-arrow-circle-right"></i></div>
                                                
                                            </div>
                                            <div className="col-md-12 col-12">
                                                <div className="wrapper2">
                                                    
                                                <div
                                                className="graphList graphlist2"
                                                id="graph1"
                                                >
                                                <table className="table table-fixed">
                      <thead>
                          {this.state.zuwarlist.length > 0 ?
                        <tr>
                          <th scope="col">Mazar</th>
                          <th scope="col" style={{color: '#1f77b4'}}>Male {" ("+ this.state.ZTotal.male.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          <th scope="col" style={{color: '#2bd1b8'}}>Female {" ("+ this.state.ZTotal.female.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          <th scope="col" style={{color: '#f47560'}}>Child {" ("+ this.state.ZTotal.child.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          <th scope="col" style={{color: '#ffb925'}}>OTN {" ("+ this.state.ZTotal.otn.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          <th scope="col" style={{color: '#071f3d'}}>Total {" ("+ this.state.ZTotal.total.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                        </tr>
                        :null}
                      </thead>
                      {/* colors = { 'otn': '#ffb925', 'child': '#f47560', 'female': '#2bd1b8', 'male': '#1f77b4','top':'#ffffff00' } */}
                      <CustomScroll>
                      <tbody>
                      {this.state.zuwarlist.map(items => (
                        <tr>
                            <td title = {items.xaxis}>{items.xaxis}</td>
                            <td style={{color: '#1f77b4'}}>{items.male.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                            <td style={{color: '#2bd1b8'}}>{items.female.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                            <td style={{color: '#f47560'}}>{items.child.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                            <td style={{color: '#ffb925'}}>{items.otn.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                            <td style={{color: '#071f3d'}}>{items.total.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                         </tr>
                      ))}
                              </tbody>
                              </CustomScroll>
                      </table>
                                                </div>
                                                   
                                                </div>
                                            </div>
                                            </>
                                            :this.state.graphSelected === 'R' ?
                                            <>
                                            <div className="col-md-12 col-12 h-50">
                                                <div className="wrapper2 h-100">
                                                {/* <div className="controllers d-flex justify-content-around">
                                                    <div>
                                                        <span className="mr-5" onClick={() => this.NextHandler("P")}>&lt;</span>
                                                        <span className="prevSmall">{this.state.dateRange}</span>
                                                        <span className="ml-5" onClick={() => this.NextHandler("N")}>&gt;</span>
                                                        </div>
                                                    </div> */}
                                                <div className="row">
                                                        <div className="col-md-8 col-2"><h2>Occupancy</h2></div>
                                                        <div className="col text-right">
                                                        <button style={{cursor:'pointer'}} className="btn btnSmall btn-bordered" onClick={() => this.DrillDownCloseHandler()}>View Date-wise graph</button>
                                                        <button className="excelIcon ml-1" title="Download Excel" onClick={()=>this.exportExcelR()}></button>
                                                            </div>
                                                   </div>
                                                    {
                                                 this.state.selectedOptions.length <= 20 ?
                                                    <div className="chartWrap">

                                                    <div className="chartContainer">
                                                        <ResponsiveBar


                                                            data={this.state.roomlist}

                                                            keys={['roomOccupancy', 'roomAvailability','top']}
                                                            indexBy="xaxis"
                                                            margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                            innerPadding={1}
                                                            padding={0.25}
                                                            colors={this.getColorO}
                                                            borderRadius={2}
                                                            borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}
                                                            //enableGridY={false}
                                                            axisBottom={{
                                                                tickSize: 5,
                                                                tickPadding: 5,
                                                                tickRotation: this.state.GraphType === "" ? 0:-20,
                                                                legend: '',
                                                                legendPosition: 'middle',
                                                                legendOffset: 32,
                                                            }}
                                                            axisLeft={null}
                                                            
                                                            // onMouseEnter={(_data, event) => {
                                                            //     event.target.style.cursor = 'pointer';
                                                            // }}
                                                            //axisLeft={null}
                                                            labelSkipWidth={5}
                                                            labelSkipHeight={10}
                                                            tooltip={({ id, value, color, data, index }) => (
                                                                <>
                                                                <strong style={{ color: '#071f3d' }}><u>
                                                                        {data.xaxis}
                                                                        </u>
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#1f77b4' }}>
                                                                        {/* {id}: {value} */}
                                                                        {'Rooms Occupied'} : {this.state.roomlist[index].roomOccupancy.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        {'Total Rooms'} : {this.state.roomlist[index].roomTotal.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        -
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#2bd1b8' }}>
                                                                        {'Capacity Occupied'} : {this.state.roomlist[index].capacityOccupancy.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        {'Total Capacity'} : {this.state.roomlist[index].capacityTotal.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                </>
                                                            )}
                                                            label={d => d.id === 'top'?<tspan y={ 0 }>{d.data.roomTotal.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>:d.id ==='roomOccupancy' ? d.value.toString()
                                                             .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"):null}
                                                            layers={["grid", "axes", "bars", "markers", BarLegend]}
                                                            labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                            legends={[
                                                                {
                                                                    dataFrom: 'keys',
                                                                    data: keysO.map((id) => ({
                                                                        color: this.colorsO[id],
                                                                        id,
                                                                        label: id ==="roomOccupancy" ? "Rooms Occupied ("+ (this.state.RTotal.roomOccupancy === undefined ? 0 : this.state.RTotal.roomOccupancy.toString()
                                                                        .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" :  "Total Rooms ("+ (this.state.RTotal.roomTotal === undefined ? 0 : this.state.RTotal.roomTotal.toString()
                                                                        .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")"
                                                                      })),
                                                                      anchor: 'top',
                                                                      direction: 'row',
                                                                      justify: false,
                                                                      translateX: 9,
                                                                      translateY: -35,
                                                                      itemWidth: 75,
                                                                      itemHeight: 23,
                                                                      itemsSpacing: 110,
                                                                      symbolSize: 11,
                                                                      itemDirection: 'left-to-right'
                                                                }
                                                            ]}
                                                            animate={false}
                                                            motionStiffness={60}
                                                            motionDamping={15}
                                                            theme={{
                                                                fontSize: 14,
                                                               }}
                                                            />
                                                    </div>

                                                </div>

                                                :
                                                <div className="chartWrap scrolled">

                                                    <div className="chartContainer">
                                                        <ResponsiveBar


                                                            data={this.state.roomlist}

                                                            keys={['roomOccupancy', 'roomAvailability','top']}
                                                            indexBy="xaxis"
                                                            margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                            innerPadding={1}
                                                            padding={0.25}
                                                            colors={this.getColorO}
                                                            borderRadius={2}
                                                            borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}
                                                            //enableGridY={false}
                                                            axisBottom={{
                                                                tickSize: 5,
                                                                tickPadding: 5,
                                                                tickRotation: this.state.GraphType === "" ? 0:-20,
                                                                legend: '',
                                                                legendPosition: 'middle',
                                                                legendOffset: 32,
                                                            }}
                                                            axisLeft={null}
                                                            
                                                            // onMouseEnter={(_data, event) => {
                                                            //     event.target.style.cursor = 'pointer';
                                                            // }}
                                                            //axisLeft={null}
                                                            labelSkipWidth={5}
                                                            labelSkipHeight={10}
                                                            tooltip={({ id, value, color, data, index }) => (
                                                                <>
                                                                <strong style={{ color: '#071f3d' }}><u>
                                                                        {data.xaxis}
                                                                        </u>
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#1f77b4' }}>
                                                                        {/* {id}: {value} */}
                                                                        {'Rooms Occupied'} : {this.state.roomlist[index].roomOccupancy.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        {'Total Rooms'} : {this.state.roomlist[index].roomTotal.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        -
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#2bd1b8' }}>
                                                                        {'Capacity Occupied'} : {this.state.roomlist[index].capacityOccupancy.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        {'Total Capacity'} : {this.state.roomlist[index].capacityTotal.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                </>
                                                            )}
                                                            label={d => d.id === 'top'?<tspan y={ 0 }>{d.data.roomTotal.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>:d.id ==='roomOccupancy' ? d.value.toString()
                                                             .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"):null}
                                                            layers={["grid", "axes", "bars", "markers", BarLegend]}
                                                            labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                            legends={[
                                                                {
                                                                    dataFrom: 'keys',
                                                                    data: keysO.map((id) => ({
                                                                        color: this.colorsO[id],
                                                                        id,
                                                                        label: id ==="roomOccupancy" ? "Rooms Occupied ("+ (this.state.RTotal.roomOccupancy === undefined ? 0 : this.state.RTotal.roomOccupancy.toString()
                                                                        .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" :  "Total Rooms ("+ (this.state.RTotal.roomTotal === undefined ? 0 : this.state.RTotal.roomTotal.toString()
                                                                        .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")"
                                                                      })),
                                                                    anchor: 'top',
                                                                    direction: 'row',
                                                                    justify: false,
                                                                    translateX: -70,
                                                                    translateY: -35,
                                                                    itemWidth: 75,
                                                                    itemHeight: 23,
                                                                    itemsSpacing: 110,
                                                                    symbolSize: 11,
                                                                    itemDirection: 'left-to-right'
                                                                }
                                                            ]}
                                                            animate={false}
                                                            motionStiffness={60}
                                                            motionDamping={15}
                                                            theme={{
                                                                fontSize: 14,
                                                               }}
                                                            />
                                                    </div>

                                                </div>
                                               }
                                                                    
                                                </div>
                                            </div>
                                            <div className="controllers d-flex justify-content-center mb-2 w-100 mt-2">
                                                <div className="pointer" onClick={() => this.NextHandler("P")}><i className="pi pi-arrow-circle-left"></i></div>
                                                <div className="">{this.state.dateRange}</div>
                                                <div className="pointer" onClick={() => this.NextHandler("N")}><i className="pi pi-arrow-circle-right"></i></div>
                                                
                                            </div>
                                            <div className="col-md-12 col-12">
                                                <div className="wrapper2">
                                                    
                                                <div
                                                className="graphList graphlist2"
                                                id="graph1"
                                                >
                                                <table className="table table-fixed">
                    {this.state.roomlist.length > 0 ?
                    <thead>
                        <tr>
                          <th scope="col">Mazar</th>
                          <th scope="col" style={{color: '#1f77b4'}}>Rooms Occupied {" ("+ this.state.RTotal.roomOccupancy.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          <th scope="col" style={{color: '#071f3d'}}>Total Rooms {" ("+ this.state.RTotal.roomTotal.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          <th scope="col" style={{color: '#2bd1b8'}}>Capacity Occupied {" ("+ this.state.RTotal.capacityOccupancy.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          <th scope="col" style={{color: '#071f3d'}}>Total Capacity {" ("+ this.state.RTotal.capacityTotal.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          
                        </tr>
                      </thead>
                    : null}
                      {/* colors = { 'otn': '#ffb925', 'child': '#f47560', 'female': '#2bd1b8', 'male': '#1f77b4','top':'#ffffff00' } */}
                      <CustomScroll>
                      <tbody>
                      {this.state.roomlist.map(items => (
                        <tr>
                            <td title = {items.xaxis}>{items.xaxis}</td>
                            <td style={{color: '#1f77b4'}}>{items.roomOccupancy.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                            <td style={{color: '#071f3d'}}>{items.roomTotal.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                            <td style={{color: '#2bd1b8'}}>{items.capacityOccupancy.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                            <td style={{color: '#071f3d'}}>{items.capacityTotal.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                            
                         </tr>
                      ))}
                              </tbody>
                              </CustomScroll>
                      </table>
                                                </div>
                                                   
                                                </div>
                                            </div>
                                            </>
                                            :this.state.graphSelected === 'A' ?
                                            <>
                                            <div className="col-md-12 col-12 h-50">
                                                <div className="wrapper2 h-100">
                                                {/* <div className="controllers d-flex justify-content-around">
                                                    <div>
                                                        <span className="mr-5" onClick={() => this.NextHandler("P")}>&lt;</span>
                                                        <span className="prevSmall">{this.state.dateRange}</span>
                                                        <span className="ml-5" onClick={() => this.NextHandler("N")}>&gt;</span>
                                                        </div>
                                                    </div> */}
                                                <div className="row">
                                                        <div className="col-md-8 col-2"><h2>Amount {" ("+(this.state.ATotal.amount === undefined ? 0 : this.state.ATotal.amount.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,"))+ ")"}</h2></div>
                                                       <div className="col text-right">
                                                        <button style={{cursor:'pointer'}} className="btn btnSmall btn-bordered" onClick={() => this.DrillDownCloseHandler()}>View Date-wise graph</button>
                                                        <button className="excelIcon ml-1" title="Download Excel" onClick={()=>this.exportExcelA()}></button>
                                                            </div>

                                                        
                                                    </div>
                                                    {
                                                 this.state.selectedOptions.length <= 20 ?
                                                    <div className="chartWrap">

                                                    <div className="chartContainer">
                                                        <ResponsiveBar


                                                            data={this.state.accountlist}

                                                            keys={['amount','top']}
                                                            indexBy="xaxis"
                                                            margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                            innerPadding={1}
                                                            padding={0.25}
                                                            colors={this.getColor}
                                                            borderRadius={2}
                                                            borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}
                                                            //enableGridY={false}
                                                            axisBottom={{
                                                                tickSize: 5,
                                                                tickPadding: 5,
                                                                tickRotation: this.state.GraphType === "" ? 0:-20,
                                                                legend: '',
                                                                legendPosition: 'middle',
                                                                legendOffset: 32,
                                                            }}
                                                            axisLeft={null}
                                                            
                                                            // onMouseEnter={(_data, event) => {
                                                            //     event.target.style.cursor = 'pointer';
                                                            // }}
                                                            //axisLeft={null}
                                                            labelSkipWidth={5}
                                                            labelSkipHeight={10}
                                                            tooltip={({ id, value, color, data, index }) => (
                                                                <>
                                                                <strong style={{ color: '#071f3d' }}><u>
                                                                        {data.xaxis}
                                                                        </u>
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#1f77b4' }}>
                                                                        {/* {id}: {value} */}
                                                                        {'Amount'} : {this.state.accountlist[index].amount.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                </>
                                                            )}
                                                            label={d => d.id === 'top'?<tspan y={ 0 }>{d.data.amount.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>:null}
                                                            layers={["grid", "axes", "bars", "markers"]}
                                                            labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                            legends={[
                                                                {
                                                                    dataFrom: 'keys',
                                                                    // data: keys.map((id) => ({
                                                                    //     color: this.colors[id],
                                                                    //     id,
                                                                    //     label: id === "male" ? "Male ("+ (this.state.ZTotal.male === undefined ? 0 : this.state.ZTotal.male.toString()
                                                                    //     .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : 
                                                                    //            id === "female" ? "Female ("+ (this.state.ZTotal.female === undefined ? 0 : this.state.ZTotal.female.toString()
                                                                    //            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : 
                                                                    //            id === "child" ? "Child ("+ (this.state.ZTotal.child === undefined ? 0 : this.state.ZTotal.child.toString()
                                                                    //            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : "OTN ("+ (this.state.ZTotal.otn === undefined ? 0 : this.state.ZTotal.otn.toString()
                                                                    //            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" 
                                                                    //   })),
                                                                    anchor: 'top',
                                                                    direction: 'row',
                                                                    justify: false,
                                                                    translateX: 9,
                                                                    translateY: -35,
                                                                    itemWidth: 75,
                                                                    itemHeight: 23,
                                                                    itemsSpacing: 70,
                                                                    symbolSize: 11,
                                                                    itemDirection: 'left-to-right'
                                                                }
                                                            ]}
                                                            animate={false}
                                                            motionStiffness={60}
                                                            motionDamping={15}
                                                            theme={{
                                                                fontSize: 14,
                                                               }}
                                                            />
                                                    </div>

                                                </div>

                                                :
                                                <div className="chartWrap scrolled">

                                                    <div className="chartContainer">
                                                        <ResponsiveBar


                                                            data={this.state.accountlist}

                                                            keys={['amount','top']}
                                                            indexBy="xaxis"
                                                            margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                            innerPadding={1}
                                                            padding={0.25}
                                                            colors={this.getColor}
                                                            borderRadius={2}
                                                            borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}
                                                            //enableGridY={false}
                                                            axisBottom={{
                                                                tickSize: 5,
                                                                tickPadding: 5,
                                                                tickRotation: this.state.GraphType === "" ? 0:-20,
                                                                legend: '',
                                                                legendPosition: 'middle',
                                                                legendOffset: 32,
                                                            }}
                                                            axisLeft={null}
                                                            
                                                            // onMouseEnter={(_data, event) => {
                                                            //     event.target.style.cursor = 'pointer';
                                                            // }}
                                                            //axisLeft={null}
                                                            labelSkipWidth={5}
                                                            labelSkipHeight={10}
                                                            tooltip={({ id, value, color, data, index }) => (
                                                                <>
                                                                <strong style={{ color: '#071f3d' }}><u>
                                                                        {data.xaxis}
                                                                        </u>
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#1f77b4' }}>
                                                                        {/* {id}: {value} */}
                                                                        {'Amount'} : {this.state.accountlist[index].amount.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                </>
                                                            )}
                                                            label={d => d.id === 'top'?<tspan y={ 0 }>{d.data.amount.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>:null}
                                                            layers={["grid", "axes", "bars", "markers"]}
                                                            labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                            legends={[
                                                                {
                                                                    dataFrom: 'keys',
                                                                    // data: keys.map((id) => ({
                                                                    //     color: this.colors[id],
                                                                    //     id,
                                                                    //     label: id === "male" ? "Male ("+ (this.state.ZTotal.male === undefined ? 0 : this.state.ZTotal.male.toString()
                                                                    //     .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : 
                                                                    //            id === "female" ? "Female ("+ (this.state.ZTotal.female === undefined ? 0 : this.state.ZTotal.female.toString()
                                                                    //            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : 
                                                                    //            id === "child" ? "Child ("+ (this.state.ZTotal.child === undefined ? 0 : this.state.ZTotal.child.toString()
                                                                    //            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : "OTN ("+ (this.state.ZTotal.otn === undefined ? 0 : this.state.ZTotal.otn.toString()
                                                                    //            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" 
                                                                    //   })),
                                                                    anchor: 'top',
                                                                    direction: 'row',
                                                                    justify: false,
                                                                    translateX: -70,
                                                                    translateY: -35,
                                                                    itemWidth: 75,
                                                                    itemHeight: 23,
                                                                    itemsSpacing: 70,
                                                                    symbolSize: 11,
                                                                    itemDirection: 'left-to-right'
                                                                }
                                                            ]}
                                                            animate={false}
                                                            motionStiffness={60}
                                                            motionDamping={15}
                                                            theme={{
                                                                fontSize: 14,
                                                               }}
                                                            />
                                                    </div>

                                                </div>
                                               }
                                                                    
                                                </div>
                                            </div>
                                            <div className="controllers d-flex justify-content-center mb-2 w-100 mt-2">
                                                <div className="pointer" onClick={() => this.NextHandler("P")}><i className="pi pi-arrow-circle-left"></i></div>
                                                <div className="">{this.state.dateRange}</div>
                                                <div className="pointer" onClick={() => this.NextHandler("N")}><i className="pi pi-arrow-circle-right"></i></div>
                                                
                                            </div>
                                            <div className="col-md-12 col-12">
                                                <div className="wrapper2">
                                                    
                                                <div
                                                className="graphList graphlist2"
                                                id="graph1"
                                                >
                                                <table className="table table-fixed">
                      <thead>
                          {this.state.accountlist.length > 0 ?
                        <tr>
                        <th scope="col">Mazar</th>
                        <th scope="col" style={{color: '#071f3d'}}>Amount {" ("+ this.state.ATotal.amount.toString()
                                    .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                        
                      </tr>
                        :null}
                      </thead>
                      {/* colors = { 'otn': '#ffb925', 'child': '#f47560', 'female': '#2bd1b8', 'male': '#1f77b4','top':'#ffffff00' } */}
                      <CustomScroll>
                      <tbody>
                      {this.state.accountlist.map(items => (
                        <tr>
                            <td title = {items.xaxis}>{items.xaxis}</td>
                            <td style={{color: '#1f77b4'}}>{items.amount.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</td>
                        </tr>
                      ))}
                              </tbody>
                              </CustomScroll>
                      </table>
                                                </div>
                                                   
                                                </div>
                                            </div>
                                            </>
                                            :this.state.graphSelected === 'T' ?
                                            <>
                                            <div className="col-md-12 col-12 h-50">
                                                <div className="wrapper2 h-100">
                                                {/* <div className="controllers d-flex justify-content-around">
                                                    <div>
                                                        <span className="mr-5" onClick={() => this.NextHandler("P")}>&lt;</span>
                                                        <span className="prevSmall">{this.state.dateRange}</span>
                                                        <span className="ml-5" onClick={() => this.NextHandler("N")}>&gt;</span>
                                                        </div>
                                                    </div> */}
                                                <div className="row">
                                                        <div className="col-md-8 col-2"><h2>Thal Count</h2></div>
                                                        <div className="col text-right">
                                                        <button style={{cursor:'pointer'}} className="btn btnSmall btn-bordered" onClick={() => this.DrillDownCloseHandler()}>View Date-wise graph</button>
                                                        <button className="excelIcon ml-1" title="Download Excel" onClick={()=>this.exportExcelT()}></button>
                                                            </div>
                                                       
                                                    </div>
                                                    {
                                                 this.state.selectedOptions.length <= 20 ?
                                                    <div className="chartWrap">

                                                    <div className="chartContainer">
                                                        <ResponsiveBar


                                                            data={this.state.thallist}
                                                            groupMode="grouped"
                                                            keys={['actualThalT', 'estimatedThalT']}
                                                            indexBy="xaxis"
                                                            margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                            innerPadding={1}
                                                            padding={0.25}
                                                            colors={this.getColor}
                                                            borderRadius={2}
                                                            borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}
                                                            //enableGridY={false}
                                                            axisBottom={{
                                                                tickSize: 5,
                                                                tickPadding: 5,
                                                                tickRotation: this.state.GraphType === "" ? 0:-20,
                                                                legend: '',
                                                                legendPosition: 'middle',
                                                                legendOffset: 32,
                                                            }}
                                                            axisLeft={null}
                                                            
                                                            // onMouseEnter={(_data, event) => {
                                                            //     event.target.style.cursor = 'pointer';
                                                            // }}
                                                            //axisLeft={null}
                                                            labelSkipWidth={5}
                                                            labelSkipHeight={10}
                                                            tooltip={({ id, value, color, data, index }) => (
                                                                <>
                                                                <strong style={{ color: '#071f3d' }}><u>
                                                                        {data.xaxis}
                                                                        </u>
                                                                    </strong>
                                                                    <br />
                                                                {id === 'actualThalT' ?
                                                                <>
                                                                    <strong style={{ color: '#1f77b4' }}>
                                                                        {/* {id}: {value} */}
                                                                        {'Breakfast'} : {this.state.thallist[index].actualThalB.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#2bd1b8' }}>
                                                                        {'Lunch'} : {this.state.thallist[index].actualThalL.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#f47560' }}>
                                                                        {'Dinner'} : {this.state.thallist[index].actualThalD.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        {'Actual Thal Total'} : {this.state.thallist[index].actualThalT.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    </>
                                                               :<>
                                                                <strong style={{ color: '#1f77b4' }}>
                                                                    {/* {id}: {value} */}
                                                                    {'Breakfast'} : {this.state.thallist[index].estimatedThalB.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                </strong>
                                                                <br />
                                                                <strong style={{ color: '#2bd1b8' }}>
                                                                    {'Lunch'} : {this.state.thallist[index].estimatedThalL.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                </strong>
                                                                <br />
                                                                <strong style={{ color: '#f47560' }}>
                                                                    {'Dinner'} : {this.state.thallist[index].estimatedThalD.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                </strong>
                                                                <br />
                                                                <strong style={{ color: '#071f3d' }}>
                                                                    {'Estimated Thal Total'} : {this.state.thallist[index].estimatedThalT.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                </strong>
                                                                <br />
                                                                </> }
                                                                </>
                                                            )}
                                                            label={d => d.id === 'top'?<tspan y={ 0 }>{d.value.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>:<tspan y={ -10 }>{d.value.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>}
                                                             layers={["grid", "axes", "bars", "markers", BarLegend]}
                                                             labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                             legends={[
                                                                 {
                                                                     dataFrom: 'keys',
                                                                     data: keysT.map((id) => ({
                                                                         color: this.colors[id],
                                                                         id,
                                                                         label: id === "actualThalT" ? "Actual Thal ("+ (this.state.TTotal.actualThalT === undefined ? 0 : this.state.TTotal.actualThalT.toString()
                                                                         .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : 
                                                                                "Estimated Thal ("+ (this.state.TTotal.estimatedThalT === undefined ? 0 : this.state.TTotal.estimatedThalT.toString()
                                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" 
                                                                       })),
                                                                     anchor: 'top',
                                                                     direction: 'row',
                                                                     justify: false,
                                                                     translateX: 9,
                                                                     translateY: -35,
                                                                     itemWidth: 75,
                                                                     itemHeight: 23,
                                                                     itemsSpacing: 90,
                                                                     symbolSize: 11,
                                                                     itemDirection: 'left-to-right'
                                                                 }
                                                             ]}
                                                            animate={false}
                                                            motionStiffness={60}
                                                            motionDamping={15}
                                                            theme={{
                                                                fontSize: 14,
                                                               }}
                                                            />
                                                    </div>

                                                </div>

                                                :
                                                <div className="chartWrap scrolled">

                                                    <div className="chartContainer">
                                                        <ResponsiveBar


                                                            data={this.state.thallist}
                                                            groupMode="grouped"
                                                            keys={['actualThalT', 'estimatedThalT']}
                                                            indexBy="xaxis"
                                                            margin={{ top: 30, right: 10, bottom: 40, left: 30 }}
                                                            innerPadding={1}
                                                            padding={0.25}
                                                            colors={this.getColor}
                                                            borderRadius={2}
                                                            borderColor={{ from: 'color', modifiers: [['darker', '1.8']] }}
                                                            //enableGridY={false}
                                                            axisBottom={{
                                                                tickSize: 5,
                                                                tickPadding: 5,
                                                                tickRotation: this.state.GraphType === "" ? 0:-20,
                                                                legend: '',
                                                                legendPosition: 'middle',
                                                                legendOffset: 32,
                                                            }}
                                                            axisLeft={null}
                                                            
                                                            // onMouseEnter={(_data, event) => {
                                                            //     event.target.style.cursor = 'pointer';
                                                            // }}
                                                            //axisLeft={null}
                                                            labelSkipWidth={5}
                                                            labelSkipHeight={10}
                                                            tooltip={({ id, value, color, data, index }) => (
                                                                <>
                                                                <strong style={{ color: '#071f3d' }}><u>
                                                                        {data.xaxis}
                                                                        </u>
                                                                    </strong>
                                                                    <br />
                                                                {id === 'actualThalT' ?
                                                                <>
                                                                    <strong style={{ color: '#1f77b4' }}>
                                                                        {/* {id}: {value} */}
                                                                        {'Breakfast'} : {this.state.thallist[index].actualThalB.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#2bd1b8' }}>
                                                                        {'Lunch'} : {this.state.thallist[index].actualThalL.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#f47560' }}>
                                                                        {'Dinner'} : {this.state.thallist[index].actualThalD.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    <strong style={{ color: '#071f3d' }}>
                                                                        {'Actual Thal Total'} : {this.state.thallist[index].actualThalT.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                    </strong>
                                                                    <br />
                                                                    </>
                                                               :<>
                                                                <strong style={{ color: '#1f77b4' }}>
                                                                    {/* {id}: {value} */}
                                                                    {'Breakfast'} : {this.state.thallist[index].estimatedThalB.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                </strong>
                                                                <br />
                                                                <strong style={{ color: '#2bd1b8' }}>
                                                                    {'Lunch'} : {this.state.thallist[index].estimatedThalL.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                </strong>
                                                                <br />
                                                                <strong style={{ color: '#f47560' }}>
                                                                    {'Dinner'} : {this.state.thallist[index].estimatedThalD.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                </strong>
                                                                <br />
                                                                <strong style={{ color: '#071f3d' }}>
                                                                    {'Estimated Thal Total'} : {this.state.thallist[index].estimatedThalT.toString()
                                                            .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}
                                                                </strong>
                                                                <br />
                                                                </> }
                                                                </>
                                                            )}
                                                             label={d => d.id === 'top'?<tspan y={ 0 }>{d.value.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>:<tspan y={ -10 }>{d.value.toString()
                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")}</tspan>}
                                                             layers={["grid", "axes", "bars", "markers", BarLegend]}
                                                             labelTextColor="black"//{{ from: 'color', modifiers: [ [ 'darker', '1.4' ] ] }}
                                                             legends={[
                                                                 {
                                                                     dataFrom: 'keys',
                                                                     data: keysT.map((id) => ({
                                                                         color: this.colors[id],
                                                                         id,
                                                                         label: id === "actualThalT" ? "Actual Thal ("+ (this.state.TTotal.actualThalT === undefined ? 0 : this.state.TTotal.actualThalT.toString()
                                                                         .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" : 
                                                                                "Estimated Thal ("+ (this.state.TTotal.estimatedThalT === undefined ? 0 : this.state.TTotal.estimatedThalT.toString()
                                                                                .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")) +")" 
                                                                       })),
                                                                     anchor: 'top',
                                                                     direction: 'row',
                                                                     justify: false,
                                                                     translateX: -70,
                                                                     translateY: -35,
                                                                     itemWidth: 75,
                                                                     itemHeight: 23,
                                                                     itemsSpacing: 90,
                                                                     symbolSize: 11,
                                                                     itemDirection: 'left-to-right'
                                                                 }
                                                             ]}
                                                            animate={false}
                                                            motionStiffness={60}
                                                            motionDamping={15}
                                                            theme={{
                                                                fontSize: 14,
                                                               }}
                                                            />
                                                    </div>

                                                </div>
                                               }
                                                                    
                                                </div>
                                            </div>
                                            <div className="controllers d-flex justify-content-center mb-2 w-100 mt-2">
                                                <div className="pointer" onClick={() => this.NextHandler("P")}><i className="pi pi-arrow-circle-left"></i></div>
                                                <div className="">{this.state.dateRange}</div>
                                                <div className="pointer" onClick={() => this.NextHandler("N")}><i className="pi pi-arrow-circle-right"></i></div>
                                                
                                            </div>
                                            <div className="col-md-12 col-12">
                                                <div className="wrapper2">
                                                    
                                                <div
                                                className="graphList graphlist2"
                                                id="graph1"
                                                >
                                                <table className="table table-fixed">
                      <thead>
                          {this.state.thallist.length > 0 ?
                        <tr>
                        <th scope="col">Mazar</th>
                          <th scope="col" style={{color: '#1f77b4'}}>Actual Thal {" ("+ this.state.TTotal.actualThalT.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          <th scope="col" style={{color: '#2bd1b8'}}>Estimated Thal {" ("+ this.state.TTotal.estimatedThalT.toString()
                                      .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,") + ")"}</th>
                          
                        </tr>
                        :null}
                      </thead>
                      {/* colors = { 'otn': '#ffb925', 'child': '#f47560', 'female': '#2bd1b8', 'male': '#1f77b4','top':'#ffffff00' } */}
                      <CustomScroll>
                      <tbody>
                      {this.state.thallist.map(items => (
                        <tr>
                            <td title = {items.xaxis}>{items.xaxis}</td>
                            <td style={{color: '#1f77b4'}}>{items.actualThalT.toString()
                                  .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")} <span style={{color:'#f47560'}}>(B-{items.actualThalB}, L-{items.actualThalL}, D-{items.actualThalD})</span></td>
                            <td style={{color: '#2bd1b8'}}>{items.estimatedThalT.toString()
                                    .replace(/(\d)(?=(\d\d)+\d$)/g, "$1,")} <span style={{color:'#f47560'}}>(B-{items.estimatedThalB}, L-{items.estimatedThalL}, D-{items.estimatedThalD})</span></td>
                       
                           
                         </tr>
                      ))}
                              </tbody>
                              </CustomScroll>
                      </table>
                                                </div>
                                                   
                                                </div>
                                            </div>
                                            </>
                                            :null}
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
