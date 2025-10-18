import React from "react";

class Games extends React.Component {
  render() {
    return (
      <div style={styles.settings}>
        <div style={styles.titleBar}>
          <p style={{ fontWeight: "bold", margin: 0 }}>iPod</p>
          <img
            style={styles.battery}
            src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f50b.svg"
            alt="battery"
          />
        </div>
        <div style={{ width: "100%", height: "90%" }}>
          <img
            style={styles.image}
            src="https://media2.giphy.com/media/uYe2emzPgDfj2/giphy.webp?cid=ecf05e47fa455dac230de80fff0206077175b008801bc689&rid=giphy.webp"
            alt="games animation"
          />
        </div>
      </div>
    );
  }
}

const styles = {
  settings: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    background: "linear-gradient(135deg, #667eea15 0%, #764ba215 100%)",
  },
  image: {
    width: "100%",
    height: "100%",
    alignSelf: "center",
    borderRadius: "0 0 20px 20px",
    objectFit: "cover",
  },
  titleBar: {
    height: "10%",
    width: "100%",
    borderRadius: "20px 20px 0 0",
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

export default Games;
