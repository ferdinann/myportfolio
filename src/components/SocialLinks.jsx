import {
  Linkedin,
  Github,
  Instagram,
  Youtube,
  ExternalLink,
} from "lucide-react";

const TikTokIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
  </svg>
);

const socialLinks = [
  {
    name: "LinkedIn",
    displayName: "Let's Connect",
    subText: "linkedin.com/in/ferdinanta",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/ferdinanta/",
    isPrimary: true,
  },
  {
    name: "GitHub",
    displayName: "GitHub",
    subText: "@ferdinann",
    icon: Github,
    url: "https://github.com/ferdinann/",
  },
  {
    name: "Instagram",
    displayName: "Instagram",
    subText: "@ferdinan_ginting28",
    icon: Instagram,
    url: "https://www.instagram.com/ferdinannginting",
  },
  {
    name: "YouTube",
    displayName: "YouTube",
    subText: "@ferdinantaginting2698",
    icon: Youtube,
    url: "https://www.youtube.com/@ferdinantaginting2698",
  },
  {
    name: "TikTok",
    displayName: "TikTok",
    subText: "@ferdinantagintin34",
    icon: TikTokIcon,
    url: "https://www.tiktok.com/@.py696",
  },
];

const SocialLinks = () => {
  const linkedIn = socialLinks.find((link) => link.isPrimary);
  const otherLinks = socialLinks.filter((link) => !link.isPrimary);

  return (
    <div className="w-full space-y-5">
      <div>
        <h3 className="font-serif text-2xl font-semibold text-[#1F1B18]">
          Connect With Me
        </h3>
        <p className="text-xs sm:text-sm text-[#685E54] mt-1">
          Find my repositories, professional profile, and latest updates.
        </p>
      </div>

      {/* Primary LinkedIn Row */}
      <a
        href={linkedIn.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between p-4 rounded-xl bg-[#EAE3D7]/60 border border-[#D8CFC2] hover:border-[#7D5A3C] transition-colors duration-150"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#FBF9F5] border border-[#D8CFC2] flex items-center justify-center shrink-0">
            <linkedIn.icon className="w-5 h-5 text-[#7D5A3C]" />
          </div>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-semibold text-[#1F1B18] group-hover:text-[#7D5A3C] transition-colors">
              {linkedIn.displayName}
            </p>
            <p className="text-xs text-[#685E54] truncate">
              {linkedIn.subText}
            </p>
          </div>
        </div>
        <ExternalLink className="w-4 h-4 text-[#8C7F73] group-hover:text-[#1F1B18] transition-colors shrink-0" />
      </a>

      {/* Secondary Links Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {otherLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F4F0E8]/60 border border-[#D8CFC2] hover:border-[#7D5A3C] transition-colors duration-150"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[#FBF9F5] border border-[#D8CFC2] flex items-center justify-center text-[#5A5047] group-hover:text-[#7D5A3C] transition-colors shrink-0">
                <link.icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1F1B18] truncate">
                  {link.displayName}
                </p>
                <p className="text-xs text-[#685E54] truncate">
                  {link.subText}
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-[#8C7F73] group-hover:text-[#1F1B18] transition-colors shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialLinks;