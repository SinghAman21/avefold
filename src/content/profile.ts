import logo from "@/assets/avefold-wordmark.png";

export const profile = {
  name: "Aman Singh",
  role: "Software Engineer",
  location: "Mumbai, India",
  headline: "Building useful software.",
  bio: "I build practical web products, from clear interfaces to reliable backend systems.",
  email: "work.singhaman@gmail.com",
  skills: ["Go", "React", "PostgreSQL", "AWS"],
  portfolio: "https://singhaman.me/",
  resume: "https://singhaman.me/resume",
  logo,
  logoAlt: "AveFold",
};

export type Profile = typeof profile;
