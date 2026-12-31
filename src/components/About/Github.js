import React from "react";
import GitHubCalendar from "react-github-calendar";

function Github() {
  return (
    <section className="fd-band-ice" aria-labelledby="github-activity-heading">
      <div className="fd-container">
        <h2 id="github-activity-heading" className="fd-h2">
          Daily Commit and Pull-Request Cadence
        </h2>
        <p className="fd-lead">
          Commit activity synced from GitHub profile <span translate="no">Akash-C17</span>.
        </p>

        <div className="fd-calendar-shell">
          <GitHubCalendar
            username="Akash-C17"
            blockSize={15}
            blockMargin={5}
            color="#3c2a74"
            fontSize={15}
            colorScheme="light"
          />
        </div>
      </div>
    </section>
  );
}

export default Github;
