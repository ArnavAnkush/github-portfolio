import React from "react";

const DateTime = () => {
  const now = new Date();

  const formattedDateTime = now
    .toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    .replaceAll(",", "");

  return <div>{formattedDateTime}</div>;
};

export default DateTime;
