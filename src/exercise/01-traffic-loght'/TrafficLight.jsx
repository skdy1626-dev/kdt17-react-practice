import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [light, setLight] = useState("red");

  const changeLight = () => {
    if (light === "red") {
      setLight("yellow");
    } else if (light === "yellow") {
      setLight("green");
    } else {
      setLight("red");
    }
  };

  const resetLight = () => {
    setLight("red");
  };

  const previousLight = () => {
    if (light === "red") {
      setLight("green");
    } else if (light === "green") {
      setLight("yellow");
    } else {
      setLight("red");
    }
  };

  const messages = {
    red: "멈추세요!",
    yellow: "주의하세요!",
    green: "출발하세요!",
  };

  const backgroundColors = {
    red: "#f1f5f9",
    yellow: "#fff7db",
    green: "#e6f9ed",
  };

  return (
    <main
      className="traffic-app"
      style={{ backgroundColor: backgroundColors[light] }}
    >
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${light === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${light === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${light === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p
        className={`message ${
          light === "red" ? "stop" : light === "yellow" ? "warning" : "go"
        }`}
      >
        {messages[light]}
      </p>

      <div className="actions">
        <button type="button" onClick={changeLight}>
          신호 변경하기
        </button>
        <button type="button" onClick={resetLight}>
          초기화
        </button>
        <button type="button" onClick={previousLight}>
          이전 신호
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
