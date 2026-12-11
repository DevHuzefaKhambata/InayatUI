import React from "react";

const Toaster = (props) => (
  // <div className="toasterContainer">
  //       <div className="d-flex w-100 align-items-end justify-content-end">
  //         <div className="toast mr-2 animated-growing" role="alert">
  //           <div className="toast-body">
  //            {props.ErrorMessage}
  //           </div>
  //         </div>
  //       </div>
  //     </div>

  
  <div>
    <div className="w-100 align-items-end justify-content-end">
      <div>
        <div className="toast-body">{props.children}</div>
      </div>
    </div>
  </div>
);

export default Toaster;
