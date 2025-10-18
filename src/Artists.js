import React from "react";

class Artists extends React.Component {
  render() {
    return (
      <div style={styles.artistsContainer}>
        <div style={styles.titleBar}>
          <p style={{ fontWeight: "bold", margin: 0 }}>iPod</p>
          <img
            style={styles.battery}
            src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f50b.svg"
            alt="battery"
          />
        </div>

        <div style={styles.artistsList}>
          <div style={styles.artistItem}>
            <div style={styles.artistIcon}>👨‍🎤</div>
            <div style={styles.artistInfo}>
              <h5 style={{ margin: "0.2rem 0" }}>Shawn Mendes</h5>
              <p style={{ margin: "0", fontSize: "0.85rem", color: "#666" }}>
                1 Song
              </p>
            </div>
          </div>

          <div style={styles.artistItem}>
            <div style={styles.artistIcon}>👨‍🎤</div>
            <div style={styles.artistInfo}>
              <h5 style={{ margin: "0.2rem 0" }}>Camila Cabello</h5>
              <p style={{ margin: "0", fontSize: "0.85rem", color: "#666" }}>
                1 Song
              </p>
            </div>
          </div>

          <div style={styles.artistItem}>
            <div style={styles.artistIcon}>🎵</div>
            <div style={styles.artistInfo}>
              <h5 style={{ margin: "0.2rem 0" }}>Luis Fonsi</h5>
              <p style={{ margin: "0", fontSize: "0.85rem", color: "#666" }}>
                1 Song
              </p>
            </div>
          </div>

          <div style={styles.artistItem}>
            <div style={styles.artistIcon}>🎤</div>
            <div style={styles.artistInfo}>
              <h5 style={{ margin: "0.2rem 0" }}>Daddy Yankee</h5>
              <p style={{ margin: "0", fontSize: "0.85rem", color: "#666" }}>
                1 Song
              </p>
            </div>
          </div>

          <div style={styles.artistItem}>
            <div style={styles.artistIcon}>🎧</div>
            <div style={styles.artistInfo}>
              <h5 style={{ margin: "0.2rem 0" }}>Alan Walker</h5>
              <p style={{ margin: "0", fontSize: "0.85rem", color: "#666" }}>
                1 Song
              </p>
            </div>
          </div>

          <div style={styles.artistItem}>
            <div style={styles.artistIcon}>👩‍🎤</div>
            <div style={styles.artistInfo}>
              <h5 style={{ margin: "0.2rem 0" }}>Sabrina Carpenter</h5>
              <p style={{ margin: "0", fontSize: "0.85rem", color: "#666" }}>
                1 Song
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

const styles = {
  artistsContainer: {
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    background: "linear-gradient(135deg, #667eea15 0%, #764ba215 100%)",
  },
  artistsList: {
    height: "90%",
    width: "100%",
    overflowY: "auto",
    padding: "0.5rem",
  },
  artistItem: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: "0.75rem 0.5rem",
    margin: "0.3rem 0",
    borderRadius: "10px",
    cursor: "pointer",
    background: "#ffffff",
    boxShadow: "0 2px 8px rgba(102, 126, 234, 0.1)",
    transition: "all 0.3s ease",
  },
  artistIcon: {
    fontSize: "2rem",
    marginRight: "1rem",
    width: "3rem",
    height: "3rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "50%",
    boxShadow: "0 4px 10px rgba(102, 126, 234, 0.3)",
  },
  artistInfo: {
    flex: 1,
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

export default Artists;
