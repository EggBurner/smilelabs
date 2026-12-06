/**
 * Single authoritative dental service catalog (US-04, US-05, US-11, US-32).
 * The Book form, the Services list and each service detail page all read from
 * this list, so a service added or removed here changes every surface at once.
 *
 * These are generic family-dentistry placeholders for the fictional
 * Brightline Dental concept project, not a real clinic's offering. Copy
 * describes what a visit involves, never a guaranteed result (US-28).
 */

import type { StaticImageData } from "next/image";
import checkupImg from "@/public/images/services/checkup-and-clean.jpg";
import fillingsImg from "@/public/images/services/fillings.jpg";
import whiteningImg from "@/public/images/services/whitening.jpg";
import childrenImg from "@/public/images/services/children-dentistry.jpg";
import emergencyImg from "@/public/images/services/emergency.jpg";
import consultationImg from "@/public/images/services/consultation.jpg";

export type DentalService = {
  /** URL segment for /services/[slug]. */
  slug: string;
  name: string;
  /** One-line summary shown on the Services list. */
  description: string;
  /** Static import: gives intrinsic size, a blur placeholder, and a hashed, long-cached URL. */
  image: StaticImageData;
  imageAlt: string;
  /** Longer explanation paragraphs for the detail page. */
  details: readonly string[];
  /** What a typical visit involves, in order. */
  whatToExpect: readonly string[];
  /** Typical chair time, phrased as an estimate. */
  duration: string;
  /** Who the service usually suits. */
  goodFor: string;
};

export const SERVICES = [
  {
    slug: "checkup-and-clean",
    name: "Checkup and clean",
    description:
      "A routine exam, professional clean, and a plain-language summary of anything worth keeping an eye on.",
    image: checkupImg,
    imageAlt: "A dentist examining a patient's teeth during a routine checkup",
    details: [
      "Regular checkups let us spot small issues before they turn into bigger ones. We look at your teeth, gums, and bite, and check for signs of decay, gum disease, or wear.",
      "The clean removes plaque and tartar that brushing at home can't reach, followed by a polish. Before you leave, we explain what we saw in plain language and suggest when to come back, which for many people is every six to twelve months.",
    ],
    whatToExpect: [
      "A quick chat about your dental history and any concerns",
      "A visual exam of teeth and gums, with X-rays if they're due",
      "Scale and polish by the dentist or hygienist",
      "A summary of findings and any recommended next steps",
    ],
    duration: "About 45 minutes",
    goodFor: "Adults and teens due for a routine visit",
  },
  {
    slug: "fillings",
    name: "Fillings",
    description: "Tooth-coloured fillings to repair cavities and small chips.",
    image: fillingsImg,
    imageAlt: "Dental instruments prepared for a filling",
    details: [
      "When decay or a small chip damages a tooth, a filling can restore its shape and help protect it from further damage. We use tooth-coloured composite material that's matched to your natural shade.",
      "We'll talk through whether a filling is the right option for your tooth, or whether something else would serve you better, before starting any work.",
    ],
    whatToExpect: [
      "An exam to confirm the size and location of the cavity",
      "Local anaesthetic so the area is numb",
      "Removal of the decayed portion and placement of the filling",
      "Shaping and a bite check so it feels natural",
    ],
    duration: "30 to 60 minutes per tooth",
    goodFor: "Cavities, small chips, and worn-down edges",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth whitening",
    description: "In-chair or take-home whitening, discussed with you first so expectations are realistic.",
    image: whiteningImg,
    imageAlt: "A patient smiling after a teeth whitening appointment",
    details: [
      "Whitening can lighten stains from coffee, tea, and everyday wear. How much lighter your teeth become varies from person to person, and existing fillings or crowns won't change colour.",
      "We start with a short assessment to check that whitening is suitable for you, then go through in-chair and take-home options so you can choose what fits your schedule.",
    ],
    whatToExpect: [
      "A suitability check of teeth and gums",
      "A shade record so you can compare before and after",
      "Either an in-chair session or custom take-home trays",
      "Aftercare guidance to help manage sensitivity",
    ],
    duration: "60 to 90 minutes in-chair, or a short fitting for take-home trays",
    goodFor: "Adults with healthy teeth and gums looking for a brighter shade",
  },
  {
    slug: "childrens-dentistry",
    name: "Children's dentistry",
    description: "Gentle, unhurried visits for kids, with time to get comfortable in the chair.",
    image: childrenImg,
    imageAlt: "A child sitting in a dental chair with a dentist nearby",
    details: [
      "A good first experience at the dentist sets the tone for years to come. We keep children's visits relaxed, explain each step in words they understand, and never rush.",
      "Alongside checking teeth and development, we share practical tips for parents on brushing, snacks, and habits like thumb-sucking.",
    ],
    whatToExpect: [
      "Time to explore the room and meet the team",
      "A gentle exam, with a clean if your child is comfortable",
      "Fluoride or fissure sealants where they make sense",
      "Tips for parents and a suggested next visit",
    ],
    duration: "About 30 minutes",
    goodFor: "Children from their first tooth through their teens",
  },
  {
    slug: "emergency-appointment",
    name: "Emergency appointment",
    description: "For toothache, swelling, or a broken tooth. Call us if you're in severe pain.",
    image: emergencyImg,
    imageAlt: "A dental treatment room ready for an urgent appointment",
    details: [
      "Dental pain rarely arrives at a convenient time. We set aside time for urgent problems such as toothache, swelling, a knocked or broken tooth, or a lost filling or crown.",
      "The first aim is to find the cause and relieve your pain. If further treatment is needed, we'll explain the options and arrange a follow-up.",
    ],
    whatToExpect: [
      "A focused exam and X-ray of the problem area",
      "Pain relief and temporary treatment where possible",
      "A clear explanation of what's going on",
      "A plan for any follow-up care",
    ],
    duration: "30 to 60 minutes",
    goodFor: "Toothache, swelling, broken teeth, or lost fillings",
  },
  {
    slug: "consultation",
    name: "Consultation",
    description: "Not sure what you need? Book a conversation and we'll talk through your options.",
    image: consultationImg,
    imageAlt: "A dentist talking with a patient during a consultation",
    details: [
      "Sometimes you just want to talk before committing to treatment. A consultation is time with a dentist to discuss your concerns, ask questions, and understand your options.",
      "There's no pressure to decide anything on the day. You'll leave with a clearer picture of what's going on and what the next step could be.",
    ],
    whatToExpect: [
      "A conversation about what's worrying you",
      "An exam of the area in question",
      "An outline of possible treatment options and rough costs",
      "Time for your questions",
    ],
    duration: "About 30 minutes",
    goodFor: "Second opinions, new patients, or anyone unsure where to start",
  },
] as const satisfies readonly DentalService[];

export const SERVICE_NAMES = SERVICES.map((s) => s.name) as [
  (typeof SERVICES)[number]["name"],
  ...(typeof SERVICES)[number]["name"][],
];

/** Services complete enough to show to patients (AC-05.1, AC-05.2). */
export function getListedServices(): readonly DentalService[] {
  return (SERVICES as readonly DentalService[]).filter(
    (s) => s.slug.trim() && s.name.trim() && s.description.trim(),
  );
}

export function getServiceBySlug(slug: string): DentalService | undefined {
  return getListedServices().find((s) => s.slug === slug);
}
