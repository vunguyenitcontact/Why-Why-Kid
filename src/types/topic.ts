import type { BilingualText, ImageRef } from "./common";

export interface Topic {
  /** Unique identifier, used in URLs: "animals", "space", "human-body" */
  slug: string;
  /** Display name */
  name: BilingualText;
  /** Short description for topic cards */
  description: BilingualText;
  /** Emoji icon for quick visual identification */
  emoji: string;
  /** Topic color for theming (hex code) */
  color: string;
  /** Background color for topic pages (hex code) */
  backgroundColor: string;
  /** Icon image for topic cards */
  icon: ImageRef;
  /** Display order (lower = first) */
  order: number;
  /** Number of questions in this topic */
  questionCount: number;
}
