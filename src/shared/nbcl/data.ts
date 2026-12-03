import energy1 from "../../assets/Energy1.jpg";
import energy2 from "../../assets/Energy2.jpg";
import energy3 from "../../assets/Fans.jpg";
import Team from "../../assets/TeamImage.jpg";
import Team2 from "../../assets/TeamImage2.jpg";
import energy4 from "../../assets/Moments.jpg";
import energy5 from "../../assets/Energy5.jpg";
import action1 from "../../assets/Action1.jpg";
import action2 from "../../assets/Action2.jpg";
import action3 from "../../assets/Action3.jpg";
import action4 from "../../assets/Action4.jpg";
import coachAction1 from "../../assets/CoashAction1.jpg";
import portraitGallery1 from "../../assets/PortraitGallery1.jpg";
import portraitGallery2 from "../../assets/PortraitGallery2.jpg";
import straightGallery1 from "../../assets/StraghtGallery1.jpg";
import straightGallery2 from "../../assets/StraightGallery2.jpg";

// Temporary licensed/generated photography — swap URLs for official NBCL images.
const G = "https://cdn.magicpatterns.com/patterns/generated-images/";
export const IMG = {
  logoMark:
    "https://cdn.magicpatterns.com/uploads/avboZXjLCTtXwwgoisuMjg/WhatsApp_Image_2026-12-02_at_8.20.50_AM.jpg",
  logoWord:
    "https://cdn.magicpatterns.com/uploads/iFDm3wCEtke5jifcZzjV8T/WhatsApp_Image_2026-12-02_at_8.20.51_AM.jpg",
  hero: G + "846dd5b6-5743-48c9-aefe-1bc59b82cb0b.jpg",
  huddle: G + "31bf539d-988f-4abd-bdf9-9fe52f2f5809.jpg",
  court: G + "8e884cb3-5b75-4bac-a569-20123ef58f06.jpg",
  players: G + "2509382c-71d5-49ac-b565-59cfc04a4a88.jpg",
  fans: G + "ec89092c-a3ed-4056-9a04-f2e256d4f7a3.jpg",
  moments: G + "a75cfa6d-bc79-47dc-bef8-69a3d96678d8.jpg",
  p1: G + "b8c5b3eb-04fb-4647-8791-7d8b7973b7b6.jpg",
  p2: G + "45506523-c072-4da7-a1fb-892416d75ef4.jpg",
  p3: G + "5854eb1f-a2ba-4f48-b77e-b6c7eec685bf.jpg",
  p4: G + "7239daac-a468-45d0-b0ee-2e70173f2e24.jpg",
  watchFriends: G + "5d173064-9f1f-40ee-b1b4-77b1eb0be0dd.jpg",
  watchCentre: G + "c09174d4-ab91-45af-8dfe-e1250823af18.jpg",
  watchUni: G + "02f957cc-8864-4d3e-950d-b89689ca78c2.jpg",
  watchLocal: G + "bf4dc5da-9b69-4b04-a0b0-e0922e87823f.jpg",
  watchFamily: G + "42e5cfc2-bf58-449e-9f84-883cf9d98afe.jpg",
  watchSupporters: G + "843427f7-853f-46c5-8753-4a401ee00fa4.jpg",
  clinic: G + "745182b8-fd0b-45aa-845c-0348422881a6.jpg",
  season: G + "c7501397-8ba8-4ab9-ab7f-536102bdfef5.jpg",
  street: G + "7af082da-3668-4b31-9427-72ed93bff888.jpg",
  coach: G + "cf89eab4-529b-40b7-aac3-85358f0e5557.jpg",
};

export type Team = {
  name: string;
  short: string;
  city: string;
  color: string;
  ink: string;
};

export const TEAMS: Record<string, Team> = {
  yaba: {
    name: "Yaba Hoopers",
    short: "YH",
    city: "Yaba",
    color: "#087A42",
    ink: "#FFFFFF",
  },
  surulere: {
    name: "Surulere Warriors",
    short: "SW",
    city: "Surulere",
    color: "#E63946",
    ink: "#FFFFFF",
  },
  ikorodu: {
    name: "Ikorodu Kings",
    short: "IK",
    city: "Ikorodu",
    color: "#F4C542",
    ink: "#171A1D",
  },
  lekki: {
    name: "Lekki Lions",
    short: "LL",
    city: "Lekki",
    color: "#123B70",
    ink: "#FFFFFF",
  },
};

export const NEXT_GAME = {
  home: TEAMS.yaba,
  away: TEAMS.surulere,
  date: "Saturday, 12 December 2026",
  dateShort: "SAT 12 DEC",
  time: "4:00 PM WAT",
  venue: "First Bank Basketball & Games arena. T.A LAGBAJA CANTONMENT, IKEJA",
  city: "Surulere, Lagos",
  round: "Matchday 9",
};

export const ENERGY_SLIDES = [
  {
    key: "court",
    title: "The Court",
    caption: "Hardwood, lights and a full house waiting.",
    src: energy1,
    alt: "An empty indoor arena with a green-painted key, lit before tip-off",
  },
  {
    key: "players",
    title: "The Players",
    caption: "Homegrown talent, every possession.",
    src: energy2,
    alt: "A player in red drives to the basket past a defender in blue",
  },
  {
    key: "fans",
    title: "The Fans",
    caption: "Green and white, from tip-off to the final buzzer.",
    src: energy3,
    alt: "Fans in green jerseys and painted faces cheering in the stands",
  },
  {
    key: "moments",
    title: "The Moments",
    caption: "The shots you will talk about for weeks.",
    src: energy4,
    alt: "Players leaping into each other arms after a game-winning shot",
  },
  // { key: 'extra', title: 'The Energy', caption: 'Every game, every crowd, every moment.', src: energy5, alt: 'The energy of Nigerian basketball on full display' },
];

export const PLAYERS = [
  {
    name: "Chukwuemeka Obi",
    team: "Yaba Hoopers",
    number: 23,
    position: "Power Forward",
    src: IMG.p1,
    accent: "#087A42",
  },
  {
    name: "Aisha Bello",
    team: "Surulere Warriors",
    number: 7,
    position: "Point Guard",
    src: IMG.p2,
    accent: "#E63946",
  },
  {
    name: "Tunde Adeyemi",
    team: "Lekki Lions",
    number: 11,
    position: "Center",
    src: IMG.p3,
    accent: "#123B70",
  },
  {
    name: "Ibrahim Musa",
    team: "Ikorodu Kings",
    number: 3,
    position: "Shooting Guard",
    src: IMG.p4,
    accent: "#F4C542",
  },
  {
    name: "Ngozi Eze",
    team: "Yaba Hoopers",
    number: 14,
    position: "Small Forward",
    src: IMG.p2,
    accent: "#087A42",
  },
];

export const COMMUNITY = [
  {
    caption: "Friends who never miss a tip-off",
    place: "First Bank Basketball & Games arena. T.A LAGBAJA CANTONMENT, IKEJA",
    src: action1,
    alt: "Action shot from the game",
  },
  {
    caption: "The viewing centre on a Saturday night",
    place: "First Bank Basketball & Games arena. T.A LAGBAJA CANTONMENT, IKEJA",
    src: action2,
    alt: "Players in action on the court",
  },
  {
    caption: "Campus screenings under the evening sky",
    place: "First Bank Basketball & Games arena. T.A LAGBAJA CANTONMENT, IKEJA",
    src: action3,
    alt: "Game action at the arena",
  },
  {
    caption: "The street court the whole block shows up for",
    place: "First Bank Basketball & Games arena. T.A LAGBAJA CANTONMENT, IKEJA",
    src: action4,
    alt: "Players competing on the court",
  },
  {
    caption: "Family day out at the arena",
    place: "First Bank Basketball & Games arena. T.A LAGBAJA CANTONMENT, IKEJA",
    src: straightGallery1,
    alt: "Gallery shot from the game",
  },
  {
    caption: "Drums, flags and full voices",
    place: "First Bank Basketball & Games arena. T.A LAGBAJA CANTONMENT, IKEJA",
    src: straightGallery2,
    alt: "Gallery shot from the arena",
  },
];

export type Article = {
  id: string;
  title: string;
  date: string;
  category: "League" | "Community" | "Players" | "Match Day";
  excerpt: string;
  src: string;
  alt: string;
  readTime: string;
};

export const ARTICLES: Article[] = [
  {
    id: "season-launch",
    title: "Just completed the tournament",
    date: "28 November 2026",
    category: "League",
    excerpt: "Cantonment braves Versus Campos basketball",
    src: Team,
    alt: "Team Image",
    readTime: "2 min read",
  },
  {
    id: "Girls-basketball",
    title: "Starting the female basketball early 2027",
    date: "21 November 2026",
    category: "League",
    excerpt:
      "League players and coaches ran ball-handling and shooting drills for children aged 9 to 15 across two Saturday sessions.",
    src: Team2,
    alt: "A coach demonstrates dribbling to a line of children",
    readTime: "3 min read",
  },
  // {
  //   id: 'buzzer-beater',
  //   title: 'New match and season starts 2027',
  //   date: '2 January 2027',
  //   category: 'Match Day',
  //   excerpt: 'Down two with 1.8 seconds left, Chukwuemeka Obi caught, turned and buried a three to silence the Lions’ home crowd.',
  //   src: IMG.moments,
  //   alt: 'Players celebrating a game-winning shot',
  //   readTime: '2 min read',
  // },
  // {
  //   id: 'aisha-bello',
  //   title: 'Aisha Bello on leading Surulere and growing the women’s game',
  //   date: '10 November 2026',
  //   category: 'Players',
  //   excerpt: 'The Warriors’ point guard talks about starting on a cracked court in Ojuelegba and why she plays for the girls watching.',
  //   src: IMG.p2,
  //   alt: 'Portrait of Aisha Bello in a red jersey',
  //   readTime: '6 min read',
  // },
  // {
  //   id: 'street-nights',
  //   title: 'Friday Night Lights returns to Lagos street courts',
  //   date: '2 November 2026',
  //   category: 'Community',
  //   excerpt: 'Floodlit 3x3 nights are back in Mushin, Ajegunle and Ikorodu, with NBCL scouts courtside every week.',
  //   src: IMG.street,
  //   alt: 'A night-time street game under floodlights',
  //   readTime: '3 min read',
  // },
  // {
  //   id: 'coaches',
  //   title: 'Inside the timeout: how NBCL coaches are building systems',
  //   date: '27 October 2026',
  //   category: 'League',
  //   excerpt: 'We sat on the bench with three head coaches to learn what changes when a community league goes semi-professional.',
  //   src: IMG.coach,
  //   alt: 'A coach drawing a play on a clipboard during a timeout',
  //   readTime: '5 min read',
  // },
];

export const SPONSORS = [
  "Eko Energy",
  "Lagos Sports Commission",
  "Naija Telecom",
  "Oando Waters",
  "Zenith Kicks",
  "Lagos Sports Radio",
];
