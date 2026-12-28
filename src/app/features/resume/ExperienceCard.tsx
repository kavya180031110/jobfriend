"use client";
import { useState } from "react";
import { Experience } from "./resume.schema";

type ExperienceCardProps = { kind: Experience["kind"] };

const EXCEPTION_LIST = ["etc.", "e.g.", "i.e."];

//Formats the about info input
function getFormattedAboutText(aboutText: string) {
  for (const item of EXCEPTION_LIST) {
    aboutText = aboutText.replaceAll(item, item.replaceAll(".", "<DOT>"));
  }

  // Split at a real dot + space, and at a new line
  const infoList = aboutText.split(/\. |\n/);

  return infoList
    .map((item) => item.trim())
    .filter((item) => item !== "")
    .map((item) => item.replaceAll("<DOT>", "."));
}

export default function ExperienceCard({ kind }: ExperienceCardProps) {
  const [aboutText, setAboutText] = useState("");
  const [isCurrent, setIsCurrent] = useState(false);

  let label = "Company";
  if (kind === "project") label = "Project Name";

  return (
    <div>
      <input type="hidden" name="kind" value={kind} />
      <div>
        {label} <input type="text" name="name" required />
      </div>
      <div>
        Role <input type="text" name="role" required />
      </div>
      <div>
        About{" "}
        <textarea
          name="about"
          onChange={(e) => setAboutText(e.target.value)}
          required
        />
      </div>
      <ol>
        {getFormattedAboutText(aboutText).map((sentence, index) => (
          <li key={index}>{sentence}</li>
        ))}
      </ol>
      <div>
        Start date <input type="date" name="startDate" required />
      </div>
      <div>
        End date <input type="date" name="endDate" disabled={isCurrent} />
      </div>
      <div>
        Currently Working ?{" "}
        <input
          type="checkbox"
          name="isCurrent"
          onChange={(e) => setIsCurrent(e.target.checked)}
          checked={isCurrent}
        />
      </div>
    </div>
  );
}
