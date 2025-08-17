import React, { useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
// here previously, there was a function called withRouter which used to help with these kinds of situations

const Navbar = (props) => {
  // console.log(props);

  // setTimeout(() => {
  //   props.history.push("/about");
  // }, 2000); // the history property has been removed from the react v6

  // you can use this instead
  // const navigate = useNavigate();

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     navigate("/about");
  //   }, 2000);
  //   return () => clearTimeout(timer);
  // }, [navigate]);

  return (
    <nav className="ui raised very padded segment">
      <a className="ui teal inverted segment">Gloria</a>
      <div className="ui right floated header">
        <button className="ui button">
          <Link to="/">Home</Link>
        </button>
        <button className="ui button">
          <NavLink to="/about">About</NavLink>
        </button>
        <button className="ui button">
          <NavLink to="/contact">Contact</NavLink>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
