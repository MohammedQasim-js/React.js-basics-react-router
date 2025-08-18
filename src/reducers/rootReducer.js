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
};

const rootReducer = (state = initialState, action) => {
  return state;
};

export default rootReducer;
