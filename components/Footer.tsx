import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT, whatsapp } from "@/lib/data";

const exploreLinks = [
  { label: "Destinations", href: "/destinations" },
  { label: "Ramayana Trail", href: "/ramayana-trail" },
  { label: "Tour Packages", href: "/packages" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const phoneHref = `tel:${CONTACT.phone.replace(/\s/g, "")}`;
  const emailHref = `mailto:${CONTACT.email}`;

  const contactIcons = [
    {
      label: "Chat on WhatsApp",
      href: whatsapp("Hello JPS Sri Lankan Tours! I’d like to plan a trip."),
      icon: MessageCircle,
      external: true,
    },
    { label: "Call JPS Sri Lankan Tours", href: phoneHref, icon: Phone },
    { label: "Email JPS Sri Lankan Tours", href: emailHref, icon: Mail },
  ];

  return (
    <footer className="on-dark border-t-4 border-yellow bg-deep text-white">
      <div className="container-main pb-4 pt-6 sm:pb-5 sm:pt-9">
        <div className="grid gap-5 md:grid-cols-[1.1fr_1fr] md:gap-x-10 lg:grid-cols-[1.2fr_.8fr_1fr]">
          <div className="md:row-span-2 lg:row-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative h-[48px] w-[68px] shrink-0 rounded-xl bg-white sm:h-[58px] sm:w-[84px]">
                <Image
                  src="/images/JPS Sri Lankan Tours Logo.png"
                  alt=""
                  fill
                  sizes="(max-width: 639px) 68px, 84px"
                  className="object-contain p-1"
                />
              </span>
              <span className="text-sm font-bold leading-5 sm:text-base">
                JPS <span className="text-yellow">Sri Lankan Tours</span>
              </span>
            </Link>

            <p className="mt-2.5 font-display text-[26px] leading-none sm:text-[34px]">
              Private journeys <em className="text-yellow">across Sri Lanka.</em>
            </p>

            <div className="mt-3 flex gap-2">
              {contactIcons.map(({ label, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="grid h-[44px] w-[44px] place-items-center rounded-full border border-white/20 text-yellow transition-colors hover:border-yellow hover:bg-yellow hover:text-deep"
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[10px] font-bold uppercase tracking-[.18em] text-yellow">
              Explore
            </h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-3 text-[12px] text-blue-100 lg:grid-cols-1">
              {exploreLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-[28px] items-center hover:text-yellow"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[.18em] text-yellow">
              Contact
            </h2>
            <address className="mt-2 grid gap-2 text-[12px] not-italic leading-5 text-blue-100">
              <a
                href={CONTACT.map}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 hover:text-white"
              >
                <MapPin size={15} className="mt-0.5 shrink-0 text-yellow" aria-hidden="true" />
                {CONTACT.address}
              </a>
              <a href={phoneHref} className="flex items-center gap-2 hover:text-white">
                <Phone size={15} className="shrink-0 text-yellow" aria-hidden="true" />
                {CONTACT.phone}
              </a>
              <a href={emailHref} className="flex items-start gap-2 hover:text-white">
                <Mail size={15} className="mt-0.5 shrink-0 text-yellow" aria-hidden="true" />
                <span className="min-w-0 break-words">{CONTACT.email}</span>
              </a>
            </address>
          </div>
        </div>

        <p className="mt-4 border-t border-white/15 pt-3 text-[11px] text-blue-100">
          © {new Date().getFullYear()} JPS Sri Lankan Tours
        </p>
      </div>
    </footer>
  );
}