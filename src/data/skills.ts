export interface ExpertiseCategory {
  title: string;
  items: string[];
}

export const expertise: ExpertiseCategory[] = [
  {
    title: "Web Security",
    items: [
      "Web Application Penetration Testing",
      "Authentication & Authorization Testing",
      "Server-Side & Client-Side Attacks",
      "Privilege Escalation",
      "HTTP Request Smuggling",
    ],
  },
  {
    title: "Mobile Security",
    items: [
      "Android Application Security",
      "Mobile API Testing",
      "Client-side Security",
      "Authentication & Session Testing",
    ],
  },
  {
    title: "Offensive Security",
    items: ["Vulnerability Discovery", "Enumeration", "Exploitation", "Security Testing", "Bug Hunting"],
  },
];
