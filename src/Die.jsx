import React from "react";

export default function Die(props) {
  const styles = {
    backgroundColor: props.isHeld ? "green" : "white",
  };
  return (
    <div>
      <button style={styles} onClick={props.hold}>
        {props.value}
      </button>
    </div>
  );
}
