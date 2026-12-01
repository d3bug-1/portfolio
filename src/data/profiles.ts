export interface Profile {
  name: string;
  description: string;
  url: string;
  logoKey: "tryhackme" | "hackthebox" | "github" | "linkedin";
}

export const profiles: Profile[] = [
  {
    name: "TryHackMe",
    description: "Cybersecurity labs & hands-on learning",
    url: "https://tryhackme.com/p/0xD3bug",
    logoKey: "tryhackme",
  },
  {
    name: "Hack The Box",
    description: "Offensive security & penetration testing",
    url: "https://profile.hackthebox.com/profile/019cbf11-519a-7319-8bf6-aa8a70a929a3",
    logoKey: "hackthebox",
  },
  {
    name: "GitHub",
    description: "Code & repositories",
    url: "https://github.com/d3bug-1",
    logoKey: "github",
  },
  {
    name: "LinkedIn",
    description: "Professional profile & experience",
    url: "https://www.linkedin.com/in/mohamed-nady-71453a39a/",
    logoKey: "linkedin",
  },
];
