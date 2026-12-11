import React, { lazy, Suspense, Component } from "react";
import { Route, Switch, withRouter, Redirect } from "react-router-dom";
import { connect } from "react-redux";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import Layout from "./hoc/Layout/Layout";
import Logout from "./containers/Auth/Logout/Logout";
import Aux1 from "./hoc/Aux1/Aux1";
import * as actions from "./store/actions/index";
import CacheBuster from "./CacheBuster";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = lazy(() => import("./components/Home/Home"));
const KhidmatGuzar = lazy(
  () => import("./components/KhidmatGuzar/KhidmatGuzar"),
);
const Auth = lazy(() => import("./containers/Auth/Auth"));
const Admin = lazy(() => import("./components/Admin/Admin"));
const Reports = lazy(() => import("./components/Reports/Reports"));
const Signature = lazy(() => import("./components/Signature/Signature"));
const ManageUser = lazy(() => import("./components/ManageUser/ManageUser"));

const semverGreaterThan = (versionA, versionB) => {
  const versionsA = versionA.split(".");
  const versionsB = versionB.split(".");

  while (versionsA.length || versionsB.length) {
    const a = Number(versionsA.shift());
    const b = Number(versionsB.shift());

    if (a === b) continue;

    return a > b || isNaN(b);
  }

  return false;
};

class App extends Component {
  componentDidMount() {
    this.props.onTryAutoSignup();
  }

  render() {
    let routes = (
      <Suspense
        fallback={
          <div className="loader h-100">
            <div className="d-flex justify-content-center align-items-center h-100">
              <div className="spinner-border" role="status">
                <span className="sr-only">Loading...</span>
              </div>
            </div>
          </div>
        }
      >
        <Switch>
      <Route path="/auth" component={Auth} />
      <Route path="/" exact component={Auth} />
      <Redirect to="/" />
    </Switch>
  </Suspense>
);

if (this.props.isAuthenticated) {
  routes = (
    <Suspense
      fallback={
        <div className="loader h-100">
          <div className="d-flex justify-content-center align-items-center h-100">
            <div className="spinner-border" role="status">
              <span className="sr-only">Loading...</span>
            </div>
          </div>
        </div>
      }
    >
        <Switch>
          <Redirect exact from="/" to="/home" />
          <Route exact path="/home" component={Home} />
          <Route exact path="/KhidmatGuzar" component={KhidmatGuzar} />
         
          <Route exact path="/admin" render={() => {
              const roles = JSON.parse(localStorage.getItem("role") || "[]");

              return roles.some((r) => r.roleName === "Admin") ? (
                <Admin />
              ) : (
                <Redirect to="/invalid-page" />
              );
            }}
          />

          <Route exact path="/reports" render={() => {
              const roles = JSON.parse(localStorage.getItem("role") || "[]");

              return roles.some((r) => r.roleName === "Admin") ? (
                <Reports />
              ) : (
                <Redirect to="/invalid-page" />
              );
            }}
          />{" "}

          <Route exact path="/logout" component={Logout} />
          <Route path="/signature" component={Signature} />
          
          <Route exact path="/manageuser" render={() => {
              const roles = JSON.parse(localStorage.getItem("role") || "[]");

              return roles.some((r) => r.roleName === "Admin") ? (
                <ManageUser />
              ) : (
                <Redirect to="/invalid-page" />
              );
            }}
          />

          <Route
            path="*"
            render={() => (
              <article className="p-5">
                <h1 className="text-danger">404 - Page Not Found</h1>
                <h4>The page you requested does not exist.</h4>
              </article>
            )}
          />
        </Switch>
      </Suspense>
    );
}

    return (
      <Aux1>
        <CacheBuster>
          {() => {
            fetch(`/meta.json?${new Date().getTime()}`, {
              cache: "no-cache",
            })
              .then((response) => response.json())
              .then((meta) => {
                const latestVersion = meta.version;
                const currentVersion = global.appVersion;

                global.metaVersion = latestVersion;

                if (latestVersion !== currentVersion) {
                  const shouldForceRefresh = semverGreaterThan(
                    latestVersion,
                    currentVersion,
                  );

                  if (shouldForceRefresh) {
                    if (window.caches !== undefined) {
                      caches.keys().then(async (names) => {
                        await Promise.all(
                          names.map((name) => caches.delete(name)),
                        );
                      });
                    }

                    localStorage.clear();
                    window.location.reload(true);
                  }
                }
              });

            return (
              <>
                <Layout>{routes}</Layout>

                <ToastContainer
                  position="top-right"
                  autoClose={3000}
                  hideProgressBar={false}
                  newestOnTop
                  closeOnClick
                  pauseOnHover
                />
              </>
            );
          }}
        </CacheBuster>
      </Aux1>
    );
  }
}

const mapStateToProps = (state) => ({
  isAuthenticated: state.auth.token !== null,
});

const mapDispatchToProps = (dispatch) => ({
  onTryAutoSignup: () => dispatch(actions.authCheckState()),
});

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(App));
