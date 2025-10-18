import React from "react";
import { ListGroup } from "react-bootstrap";

class Music extends React.Component {
  render() {
    return (
      <div style={styles.musicScreen} id="music-screen">
        <div style={styles.menuList} id="menu-list">
          <div style={styles.titleBar}>
            <p style={{ fontWeight: "bold", margin: 0 }}>iPod</p>
            <img
              style={styles.battery}
              src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f50b.svg"
              alt="battery"
            />
          </div>
          <ListGroup style={{ borderRadius: "0" }}>
            <ListGroup.Item
              style={{
                border: "0",
                padding: "0.8rem 1rem",
                fontSize: "1rem",
                fontWeight: "400",
                borderBottom: "1px solid #e0e0e0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              className={this.props.activeItem === "MyMusic" ? "active" : ""}
              onMouseEnter={() =>
                this.props.onHover && this.props.onHover("MyMusic")
              }
            >
              <span>My Music</span>
              {this.props.activeItem === "MyMusic" && (
                <span style={{ fontWeight: "bold" }}>&gt;</span>
              )}
            </ListGroup.Item>
            <ListGroup.Item
              style={{
                border: "0",
                padding: "0.8rem 1rem",
                fontSize: "1rem",
                fontWeight: "400",
                borderBottom: "1px solid #e0e0e0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              className={this.props.activeItem === "Artists" ? "active" : ""}
              onMouseEnter={() =>
                this.props.onHover && this.props.onHover("Artists")
              }
            >
              <span>Artists</span>
              {this.props.activeItem === "Artists" && (
                <span style={{ fontWeight: "bold" }}>&gt;</span>
              )}
            </ListGroup.Item>
          </ListGroup>
        </div>
        <div style={styles.imageContainer} id="image-container"></div>
      </div>
    );
  }
}

const styles = {
  musicScreen: {
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "row",
  },
  menuList: {
    height: "100%",
    width: "50%",
    boxShadow: "15px 0px 25px -10px rgba(102, 126, 234, 0.3)",
    zIndex: "1",
    background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
  },
  imageContainer: {
    height: "100%",
    width: "50%",
    backgroundImage:
      'url("https://i.pinimg.com/originals/b5/ca/9a/b5ca9a6c64b6a5c445dc993dd6294d10.jpg")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "0 20px 20px 0",
    position: "relative",
    overflow: "hidden",
  },
  titleBar: {
    height: "10%",
    width: "100%",
    borderRadius: "20px 0 0 0",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "8px 15px",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
    fontWeight: "bold",
  },
  battery: {
    width: "20px",
    height: "20px",
  },
};

export default Music;
