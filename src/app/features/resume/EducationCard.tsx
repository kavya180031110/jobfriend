import { MAX_PASSING_YEAR, MIN_PASSING_YEAR } from "./resume.schema";

export default function EducationCard() {
  return (
    <div>
      <div>
        Qualification <input type="text" name="qualification" required />
      </div>
      <div>
        Score{" "}
        <input
          type="text"
          inputMode="decimal"
          placeholder="Ex : 9.5 or 95"
          name="score"
          required
        />
      </div>
      <div>
        Out of{" "}
        <input
          type="text"
          inputMode="decimal"
          placeholder="Ex : 10.0 or 100"
          name="outOf"
          required
        />
      </div>
      <div>
        Institute Name <input type="text" name="instituteName" required />
      </div>
      <div>
        Passing Year{" "}
        <input
          type="number"
          min={MIN_PASSING_YEAR}
          max={MAX_PASSING_YEAR}
          name="passingYear"
          required
        />
      </div>
    </div>
  );
}
