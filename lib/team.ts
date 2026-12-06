/**
 * Single authoritative team catalog (US-06, US-07).
 *
 * Brightline Dental is a fictional concept-project clinic (US-71). Every name,
 * qualification, and history below is invented placeholder content, and the
 * photos are stock images, not the people described.
 */

import type { StaticImageData } from "next/image";
import davidImg from "@/public/images/team/David.jpg";
import samanthaImg from "@/public/images/team/samantha.jpg";
import andrewImg from "@/public/images/team/andrew.jpg";
import majorImg from "@/public/images/team/Major.jpg";
import malindaImg from "@/public/images/team/malinda.jpg";

export type TeamMember = {
  name: string;
  role: string;
  /** Professional profile summary (required, AC-07.1). */
  summary: string;
  image: StaticImageData;
  imageAlt: string;
  education: readonly string[];
  experience: string;
  focusAreas: readonly string[];
  languages: readonly string[];
  /** A personal line so patients get a sense of the person. */
  outsideClinic: string;
};

export const TEAM: readonly TeamMember[] = [
  {
    name: "Dr. David Hartmann",
    role: "Principal Dentist",
    summary:
      "David founded Brightline with a simple rule: nobody should leave the chair unsure about what was done or why. He leads the clinic's general and restorative care and still sees patients four days a week.",
    image: davidImg,
    imageAlt: "Dr. David Hartmann in patterned scrubs, talking with a patient in the dental chair",
    education: [
      "Bachelor of Dental Surgery (BDS), Northfield University",
      "Postgraduate Diploma in Restorative Dentistry, Eastbridge Dental Institute",
    ],
    experience: "22 years in general and restorative dentistry",
    focusAreas: ["Fillings and crowns", "Complex treatment planning", "Anxious patients"],
    languages: ["English", "German"],
    outsideClinic: "Weekend cyclist and enthusiastic, if inconsistent, home cook.",
  },
  {
    name: "Dr. Samantha Brooks",
    role: "Children's Dentist",
    summary:
      "Samantha looks after our youngest patients and their parents. She takes things slowly, explains each step in kid-friendly language, and is happy to spend a first visit just getting comfortable.",
    image: samanthaImg,
    imageAlt: "Dr. Samantha Brooks in a white coat and face mask",
    education: [
      "Doctor of Dental Medicine (DMD), Westlake School of Dentistry",
      "Graduate Certificate in Paediatric Dentistry, Westlake School of Dentistry",
    ],
    experience: "11 years, including 6 in a family dental practice",
    focusAreas: ["Children's checkups", "Fissure sealants and fluoride", "First dental visits"],
    languages: ["English", "Spanish"],
    outsideClinic: "Reads a lot of picture books, mostly for research purposes.",
  },
  {
    name: "Dr. Andrew Kowalski",
    role: "Associate Dentist",
    summary:
      "Andrew handles a broad mix of general dentistry with a particular interest in cosmetic work. He's known for straight answers about what whitening and cosmetic treatment can and can't do for each patient.",
    image: andrewImg,
    imageAlt: "Dr. Andrew Kowalski in teal scrubs and glasses, arms crossed",
    education: [
      "Bachelor of Dental Science (BDSc), Riverside University",
      "Certificate in Aesthetic Dentistry, Coastal Academy of Dentistry",
    ],
    experience: "8 years in general and cosmetic dentistry",
    focusAreas: ["Teeth whitening", "Tooth-coloured fillings", "Consultations and second opinions"],
    languages: ["English", "Polish"],
    outsideClinic: "Plays bass in a band that rehearses more than it performs.",
  },
  {
    name: "Dr. Major Ellison",
    role: "Associate Dentist",
    summary:
      "Major leads our urgent-care appointments. He's calm under pressure and focuses first on finding the cause of pain and getting patients comfortable, then on a clear plan for what comes next.",
    image: majorImg,
    imageAlt: "Dr. Major Ellison in blue scrubs with a stethoscope around his neck",
    education: [
      "Bachelor of Dental Surgery (BDS), Kingsgate University",
      "Hospital residency in Oral and Maxillofacial Care, St. Aldric General Hospital",
    ],
    experience: "6 years, including 2 in hospital dental emergency care",
    focusAreas: ["Emergency appointments", "Toothache and swelling", "Broken or chipped teeth"],
    languages: ["English"],
    outsideClinic: "Trail runner who has opinions about the best local hiking routes.",
  },
  {
    name: "Malinda Reyes",
    role: "Dental Hygienist",
    summary:
      "Malinda carries out most of our cleans and is the person who'll show you exactly where the brush keeps missing. Patients tell us her cleans are thorough without being uncomfortable.",
    image: malindaImg,
    imageAlt: "Malinda Reyes in green scrubs, a surgical cap, and a face mask",
    education: [
      "Bachelor of Oral Health (Dental Hygiene), Lakeshore College",
      "Certificate in Periodontal Care, Lakeshore College",
    ],
    experience: "14 years as a dental hygienist",
    focusAreas: ["Scale and polish", "Gum health", "At-home care coaching"],
    languages: ["English", "Tagalog"],
    outsideClinic: "Grows far more tomatoes each summer than one household could eat.",
  },
];

/** Members with the required name, role, and summary (AC-07.1, AC-07.2). */
export function getListedTeam(): readonly TeamMember[] {
  return TEAM.filter((m) => m.name.trim() && m.role.trim() && m.summary.trim());
}
