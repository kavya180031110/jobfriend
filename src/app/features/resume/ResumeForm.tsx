import EducationCard from "./EducationCard";
import ExperienceCard from "./ExperienceCard";

export default function ResumeForm() {
  return (
    <form>
      <ExperienceCard kind="experience" />
      <ExperienceCard kind="project" />
      <EducationCard />
    </form>
  );
}
