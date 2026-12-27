import { Widget } from "@raycast/api";
import { useEffect, useState } from "react";

export default function Clock() {
  const [now, setNow] = useState(() => new Date());

  // Re-render at the start of each minute while the card is on screen.
  useEffect(() => {
    const timeout = setTimeout(() => setNow(new Date()), 60_000 - (now.getTime() % 60_000));
    return () => clearTimeout(timeout);
  }, [now]);

  return (
    <Widget.Stats isLoading={false}>
      <Widget.Stats.Item
        value={now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
        title={now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}
      />
    </Widget.Stats>
  );
}
