import React from "react";
import { useParams } from "react-router-dom";

class Card extends React.Component {
  //  in react route v6, this type of props haas been removed, so use another method
  //   state = { user: "" };

  //   componentDidMount() {
  //     let user = this.props.match.user;
  //     this.setState({ user });
  //   }

  render() {
    const { user } = this.props;
    return (
      <div
        className="ui raised very padded text container segment"
        style={{ marginTop: "80px" }}
      >
        <h3 className="ui header">{user}</h3>
      </div>
    );
  }
}

const CardWrapper = () => {
  const { user } = useParams();
  return <Card user={user} />;
};

export default CardWrapper;
