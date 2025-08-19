import { act } from "react";

const initialState = {
  cards: [
    {
      id: 1,
      title: "Eren",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique voluptatibus, dolores repudiandae ipsam, dicta veniam animi modi esse, optio odit maxime error deserunt mollitia earum quisquam ad explicabo maiores magnam!",
    },
    {
      id: 2,
      title: "Mikasa",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique voluptatibus, dolores repudiandae ipsam, dicta veniam animi modi esse, optio odit maxime error deserunt mollitia earum quisquam ad explicabo maiores magnam!",
    },
    {
      id: 3,
      title: "Armin",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique voluptatibus, dolores repudiandae ipsam, dicta veniam animi modi esse, optio odit maxime error deserunt mollitia earum quisquam ad explicabo maiores magnam!",
    },
  ],
  users: [],
};

const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case "DELETE_CARD":
      let newCard = state.cards.filter((card) => {
        return action.id !== card.id;
      });
      return {
        ...state,
        cards: newCard,
      };
    case "FETCH_USERS":
      return {
        ...state,
        users: action.payload,
      };
    default:
      return state;
  }
};

export default rootReducer;
