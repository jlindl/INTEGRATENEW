/**
 * Real client websites built by Integrate, for portfolio grids outside the
 * free website page (which keeps its own copy). Every entry is a live site;
 * descriptions are Integrate's own words. Order is the order shown.
 */
import { PROOF } from "@/lib/film/content";

export type ClientSite = (typeof PROOF.clients)[number];

const EXTRA: ClientSite[] = [
  {
    name: "Prestige Cheshire Detailing",
    industry: "Mobile car detailing",
    built: "Web design",
    url: "https://prestigecheshiredetailing.com/",
    host: "prestigecheshiredetailing.com",
    img: "/media/proof/prestige-cheshire-detailing.webp",
  },
  {
    name: "Accident Care",
    industry: "Non-fault accident claims",
    built: "Web design",
    url: "https://accident-care.co.uk/",
    host: "accident-care.co.uk",
    img: "/media/proof/accident-care.webp",
  },
];

const ORDER = ["Prestige Cheshire Detailing", "Accident Care", "A La Parrilla", "FV Joinery", "Polished Insurance", "Allied Insurance", "CloudKicks", "PoundMart", "FunSmile"];

export const CLIENT_WORK: ClientSite[] = ORDER.map((n) => [...EXTRA, ...PROOF.clients].find((c) => c.name === n)).filter(
  (c): c is ClientSite => Boolean(c),
);
