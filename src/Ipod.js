import React from "react";
import ZingTouch from "zingtouch";
import sound2 from "./assets/music/Despacito.mp3";
import sound3 from "./assets/music/OnMyWay.mp3";
import sound1 from "./assets/music/Senorita.mp3";
import Screen from "./Screen";

class Ipod extends React.Component {
  constructor() {
    super();
    this.state = {
      activeItem: "NowPlaying",
      activePage: "Home",
      enter: 0,
      play: true,
      songs: [
        {
          src: sound1,
          title: "Senorita",
          artist: "Shawn Mendes, Camila Cabello",
        },
        {
          src: sound2,
          title: "Despacito",
          artist: "Luis Fonsi, Daddy Yankee",
        },
        {
          src: sound3,
          title: "On My Way",
          artist: "Alan Walker, Sabrina Carpenter",
        },
      ],
      currentSongIndex: 0,
    };
  }

  rotateWheel = () => {
    var containerElement = document.getElementById("inner-container");
    var activeRegion = new ZingTouch.Region(containerElement);
    // var childElement = document.getElementById('inner-container');
    var change = 0;
    var self = this;

    // Fix: Use setState instead of direct mutation
    const currentEnter = this.state.enter;
    this.setState({ enter: currentEnter + 1 });

    if (currentEnter < 1) {
      activeRegion.bind(containerElement, "rotate", function (event) {
        //Perform Operations

        var newAngle = event.detail.distanceFromLast;
        console.log(newAngle);

        if (newAngle < 0) {
          console.log(change);
          change++;
          if (change === 15) {
            console.log("change state");
            change = 0;
            if (self.state.activePage === "Home") {
              if (self.state.activeItem === "NowPlaying") {
                self.setState({
                  activeItem: "Music",
                });
              } else if (self.state.activeItem === "Music") {
                self.setState({
                  activeItem: "Games",
                });
              } else if (self.state.activeItem === "Games") {
                self.setState({
                  activeItem: "Settings",
                });
              } else if (self.state.activeItem === "Settings") {
                self.setState({
                  activeItem: "NowPlaying",
                });
              }
            } else if (self.state.activePage === "Music") {
              if (self.state.activeItem === "MyMusic") {
                self.setState({
                  activeItem: "Artists",
                });
              } else if (self.state.activeItem === "Artists") {
                self.setState({
                  activeItem: "MyMusic",
                });
              }
            }
          }
        } else {
          console.log(change);
          change++;
          if (change === 15) {
            console.log("change state");
            change = 0;
            if (self.state.activePage === "Home") {
              if (self.state.activeItem === "NowPlaying") {
                self.setState({
                  activeItem: "Settings",
                });
              } else if (self.state.activeItem === "Music") {
                self.setState({
                  activeItem: "NowPlaying",
                });
              } else if (self.state.activeItem === "Games") {
                self.setState({
                  activeItem: "Music",
                });
              } else if (self.state.activeItem === "Settings") {
                self.setState({
                  activeItem: "Games",
                });
              }
            } else if (self.state.activePage === "Music") {
              if (self.state.activeItem === "MyMusic") {
                self.setState({
                  activeItem: "Artists",
                });
              } else if (self.state.activeItem === "Artists") {
                self.setState({
                  activeItem: "MyMusic",
                });
              }
            }
          }
        }
      });
    } else {
      console.log("Not allowed to enter");
    }
  };

  changePage = () => {
    if (this.state.activeItem === "Music") {
      this.setState({
        activeItem: "MyMusic",
        activePage: this.state.activeItem,
      });
    } else if (this.state.activeItem === "NowPlaying") {
      this.setState({
        activeItem: "NowPlaying",
        activePage: "MyMusic",
      });
    } else {
      this.setState({
        activeItem: this.state.activeItem,
        activePage: this.state.activeItem,
      });
    }
  };

  changePageToHomeScreen = () => {
    if (
      this.state.activeItem === "MyMusic" ||
      this.state.activeItem === "Artists"
    ) {
      this.setState({
        activeItem: "Music",
        activePage: "Home",
      });
    } else {
      this.setState({
        activeItem: this.state.activeItem,
        activePage: "Home",
      });
    }
  };

  handleHover = (item) => {
    this.setState({ activeItem: item });
  };

  toggle = () => {
    if (this.state.activePage === "MyMusic" && this.state.audio) {
      if (this.state.play === true) {
        this.state.audio.pause();
        this.setState({
          play: false,
        });
      } else {
        this.state.audio.play();
        this.setState({
          play: true,
        });
      }
      console.log("toggled");
    }
  };

  handlePrevious = () => {
    const menuItems = this.getCurrentMenuItems();
    if (this.state.activePage === "Home") {
      const currentIndex = menuItems.indexOf(this.state.activeItem);
      const newIndex =
        currentIndex === 0 ? menuItems.length - 1 : currentIndex - 1;
      this.setState({ activeItem: menuItems[newIndex] });
    } else if (this.state.activePage === "Music") {
      const currentIndex = menuItems.indexOf(this.state.activeItem);
      const newIndex =
        currentIndex === 0 ? menuItems.length - 1 : currentIndex - 1;
      this.setState({ activeItem: menuItems[newIndex] });
    } else if (this.state.activePage === "MyMusic" && this.state.audio) {
      // Switch to previous song
      const newIndex =
        this.state.currentSongIndex === 0
          ? this.state.songs.length - 1
          : this.state.currentSongIndex - 1;
      this.changeSong(newIndex);
    }
  };

  handleNext = () => {
    const menuItems = this.getCurrentMenuItems();
    if (this.state.activePage === "Home") {
      const currentIndex = menuItems.indexOf(this.state.activeItem);
      const newIndex = (currentIndex + 1) % menuItems.length;
      this.setState({ activeItem: menuItems[newIndex] });
    } else if (this.state.activePage === "Music") {
      const currentIndex = menuItems.indexOf(this.state.activeItem);
      const newIndex = (currentIndex + 1) % menuItems.length;
      this.setState({ activeItem: menuItems[newIndex] });
    } else if (this.state.activePage === "MyMusic" && this.state.audio) {
      // Switch to next song
      const newIndex =
        (this.state.currentSongIndex + 1) % this.state.songs.length;
      this.changeSong(newIndex);
    }
  };

  changeSong = (newIndex) => {
    const audio = this.state.audio;
    if (audio) {
      const wasPlaying = !audio.paused;
      audio.pause();
      audio.src = this.state.songs[newIndex].src;
      audio.load();
      if (wasPlaying) {
        audio.play();
      }
      this.setState({
        currentSongIndex: newIndex,
        play: wasPlaying,
      });
    }
  };

  getCurrentMenuItems = () => {
    if (this.state.activePage === "Home") {
      return ["NowPlaying", "Music", "Games", "Settings"];
    } else if (this.state.activePage === "Music") {
      return ["MyMusic", "Artists"];
    }
    return [];
  };

  componentDidMount() {
    let audio = document.getElementsByClassName("audio-element")[0];
    console.log(audio);
    this.setState({
      audio: audio,
    });
    console.log(this.state);
  }

  render() {
    const currentSong = this.state.songs[this.state.currentSongIndex];
    return (
      <div style={styles.ipodContainer}>
        <audio className="audio-element">
          <source src={currentSong.src}></source>
        </audio>

        <Screen
          activeItem={this.state.activeItem}
          activePage={this.state.activePage}
          audio={this.state.audio}
          currentSong={currentSong}
          onHover={this.handleHover}
        />

        <div
          id="inner-container"
          style={styles.wheel}
          onMouseOver={this.rotateWheel}
        >
          <div style={styles.buttonContainer}>
            <div style={styles.menuButton}>
              <i
                onClick={this.changePageToHomeScreen}
                style={{ ...styles.image, cursor: "pointer" }}
                className="fas fa-bars"
              ></i>
            </div>
          </div>
          <div style={styles.buttonContainer}>
            <div style={styles.middleButtons}>
              <i
                onClick={this.handlePrevious}
                style={{ ...styles.image, cursor: "pointer" }}
                className="fas fa-fast-backward"
              ></i>
              <div
                onClick={this.changePage}
                style={{
                  background: "linear-gradient(145deg, #667eea, #764ba2)",
                  width: "5rem",
                  height: "5rem",
                  borderRadius: "50%",
                  cursor: "pointer",
                  boxShadow:
                    "0 5px 15px rgba(102, 126, 234, 0.5), inset 0 2px 5px rgba(255,255,255,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "3px solid #ffffff",
                  transition: "all 0.2s ease",
                }}
              >
                <span
                  style={{
                    color: "white",
                    fontSize: "0.8rem",
                    fontWeight: "bold",
                  }}
                >
                  OK
                </span>
              </div>
              <i
                onClick={this.handleNext}
                style={{ ...styles.image, cursor: "pointer" }}
                className="fas fa-fast-forward"
              ></i>
            </div>
          </div>
          <div style={styles.buttonContainer}>
            <div
              onClick={this.toggle}
              style={{ ...styles.playButton, cursor: "pointer" }}
            >
              <i style={styles.image} className="fas fa-play"></i>
              &nbsp;
              <i style={styles.image} className="fas fa-pause"></i>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

const styles = {
  ipodContainer: {
    height: "33rem",
    width: "20rem",
    background:
      "linear-gradient(to bottom, #d8d8d8 0%, #c0c0c0 50%, #a8a8a8 100%)",
    margin: "4rem auto",
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    borderRadius: "30px",
    boxShadow:
      "0 10px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5)",
    border: "1px solid #999",
  },
  wheel: {
    width: "75%",
    height: "40%",
    margin: "1rem auto",
    background:
      "radial-gradient(circle, #f5f5f5 0%, #e0e0e0 50%, #c8c8c8 100%)",
    borderRadius: "50%",
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    boxShadow:
      "0 5px 20px rgba(0,0,0,0.3), inset 0 2px 5px rgba(255,255,255,0.8), inset 0 -2px 5px rgba(0,0,0,0.2)",
    position: "relative",
    border: "2px solid #b0b0b0",
  },
  buttonContainer: {
    width: "85%",
    height: "30%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
  },
  menuButton: {
    alignSelf: "center",
    transition: "transform 0.2s ease",
    padding: "0.5rem",
    borderRadius: "8px",
    background: "rgba(102, 126, 234, 0.1)",
  },
  playButton: {
    alignSelf: "center",
    transition: "transform 0.2s ease",
    padding: "0.5rem 1rem",
    borderRadius: "8px",
    background: "rgba(102, 126, 234, 0.1)",
  },
  middleButtons: {
    alignSelf: "center",
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: "0 0.5rem",
  },
  image: {
    alignSelf: "center",
    fontSize: "1.8rem",
    color: "#667eea",
    filter: "drop-shadow(0 3px 6px rgba(102, 126, 234, 0.4))",
    transition: "all 0.2s ease",
  },
};

export default Ipod;
