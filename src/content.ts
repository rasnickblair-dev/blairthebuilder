export const profile = {
  name: "Blair Rasnick",
  title: "Sr. Manager, OEM Partnerships & Install Programs",
  company: "Samsara",
  location: "San Clemente, CA",
  positioning: "Building connected trucks with the people who make them.",
  email: "blair@blairthebuilder.com",
  linkedin: "https://www.linkedin.com/in/blairrasnick",
  linkedinLabel: "linkedin.com/in/blairrasnick",
  x: "https://x.com/Blair_Rasnick",
  xHandle: "@Blair_Rasnick",
}

export const nav = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#notes", label: "Notes" },
  { href: "#contact", label: "Contact" },
]

export const facts = [
  {
    value: "9 years",
    detail: "At Samsara since Jan 2018",
  },
  {
    value: "3 networks",
    detail: "Partner networks built",
  },
  {
    value: "San Clemente",
    detail: "Remote, California",
  },
]

export const about = [
  "I joined Samsara in January 2018 as a fleet account executive in the Bay Area. I have been here nine years.",
  "I was on the founding team for the industrial IoT business, then I moved into partnerships. The work changes. The problem is familiar: a product that has to get installed and supported in the field.",
  "I lead OEM partnerships and install programs now. I work remote from San Clemente.",
]

export const forGood =
  "I co-founded Samsara for Good, Samsara's corporate philanthropy and employee giving group."

export const workIntro =
  "I build OEM factory line-fit partnerships with commercial truck makers, national installer and upfitter networks, and pre-delivery install programs. The product is connected vehicle telematics and safety."

export const work = [
  {
    index: "01",
    title: "Factory line-fit",
    body: "Partnerships with commercial truck makers so telematics and safety equipment can be installed as the truck is built.",
  },
  {
    index: "02",
    title: "Installer and upfitter networks",
    body: "National networks of shops that put the equipment on before a truck is delivered.",
  },
  {
    index: "03",
    title: "Pre-delivery install",
    body: "Programs that get the hardware onto the vehicle before it goes into service.",
  },
  {
    index: "04",
    title: "Telematics and safety",
    body: "Connected vehicle hardware and software, from the specification through the install.",
  },
]

export type Role = {
  title: string
  dates: string
  place?: string
  current?: boolean
  summary: string
}

export const roles: Role[] = [
  {
    title: "Sr. Manager, OEM Partnerships & Install Programs",
    dates: "Aug 2025 to present",
    place: "San Clemente, CA",
    current: true,
    summary:
      "I built an installer partner network across North America and EMEA. I lead business development for factory line-fit and integration programs. I own the business cases, the pricing models, and executive alignment for OEM programs.",
  },
  {
    title: "OEM Partnerships Manager",
    dates: "May 2024 to Aug 2025",
    summary: "I moved to R&D to build the first OEM installation programs.",
  },
  {
    title: "Sr. OEM Partner Manager, GTM",
    dates: "Aug 2022 to May 2024",
    place: "Denver",
    summary:
      "I scaled the camera installer partner network globally. I established the first OEM API integrations.",
  },
  {
    title: "Partnerships Manager",
    dates: "Oct 2021 to Aug 2022",
    summary:
      "I built a nationwide partner network for Industry 4.0 and Connected Sites.",
  },
  {
    title: "Industry 4.0 Team Lead",
    dates: "Oct 2020 to Oct 2021",
    summary: "I led the Industry 4.0 team.",
  },
  {
    title: "Industry 4.0 AE, Founding Team",
    dates: "Nov 2019 to Oct 2020",
    summary:
      "I was a founding member of Samsara's Industrial IoT business. I built the initial sales motion and territory from zero.",
  },
  {
    title: "Fleet AE, Mid Market",
    dates: "Jan 2018 to Nov 2019",
    place: "San Francisco Bay Area",
    summary: "Mid-market fleet sales.",
  },
]

/** Recent original posts as of Dec 5, 2026. The profile link covers anything newer. */
export const posts = [
  {
    id: "2129075932933538244",
    date: "Dec 5, 2026",
    dateTime: "2026-12-05",
    text: "In trucking, the tech is the easy part\n\nThe hard part is earning enough trust that an OEM changes how the truck actually gets built",
    href: "https://x.com/Blair_Rasnick/status/2129075932933538244",
  },
  {
    id: "2128727947758739602",
    date: "Dec 4, 2026",
    dateTime: "2026-12-04",
    text: "Frontier chip experts",
    note: "Photo",
    href: "https://x.com/Blair_Rasnick/status/2128727947758739602",
  },
  {
    id: "2128713594661679540",
    date: "Dec 4, 2026",
    dateTime: "2026-12-04",
    text: "Bigger in Texas",
    href: "https://x.com/Blair_Rasnick/status/2128713594661679540",
  },
]
