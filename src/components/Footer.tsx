import { Github, Linkedin, Instagram, Youtube } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/yand06",
      ariaLabel: "Visit my GitHub profile",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/supriyandi-la-awe",
      ariaLabel: "Connect with me on LinkedIn",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/yand_la",
      ariaLabel: "Follow me on Instagram",
    },
    {
      name: "YouTube",
      icon: Youtube,
      url: "https://www.youtube.com/",
      ariaLabel: "Visit my YouTube channel",
    },
  ];

  return (
    <footer className="mx-auto w-full max-w-[1200px] px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:px-6 sm:pb-10">
      <div className="mt-14 flex flex-col items-center gap-5 border-t border-border/70 pt-10">
        <nav
          aria-label="Social media links"
          className="flex items-center justify-center gap-2"
        >
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-dim transition-colors hover:bg-secondary/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <link.icon className="h-6 w-6" />
            </a>
          ))}
        </nav>

        <p className="text-center text-sm text-dim">
          © {currentYear} Supriyandi La Awe. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
