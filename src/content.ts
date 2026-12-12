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
  { href: "#build", label: "How I build" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#notes", label: "Field Notes" },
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
  "I joined Samsara in January 2018. I work remote from San Clemente.",
  "The work changes. The problem is familiar: a product that has to get installed and supported in the field.",
  "I lead OEM partnerships and install programs now.",
]

export const forGood =
  "I co-founded Samsara for Good, Samsara's corporate philanthropy and employee giving group."

export const playbookIntro =
  "Nine years of getting connected hardware and software onto commercial vehicles. Four things I keep coming back to."

export const principles = [
  {
    index: "01",
    title: "Start with the operator, not the spec sheet",
    body: "A spec can look finished and still fail the week someone has to live with it. Fleet managers, technicians, and installers decide whether a program holds. If they do not want it in the field, the drawing does not matter.",
  },
  {
    index: "02",
    title: "The tech is rarely the bottleneck",
    body: "Hardware gets solved. APIs get solved. The hard part is trust. You have to earn enough of it, across engineering, product, and leadership, that a truck maker will change how a vehicle gets built. That takes longer than the integration.",
  },
  {
    index: "03",
    title: "Timing beats negotiation",
    body: "The cheapest time to integrate is before the model launches. Show up after start of production and every change becomes a fight over cost, validation, and schedule. You cannot negotiate your way back into a window that already closed.",
  },
  {
    index: "04",
    title: "Build it to run without you in the room",
    body: "Early partnerships run on hustle. A real program cannot. It needs a way of working someone else can run, a business case that holds up in a review, and field teams that can carry it when the volume shows up.",
  },
]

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

export type Chapter = {
  years: string
  title: string
  summary: string
  current?: boolean
}

export const chapters: Chapter[] = [
  {
    years: "2018 to 2021",
    title: "Fleet Sales & Founding Industrial IoT Team",
    summary:
      "I started as a fleet account executive in the Bay Area. I joined the founding team for the industrial IoT business, built the early sales motion from zero, and led that team through 2021.",
  },
  {
    years: "2021 to 2024",
    title: "National & Global Partner Networks",
    summary:
      "I built a partner network across the country, then took installer partnerships global and set up the first OEM API integrations.",
  },
  {
    years: "2024 to present",
    title: "OEM Partnerships & Factory Install Programs",
    current: true,
    summary:
      "I moved into OEM partnerships and built the first factory installation programs. I lead them now: installer coverage in North America and EMEA, the business cases, and getting the equipment on as the truck is built.",
  },
]

export const notesIntro = "Three notes from the work."

export type FieldNote = {
  id: string
  title: string
  lede: string
  paragraphs: string[]
}

export const notes: FieldNote[] = [
  {
    id: "factory-line-fit",
    title: "Why factory line-fit changes the math",
    lede: "Downtime, inconsistent installs, and warranty all get cheaper when the work happens before delivery.",
    paragraphs: [
      "A truck that leaves the factory without the equipment has to come back. Someone has to schedule the visit and pull it from service. One truck is a hassle. At a thousand trucks, it is a weekly cost.",
      "Downtime is the obvious part. A day in the shop is a day the truck does not earn. The rest is what breaks in volume: installs that vary by shop, harnesses routed a different way in every city, and a warranty question where nobody can say who touched the truck.",
      "Line-fit does the work on the build, before the truck is promised to a route. The install stays consistent because the people who build the vehicle own the process. Warranty sits with the truck. The fleet takes a finished unit, not a project.",
      "Aftermarket still has a place. A small fleet, a mixed yard, or a truck already in service often has no other path. I am not saying those jobs should disappear. They fall apart once the volume is real. Each extra touch after delivery adds a handoff and a chance for the install to drift.",
      "Integrate before the truck is built and the fleet inherits a finished product. Show up after delivery and you spend years paying the difference.",
    ],
  },
  {
    id: "order-surge",
    title: "The real bottleneck in a truck order surge",
    lede: "Everyone watches factory build slots. Trucks sit idle where upfit and install capacity runs out.",
    paragraphs: [
      "When a large order lands, everyone watches factory build slots. How many trucks the plant can turn out, and when. That number is real. It is not where trucks usually get stuck.",
      "The idle trucks in a surge are often already built. They are waiting on a body, an upfit, or an install someone assumed would be there. The factory finished its work. The fleet still cannot use the truck. A chassis sitting in a lot is a clock, not capacity.",
      "Demand jumps and the limit moves downstream of the plant. Install bays, upfit slots, and the people who can do the work do not show up just because the purchase order got bigger. Miss that planning and you bargain for bay time while the trucks age.",
      "The programs that hold up treat field capacity as part of the build plan. They know which shops can take the volume, how long a unit actually takes, and they reserve the work before the trucks exist.",
      "Factory slots tell you when a truck exists. Field capacity tells you when it can go to work. That second number is what separates a real program from a yard of idle trucks.",
    ],
  },
  {
    id: "software-recalls",
    title: "Software recalls are a fleet ops problem",
    lede: "A software fix only counts when a fleet can see which vehicles actually got it.",
    paragraphs: [
      "Commercial vehicles are becoming software-defined. That sounds like a product story until a recall lands. Then it is a fleet operations problem. A fix can live in software and still miss the truck that needs it.",
      "Dealer reflashes and over-the-air updates fail in the same place. The campaign goes out. Some trucks get the fix at a service visit. Some take it overnight. Some sit with the campaign open and nobody assigned to close it. A list of vehicle numbers is not a status.",
      "A fleet needs a plainer answer. Which vehicles are in scope. Which ones took the update. Which ones failed and need a person. Which ones have not checked in, so you cannot claim anything yet. Without that, a safety fix is an announcement with a long tail of unfinished trucks.",
      "Connected data earns its keep here, in the unglamorous work of knowing the fix landed, and knowing it soon enough to chase the trucks it missed. A record someone can trust beats a campaign that was only sent.",
      "I do not think the hard part is shipping the update. The hard part is closing the loop in the field, truck by truck.",
    ],
  },
]
