import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import { deleteCard, fetchUsers } from "../actions/cardActions";

class Card extends React.Component {
  //  in react route v6, this type of props haas been removed, so use another method
  //   state = { user: "" };

  //   componentDidMount() {
  //     let user = this.props.match.user;
  //     this.setState({ user });
  //   }

  componentDidMount() {
    this.props.fetchUsers();
  }

  onButtonClick = () => {
    let id = this.props.card.id;
    this.props.deleteCard(id);
    this.props.navigate("/contact");
  };

  render() {
    // const { user } = this.props;
    const { users } = this.props || {};
    return users.map((user) => {
      return (
        <div
          className="ui raised very padded text container segment"
          style={{ marginTop: "80px" }}
          key={user.id}
        >
          <h3 className="ui header">{user.name}</h3>
          <p>{user.email}</p>
          <button
            className="ui primary raised right floated button"
            onClick={this.onButtonClick}
          >
            Delete
          </button>
        </div>
      );
    });
  }
}

const CardWrapper = () => {
  const { user } = useParams();
  const navigate = useNavigate();

  return <ConnectedCard user={user} navigate={navigate} />;
};

// Keep this mapStateToProps for the Card component
const mapStateToProps = (state, ownProps) => {
  return {
    card: state.cards.find((card) => card.title === ownProps.user),
    users: state.users || [],
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    deleteCard: (id) => {
      dispatch(deleteCard(id));
    },
    fetchUsers: () => {
      dispatch(fetchUsers());
    },
  };
};

// Connect the actual Card component, not the wrapper
const ConnectedCard = connect(mapStateToProps, mapDispatchToProps)(Card);

export default CardWrapper;
