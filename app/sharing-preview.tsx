"use client";

import Image from "next/image";
import { useState } from "react";

const photos = [
  { id: "toast", label: "Dinner toast" },
  { id: "pour", label: "Drink being poured" },
  { id: "friends", label: "Friends at dinner" },
];
const friends = ["Maya", "Leo"];

export default function SharingPreview() {
  const [selected, setSelected] = useState(["toast", "friends"]);
  const [recipients, setRecipients] = useState(friends);
  const [stage, setStage] = useState<"choose" | "confirm" | "done">("choose");

  function toggle(value: string, values: string[], update: (next: string[]) => void) {
    update(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
    setStage("choose");
  }

  return (
    <div className="selection interactive-preview">
      <p className="demo-note">Try the proposed review flow · sample photos only</p>
      <div className="selection-heading"><strong>Suggested photos</strong><span>{selected.length} selected</span></div>
      <div className="thumbnails">
        {photos.map(({ id, label }) => (
          <button type="button" key={id} className={selected.includes(id) ? "selected" : undefined}
            aria-label={label} aria-pressed={selected.includes(id)}
            onClick={() => toggle(id, selected, setSelected)}>
            <Image src={`/photos/${id}.webp`} alt="" fill sizes="140px" />
            {selected.includes(id) && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
      <fieldset className="demo-recipients">
        <legend>Proposed recipients</legend>
        {friends.map((friend) => <label key={friend}><input type="checkbox" checked={recipients.includes(friend)}
          onChange={() => toggle(friend, recipients, setRecipients)} />{friend}</label>)}
      </fieldset>
      {stage === "choose" && <button className="preview-action" type="button" disabled={!selected.length || !recipients.length}
        onClick={() => setStage("confirm")}>Review selection</button>}
      {stage === "confirm" && <div className="demo-confirm" role="status">
        <p>In this proposal, you would send {selected.length} {selected.length === 1 ? "photo" : "photos"} to {recipients.join(" and ")}.</p>
        <button className="preview-action" type="button" onClick={() => setStage("done")}>Confirm demo</button>
        <button className="demo-back" type="button" onClick={() => setStage("choose")}>Back to selection</button>
      </div>}
      {stage === "done" && <div className="demo-confirm" role="status">
        <p>Demo complete. Nothing was sent. Sharing and privacy rules are still being decided.</p>
        <button className="demo-back" type="button" onClick={() => setStage("choose")}>Try again</button>
      </div>}
    </div>
  );
}
