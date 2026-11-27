import { ARTICLES } from "./data/articles.js";
export const ROUTES = [
  "/", "/orthodontics/", "/results/", "/doctor/", "/reviews/", "/videos/", "/blog/",
  ...ARTICLES.map((a) => `/blog/${a.slug}/`),
  "/gulf-patients/", "/smile-check/", "/book/",
];
