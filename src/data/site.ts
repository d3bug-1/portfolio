export const site = {
  name: "0xD3bug",
  role: "Junior Penetration Tester",
  roleSecondary: "Bug Hunter",
  location: "Egypt",
  focus: "Web & Mobile Security",
  education: "Computer Science Student @ ANU",
  description:
    "I'm Mohamed, a junior penetration tester and bug hunter from Egypt with a passion for discovering vulnerabilities, understanding how systems fail, and helping make applications more secure.",
  meta: {
    titleHome: "0xD3bug — Junior Penetration Tester & Bug Hunter",
    titleAbout: "About — 0xD3bug, Junior Penetration Tester",
    titleContact: "Contact — 0xD3bug, Junior Penetration Tester",
    description:
      "0xD3bug is a junior penetration tester and bug hunter from Egypt specializing in web and mobile application security.",
  },
};

export const aboutCopy = {
  paragraphs: [
    "I'm Mohamed, an Egypt-based junior penetration tester and bug hunter, focused on discovering and validating vulnerabilities in web and mobile applications.",
    "Curiosity drives my testing: I study how an application behaves, question what it trusts, and assess the real impact of every weakness I uncover.",
    "Through continuous hands-on practice on TryHackMe, Hack The Box, PortSwigger's Web Security Academy, and Mobile Hacking Lab, I keep sharpening my craft while working toward the eMAPT certification.",
  ],
};

export interface ToolSubgroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface ToolkitGroup {
  readonly id: "web" | "mobile";
  readonly title: string;
  readonly layout: "grid" | "stack";
  readonly subgroups: readonly ToolSubgroup[];
}

export const toolkit: readonly ToolkitGroup[] = [
  {
    id: "web",
    title: "Web & Network",
    layout: "grid",
    subgroups: [
      {
        label: "Recon",
        items: ["Nmap", "Subfinder", "Amass"],
      },
      {
        label: "Content Discovery",
        items: ["ffuf", "Gobuster", "dirsearch"],
      },
      {
        label: "Testing & Scanning",
        items: ["Burp Suite", "Caido", "Nuclei"],
      },
      {
        label: "Exploitation",
        items: ["sqlmap", "Metasploit"],
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile (Android)",
    layout: "stack",
    subgroups: [
      {
        label: "Static Analysis",
        items: ["JADX-GUI", "Apktool", "Ghidra", "MobSF", "APKLeaks", "Semgrep"],
      },
      {
        label: "Dynamic Analysis",
        items: ["Frida", "ADB", "Drozer", "Medusa"],
      },
    ],
  },
];
