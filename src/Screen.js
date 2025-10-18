import React from "react";
import Artists from "./Artists";
import Games from "./Games";
import Home from "./Home";
import Music from "./Music";
import MyMusic from "./MyMusic";
import Settings from "./Settings";

class Screen extends React.Component {
  render() {
    return (
      <div style={styles.screen} id="screen-container">
        {this.props.activePage === "Home" ? (
          <Home
            activeItem={this.props.activeItem}
            onHover={this.props.onHover}
          />
        ) : null}
        {this.props.activePage === "Music" ? (
          <Music
            activeItem={this.props.activeItem}
            onHover={this.props.onHover}
          />
        ) : null}
        {this.props.activePage === "Games" ? <Games /> : null}
        {this.props.activePage === "Settings" ? <Settings /> : null}
        {this.props.activePage === "MyMusic" ? (
          <MyMusic
            audio={this.props.audio}
            currentSong={this.props.currentSong}
          />
        ) : null}
        {this.props.activePage === "Artists" ? <Artists /> : null}
      </div>
    );
  }
}

const styles = {
  screen: {
    height: "50%",
    width: "95%",
    borderRadius: "20px",
    backgroundColor: "#ffffff",
    border: "none",
    marginTop: "1rem",
    boxShadow: "inset 5px 5px 10px #d1d1d1, inset -5px -5px 10px #ffffff",
    overflow: "hidden",
  },
};

export default Screen;
