import React from "react";
import GitHubCalendar from "react-github-calendar";

function Github() {
  return (
    <div style={{ color: "var(--ink)" }}>
      <h2 className="ts-heading" style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.2rem)", marginBottom: "1.5rem" }}>
        GitHub Contributions
      </h2>
      <div style={{ overflowX: "auto" }}>
        <GitHubCalendar
          username="Akash-C17"
          blockSize={15}
          blockMargin={5}
          color="#234d2c"
          fontSize={15}
          colorScheme="light"
        />
      </div>
    </div>
  );
}

export default Github;
