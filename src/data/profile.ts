// Single place for personal details, so the header, home page and footer stay in sync.

export const profile = {
  name: "Matej Joshevski",
  title: "Senior Gameplay Engineer",
  tagline:
    "I build the systems that make games feel good to play: mechanics, AI, world streaming, tools and performance, from prototype to console release.",
  location: "Skopje, North Macedonia (CET)",
  availability: "Open to remote and on-site roles",
  email: "matej.joshevski@gmail.com",
  linkedin: "https://www.linkedin.com/in/mjoshevski/",
  cv: "/Matej_Joshevski_CV.pdf",
};

export const stats = [
  { value: "9 yrs", label: "shipping games" },
  { value: "150M+", label: "mobile downloads" },
  { value: "BAFTA", label: "nominated titles (Children's)" },
  { value: "17→<7 ms", label: "frame time cut on console" },
];

// Shown as the experience timeline on the home page. `game` links to a released_games entry;
// `href` links anywhere else.
export const experience = [
  {
    years: "2025 – now",
    role: "Lead Engineer",
    studio: "Up One Games",
    work: "Bargan's Treasure: sole engineer on a 3D puzzle-platformer for Steam and Switch",
  },
  {
    years: "2025",
    role: "Senior Gameplay Engineer (contract)",
    studio: "Viridian Software",
    work: "Wishbound: gameplay and engine work on a custom FNA-based C# engine",
  },
  {
    years: "2022 – 2024",
    role: "Senior Gameplay Engineer",
    studio: "Flatter Than Earth",
    work: "Once Upon A Puppet: one of two engineers, covering gameplay, AI, streaming and optimization",
    game: "ouap",
  },
  {
    years: "2021 – 2022",
    role: "Gameplay Engineer",
    studio: "Dark-1 Games",
    work: "Skopje '83: world streaming, P2P multiplayer, AI",
    game: "skopje83",
  },
  {
    years: "2019 – 2021",
    role: "Unity Developer",
    studio: "CrazyLabs",
    work: "Licensed mobile games incl. Miraculous Ladybug & Cat Noir and Hotel Transylvania Adventures (150M+ downloads)",
    href: "/released_games/#mobile",
  },
  {
    years: "2017 – 2019",
    role: "Gameplay Engineer",
    studio: "NapNok Games",
    work: "Frantics and Chimparty for PS4, both nominated for Children's BAFTAs",
    game: "frantics",
  },
];
