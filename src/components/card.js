import React from "react";
import { useParams } from "react-router-dom";
import { connect } from "react-redux";

class Card extends React.Component {
  //  in react route v6, this type of props haas been removed, so use another method
  //   state = { user: "" };

  //   componentDidMount() {
  //     let user = this.props.match.user;
  //     this.setState({ user });
  //   }

  render() {
    // const { user } = this.props;
    const { title, body } = this.props.card || {};
    return (
      <div
        className="ui raised very padded text container segment"
        style={{ marginTop: "80px" }}
      >
        <h3 className="ui header">{title}</h3>
        <p>{body}</p>
      </div>
    );
  }
}

const CardWrapper = () => {
  const { user } = useParams();
  return <ConnectedCard user={user} />;
};

// Keep this mapStateToProps for the Card component
const mapStateToProps = (state, ownProps) => {
  return {
    card: state.cards.find((card) => card.title === ownProps.user),
  };
};

// Connect the actual Card component, not the wrapper
const ConnectedCard = connect(mapStateToProps)(Card);

export default CardWrapper;
