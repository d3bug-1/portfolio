# Mohamed — Portfolio


## Architecture

```
src/
├── components/
│   ├── layout/      Navbar, Footer, PageTransition, AmbientBackground
│   ├── hero/         Hero, SystemBoot (boot sequence), SecurityBackground
│   ├── terminal/    InteractiveTerminal (help/about/skills/profiles/contact/clear)
│   ├── about/        AboutSection, Methodology (interactive timeline)
│   ├── skills/      Expertise
│   ├── profiles/    ProfileCard(s)
│   ├── contact/      ContactForm
│   └── ui/           Button, Badge, GlowCard, SectionHeading
├── pages/            Home, About, Contact
├── data/            site.ts, methodology.ts, skills.ts, profiles.ts — all copy lives here
├── hooks/            useMediaState (reduced-motion / hover / scroll), usePageMeta
└── lib/              motion.ts — shared Framer Motion variants
```
