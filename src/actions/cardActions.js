import { type } from "@testing-library/user-event/dist/type";

export const deleteCard = (id) => {
  return {
    type: "DELETE_CARD",
    id,
  };
};
