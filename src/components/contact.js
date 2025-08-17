import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "./modal";

const Contact = (props) => {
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
    <div>
      <Modal />
      <div
        className="ui raised very padded text container segment"
        style={{ marginTop: "80px" }}
      >
        <Link to="/eren" className="ui header">
          Eren
        </Link>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
          voluptatibus, dolores repudiandae ipsam, dicta veniam animi modi esse,
          optio odit maxime error deserunt mollitia earum quisquam ad explicabo
          maiores magnam!
        </p>
      </div>
      <div
        className="ui raised very padded text container segment"
        style={{ marginTop: "80px" }}
      >
        <Link to="/mikasa" className="ui header">
          Mikasa
        </Link>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
          voluptatibus, dolores repudiandae ipsam, dicta veniam animi modi esse,
          optio odit maxime error deserunt mollitia earum quisquam ad explicabo
          maiores magnam!
        </p>
      </div>
    </div>
  );
};

export default Contact;
