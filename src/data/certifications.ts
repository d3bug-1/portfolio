export interface Certification {
  name: string;
  fullName: string;
  issuer: string;
  category: string;
  status: "earned" | "in_progress";
  credentialUrl?: string;
}

export const certifications: Certification[] = [
  {
    name: "Web-RTA",
    fullName: "Web Red Team Analyst",
    issuer: "CyberWarFare Labs",
    category: "Web Security",
    status: "earned",
    credentialUrl: "https://labs.cyberwarfare.live/credential/achievement/69f4d381368f8cf8287ae830",
  },
  {
    name: "eMAPT",
    fullName: "Mobile Application Penetration Tester",
    issuer: "INE Security",
    category: "Mobile Security",
    status: "in_progress",
  },
    {
    name: "CWEE",
    fullName: "HTB Advanced Web Penetration Testing",
    issuer: "HackTheBox",
    category: "Web Security",
    status: "in_progress",
  },
];
