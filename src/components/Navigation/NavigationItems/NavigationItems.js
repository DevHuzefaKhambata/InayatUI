// import React, { Component } from "react";
// import NavigationItem from "./NavigationItem/NavigationItem";

// class NavigationItems extends Component {
//   render() {
//     return (
//       <div>
//         <NavigationItem link="/" exact>
//           Home
//         </NavigationItem>

//         <NavigationItem link="/user">User</NavigationItem>

//         <NavigationItem link="/admin">Admin</NavigationItem>

//         <NavigationItem link="/reports">Reports</NavigationItem>

//         <NavigationItem link="/manageuser">Manage Users</NavigationItem>

//         <NavigationItem link="/signature">Upload Signatures</NavigationItem>
//       </div>
//     );
//   }
// }

// export default NavigationItems;
import React, { Component } from "react";
import withErrorHandler from "../../../hoc/withErrorHandler/withErrorHandler";
import Spinner from "../../UI/Spinner/Spinner";
import axios from "../../../axios-api";
import NavigationItem from "./NavigationItem/NavigationItem";

class navigationItems extends Component {
  state = {
    Navigation: [],
    loading: true,
  };
  componentDidMount() {
    const config = {
      headers: { Authorization: `Bearer ${localStorage.token}` },
    };

    axios
      .get("/Navigation/GetLinkAccess", config)
      .then((res) => {
        const fetchedNavigationList = [];
        for (let key in res.data.links) {
          if (res.data.links[key].visibleOnSwitchBoard === true) {
            fetchedNavigationList.push({
              ...res.data.links[key],
              id: key,
              url: res.data.links[key].url,
              displayName: res.data.links[key].displayName,
            });
          }
        }
        this.setState({ loading: false, Navigation: fetchedNavigationList });
      })
      .catch((err) => {
        this.setState({ loading: false });
      });
  }
  render() {
    let Navigation = <Spinner />;
    if (!this.state.loading) {
      Navigation = this.state.Navigation.map((Navigation) => (
        <NavigationItem link={Navigation.url} exact>
          {Navigation.displayName}
        </NavigationItem>
      ));
    }
    return <div>{Navigation}</div>;
  }
}
export default withErrorHandler(navigationItems, axios);