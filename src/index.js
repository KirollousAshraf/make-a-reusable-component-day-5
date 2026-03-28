// import React, { useState } from "react";
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// import StarRating from "./StarRating";
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />{" "}
  </React.StrictMode>,
);

// function Test() {
//   const [movieRating, setMovieRating] = useState(0);
//   return (
//     <div>
//       <StarRating maxRating={10} color="red" onMovieRating={setMovieRating} />
//       <p>this movie have {movieRating} stars</p>
//     </div>
//   );
// }

// root.render(
//   <React.StrictMode>
//     <App />

//     {/* <StarRating maxRating={5} /> */}
//     {/* <StarRating
//       maxRating={5}
//       color="red"
//       size={100}
//       className="test"
//       defaultRating={1}
//     /> */}
//     {/* <Test /> */}
//   </React.StrictMode>,
// );
