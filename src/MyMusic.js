import React from "react";
import coverDespacito from "./assets/images/Despacito.jpg";
import coverOnMyWay from "./assets/images/OnMyWay.jpg";
import coverSenorita from "./assets/images/Senorita.webp";

class MyMusic extends React.Component {
  constructor() {
    super();
    this._isMounted = false;
    this.state = {};
  }

  componentDidMount() {
    this._isMounted = true;
    const audio = this.props.audio;
    if (audio) {
      audio.play();
      this._onTimeUpdate = () => {
        if (!this._isMounted || !this.props.audio || !this.props.audio.duration)
          return;
        const pos = this.props.audio.currentTime / this.props.audio.duration;
        this.updateTime();
        const fill = document.getElementById("fill");
        if (fill) fill.style.width = pos * 100 + "%";
      };
      audio.addEventListener("timeupdate", this._onTimeUpdate);
    }
  }

  updateTime = () => {
    this.setState({
      audio: this.props.audio,
    });
  };

  componentWillUnmount() {
    this._isMounted = false;
    const audio = this.props.audio;
    if (audio && this._onTimeUpdate) {
      audio.removeEventListener("timeupdate", this._onTimeUpdate);
    }
  }

  getCurrentCover = () => {
    // Use currentSong prop to determine cover
    if (this.props.currentSong) {
      const title = this.props.currentSong.title;
      if (title === "Despacito") return coverDespacito;
      if (title === "On My Way") return coverOnMyWay;
      if (title === "Senorita") return coverSenorita;
    }
    // Fallback: check audio source
    const src =
      this.props.audio && this.props.audio.currentSrc
        ? this.props.audio.currentSrc
        : "";
    if (src.includes("Despacito.mp3")) return coverDespacito;
    if (src.includes("OnMyWay.mp3")) return coverOnMyWay;
    // Default to Senorita
    return coverSenorita;
  };

  render() {
    let audio = this.props.audio;
    return (
      <div style={styles.myMusicContainer}>
        <div style={styles.titleBar}>
          <p style={{ fontWeight: "bold", margin: 0 }}>iPod</p>
          <img
            style={styles.battery}
            src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f50b.svg"
            alt="battery"
          />
        </div>

        <div style={styles.info}>
          <img
            style={styles.image}
            src={this.getCurrentCover()}
            alt="album cover"
          />
          <div style={styles.subInfo}>
            <h4
              style={{
                marginBottom: "0.5rem",
                color: "white",
                fontSize: "1.5rem",
              }}
            >
              {this.props.currentSong
                ? this.props.currentSong.title
                : "Senorita"}
            </h4>
            <p style={{ marginBottom: "0", color: "#ccc", fontSize: "1rem" }}>
              {this.props.currentSong
                ? this.props.currentSong.artist
                : "Shawn Mendes, Camila Cabello"}
            </p>
          </div>
        </div>

        <div style={styles.statusBar}>
          <p style={styles.currTime}>
            {audio !== null ? Math.floor(audio.currentTime) : "0 / 0"}
          </p>
          <div style={styles.seekBar}>
            <div style={styles.fill} id="fill"></div>
          </div>
          <p style={styles.dur}>
            {audio != null ? Math.floor(audio.duration) : "0 / 0"}
          </p>
        </div>
      </div>
    );
  }
}

const styles = {
  myMusicContainer: {
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    background: "#000000",
  },
  image: {
    height: "75%",
    width: "45%",
    alignSelf: "center",
    borderRadius: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    objectFit: "cover",
  },
  info: {
    height: "70%",
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: "2rem",
    padding: "1rem",
  },
  statusBar: {
    width: "100%",
    height: "30%",
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    alignItems: "center",
    padding: "0 1rem",
  },
  subInfo: {
    alignSelf: "center",
    color: "white",
  },
  seekBar: {
    width: "70%",
    height: "20%",
    background: "#e0e0e0",
    borderRadius: "10px",
    cursor: "pointer",
    alignSelf: "center",
    display: "flex",
    overflow: "hidden",
    boxShadow: "inset 2px 2px 5px rgba(0,0,0,0.1)",
  },
  fill: {
    height: "100%",
    background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "10px",
    transition: "width 0.1s ease",
  },
  currTime: {
    margin: "0",
    alignSelf: "center",
    fontWeight: "600",
    color: "#667eea",
  },
  dur: {
    margin: "0",
    alignSelf: "center",
    fontWeight: "600",
    color: "#764ba2",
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

export default MyMusic;
