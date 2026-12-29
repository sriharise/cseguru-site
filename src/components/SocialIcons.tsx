import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

const SocialIcons: React.FC = () => {
  const links = [
    { href: "https://www.instagram.com/cseguru_official/", label: "Instagram", icon: FaInstagram },
    { href: "https://www.facebook.com/cseguru.official", label: "Facebook", icon: FaFacebookF },
    { href: "https://www.youtube.com/@cseguru", label: "YouTube", icon: FaYoutube },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {links.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`CSE Guru on ${label}`}
          className="grid h-11 w-11 place-items-center rounded-xl border border-slate-700 bg-slate-900 text-lg text-slate-300 transition hover:border-amber-400/60 hover:bg-slate-800 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;