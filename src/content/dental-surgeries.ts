import type { Treatment } from "./services";

/**
 * Types of dental surgery. General information only: have a dentist or oral
 * surgeon review it, and remove any operation the clinic does not offer.
 */
export type SurgeryGroup = { name: string; surgeries: Treatment[]; travel: string };

export const dentalSurgeries: SurgeryGroup[] = [
  {
    name: "Removing teeth",
    surgeries: [
      { name: "Surgical extraction", detail: "Removes a tooth that is broken, or cannot be taken out in the usual way." },
      { name: "Wisdom tooth removal", detail: "Takes out a back tooth that is trapped or keeps causing problems." },
    ],
    travel: "Stay nearby until your dentist has checked the healing and any stitches.",
  },
  {
    name: "Implants and bone",
    surgeries: [
      { name: "Implant placement", detail: "Sets a post in the jaw to hold a replacement tooth." },
      { name: "Full-arch implants", detail: "Uses several implants to support a full row of fixed teeth." },
      { name: "Bone grafting", detail: "Builds up thin bone so that it can hold an implant." },
      { name: "Sinus lift", detail: "Adds bone below the sinus, for implants in the upper back jaw." },
    ],
    travel: "The number of trips depends on your case. Grafting can add months of healing. After a sinus lift, ask when it is safe to fly.",
  },
  {
    name: "Gums",
    surgeries: [
      { name: "Gum flap surgery", detail: "Lifts the gum to clean deep around the roots in advanced gum disease." },
      { name: "Gum grafting", detail: "Covers exposed roots where the gum has pulled back." },
      { name: "Crown lengthening", detail: "Reshapes gum, and sometimes bone, to show more of a tooth before a crown." },
    ],
    travel: "Gums need time to settle before final crowns or veneers, so plan the order of treatment first.",
  },
  {
    name: "Roots, mouth and jaw",
    surgeries: [
      { name: "Root-end surgery", detail: "Treats infection at the tip of a root when root canal treatment has not solved it. Also called an apicectomy." },
      { name: "Cyst removal and biopsy", detail: "Removes a cyst, or takes a small sample of tissue for testing." },
      { name: "Corrective jaw surgery", detail: "Moves the jaw to improve the bite. Usually planned together with braces." },
    ],
    travel: "Jaw surgery is a hospital operation with a longer recovery. Allow time to wait for any biopsy results.",
  },
];
