import type { ExperienceItem } from "@/data/experience";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function isUpcomingExperience(
  experience: Pick<ExperienceItem, "start">,
  now = new Date(),
) {
  const [month, year] = experience.start.split(" ");
  const monthIndex = months.indexOf(month);
  return (
    monthIndex >= 0 &&
    Number(year) * 12 + monthIndex > now.getFullYear() * 12 + now.getMonth()
  );
}

export function getExperienceDateRange(
  experience: Pick<ExperienceItem, "start" | "end">,
  now = new Date(),
) {
  return isUpcomingExperience(experience, now)
    ? `Starts ${experience.start}`
    : `${experience.start} — ${experience.end}`;
}
