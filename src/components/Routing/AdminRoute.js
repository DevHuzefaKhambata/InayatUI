// import React, { Component } from "react";
// import { Route } from "react-router-dom";
// import axios from "../../axios-api";

// class AdminRoute extends Component {
//   state = {
//     checked: false,
//     authorized: false,
//   };

//   componentDidMount() {
//     const config = {
//       headers: { Authorization: `Bearer ${localStorage.token}` },
//     };

//     axios
//       .get("/Project/checkadminaccess", config)
//       .then(() => {
//         this.setState({ checked: true, authorized: true });
//       })
//       .catch(() => {
//         this.setState({ checked: true, authorized: false });
//       });
//   }

//   render() {
//     const { component: RenderComponent, ...rest } = this.props;
//     const { checked, authorized } = this.state;

//     return (
//       <Route
//         {...rest}
//         render={(props) => {
//           if (!checked) {
//             return null;
//           }

//           return authorized ? (
//             <RenderComponent {...props} />
//           ) : (
//             <article className="p-5">
//               <h1 className="text-danger">404 - Page Not Found</h1>
//               <h4>The page you requested does not exist.</h4>
//             </article>
//           );
//         }}
//       />
//     );
//   }
// }

// export default AdminRoute;