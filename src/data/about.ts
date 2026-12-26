import { image } from "@/lib/image";
import type { About } from "@/types";

export const about: About = {
  name: "Odile Renn",
  role: "Independent designer",
  location: "Lyon, France",
  timeZone: "Europe/Paris",
  email: "hello@odilerenn.example",
  phone: "+33 0 00 00 00 00",
  availability: "Taking on two projects for spring 2027",
  headline: "Identities, books and websites for people who make things",
  introduction:
    "I’m Odile Renn, an independent designer in Lyon. I work with about eight clients a year and do the drawing myself.",
  statement:
    "The studio is one person, two desks and a plan chest. Clients talk to whoever is holding the pencil.",
  biography: [
    "I trained as a compositor before I trained as a designer, which is why I still start with the type. After Lyon I spent six years in studios in Basel and Paris, mostly on museum catalogues and the signs that point to the toilets.",
    "I went out on my own in 2018. Since then I have drawn identities for architects, potters and a sports label that celebrates coming second. I also design books, and the websites that end up replacing them.",
    "When I am not working for someone else I make prints, set type badly on purpose, and put the results in the playground.",
  ],
  philosophy: [
    {
      title: "Start with one size of type",
      text: "If a page works in a single size and weight, everything added afterwards has a reason to be there.",
    },
    {
      title: "Show the thing",
      text: "A good photograph of the work beats a paragraph about it. I plan the pictures before the layout.",
    },
    {
      title: "Leave it maintainable",
      text: "Every identity ships with files your team can open and rules short enough to remember.",
    },
  ],
  skills: [
    "Typography",
    "Art direction",
    "Grid systems",
    "Lettering",
    "Print production",
    "Prototyping",
    "Motion",
    "Front-end",
  ],
  services: [
    {
      name: "Identity",
      description: "Marks, type, colour and the guidelines that hold them together.",
    },
    {
      name: "Editorial",
      description: "Books, magazines and catalogues, from flat plan to press check.",
    },
    {
      name: "Digital",
      description: "Portfolio, shop and publication websites, designed and prototyped in the browser.",
    },
    {
      name: "Direction",
      description: "Shoot concepts, casting, sets and picture editing for campaigns.",
    },
  ],
  experience: [
    { period: "2018 – now", role: "Independent designer", place: "Lyon" },
    { period: "2015 – 2018", role: "Senior designer, Atelier Quai Sud", place: "Paris" },
    { period: "2012 – 2015", role: "Designer, Büro Halbfett", place: "Basel" },
    { period: "2010 – 2012", role: "MA Typography, École des Arts Appliqués", place: "Lyon" },
    { period: "2007 – 2010", role: "Apprentice compositor, Imprimerie Vasseur", place: "Villeurbanne" },
  ],
  portrait: image("about/portrait.jpg", 1500, 2249, "Odile Renn in profile, looking right"),
  deskImage: image("about/desk.jpg", 1500, 1000, "Tape, scissors and cutting tools laid out on a desk"),
};
