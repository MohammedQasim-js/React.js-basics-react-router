import { type } from "@testing-library/user-event/dist/type";
import axios from "axios";
import { data } from "react-router-dom";

export const deleteCard = (id) => {
  return {
    type: "DELETE_CARD",
    id,
  };
};

export const fetchUsers = () => {
  return (dispatch) => {
    axios.get("https://jsonplaceholder.typicode.com/users").then(({ data }) => {
      dispatch({ type: "FETCH_USERS", payload: data });
    });
  };
};
