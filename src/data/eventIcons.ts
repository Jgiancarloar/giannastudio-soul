import CheersIcon from "../assets/icons/CheersIcon.astro";
import ChurchIcon from "../assets/icons/ChurchIcon.astro";

export const eventIcons = {
  cheers: CheersIcon,
  church:ChurchIcon
} as const;

export type EventIconKey = keyof typeof eventIcons;