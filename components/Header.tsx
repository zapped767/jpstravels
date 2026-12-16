'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Ramayana Trail', href: '/ramayana-trail' },
  { label: 'Tour Packages', href: '/packages' },
  { label: 'Our Story', href: '/about' },
];

export default function Header() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const open = openFor === pathname;
const mobileDrawer = useRef<HTMLDialogElement>(null);

useEffect(() => {
  const dialog = mobileDrawer.current;
  if (!dialog) return;

  const desktop = window.matchMedia("(min-width: 1024px)");

  function syncDrawer() {
    if (!dialog) return;

    if (open && desktop.matches) {
      setOpenFor(null);
    }

    if (open && !desktop.matches && !dialog.open) {
      dialog.showModal();
    } else if ((!open || desktop.matches) && dialog.open) {
      dialog.close();
    }
  }

  syncDrawer();
  desktop.addEventListener("change", syncDrawer);
  return () => desktop.removeEventListener("change", syncDrawer);
}, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenFor(null);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-deep/5 bg-white/95 backdrop-blur-xl">
      <div className="container-main flex h-[70px] items-center justify-between gap-4 lg:h-[83px]">
        <Link href="/" onClick={() => setOpenFor(null)} aria-label="JPS Sri Lankan Tourshome" className="flex shrink-0 items-center gap-2.5">
          <Image src="/images/JPS Sri Lankan Tours Logo.png" width={77} height={51} alt="" className="h-auto w-[62px] object-contain sm:w-[70px]" priority />
          <div className="border-l border-slate-200 pl-2.5 leading-tight">
            <span className="block text-base font-bold tracking-tight text-deep sm:text-[18px]">JPS <span className="text-navy">Sri Lankan Tours</span></span>
            <span className="mt-0.5 block text-[8px] font-semibold uppercase tracking-[.21em] text-slate-600">Sri Lanka</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-[clamp(13px,2vw,30px)] lg:flex" aria-label="Main navigation">
          {links.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined} className={`relative py-3 text-[12px] font-semibold transition-colors hover:text-navy ${isActive(href) ? 'text-navy after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:rounded-full after:bg-yellow' : 'text-slate-700'}`}>{label}</Link>
          ))}
        </nav>
        <Link href="/contact" className="btn-yellow hidden lg:inline-flex">Plan my trip <ArrowUpRight size={16} /></Link>
        <button
  ref={menuButton}
  type="button"
  aria-label="Open menu"
  aria-expanded={open}
  aria-controls="mobile-nav"
  aria-haspopup="dialog"
  onClick={() => setOpenFor(pathname)}
  className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full text-deep hover:bg-slate-100 lg:hidden"
>
  <span aria-hidden="true" className="flex w-[22px] flex-col items-end gap-[4px]">
    <span className="h-[3px] w-full rounded-full bg-current" />
    <span className="h-[3px] w-[13px] rounded-full bg-current" />
    <span className="h-[3px] w-full rounded-full bg-current" />
  </span>
</button>
      </div>
    <dialog
  ref={mobileDrawer}
  id="mobile-nav"
  aria-labelledby="mobile-menu-title"
  onCancel={(event) => {
    event.preventDefault();
    setOpenFor(null);
  }}
  onClick={(event) => {
    if (event.target === event.currentTarget) setOpenFor(null);
  }}
  className="fixed inset-y-0 left-auto right-0 m-0 h-[100dvh] max-h-none w-[min(84vw,360px)] max-w-none overflow-y-auto rounded-l-[28px] bg-white p-0 text-deep shadow-2xl backdrop:bg-deep/45 lg:hidden"
>
  <div className="flex min-h-full flex-col px-5 pb-6 pt-4">
    <button
      type="button"
      autoFocus
      aria-label="Close menu"
      onClick={() => setOpenFor(null)}
      className="grid h-[44px] w-[44px] place-items-center self-end rounded-full bg-slate-100 text-deep"
    >
      <X size={20} />
    </button>

    <div className="mb-5 mt-2 border-b border-slate-200 pb-5">
      <p id="mobile-menu-title" className="text-[19px] font-bold leading-tight">
        JPS Sri Lankan Tours
      </p>
    </div>

    <nav aria-label="Mobile navigation" className="grid gap-1">
      {links.map(({ label, href }) => {
        const active = pathname === href ||
          (href !== "/" && pathname.startsWith(`${href}/`));

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            onClick={() => setOpenFor(null)}
            className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${
              active ? "bg-blue-50 text-navy" : "hover:bg-slate-50"
            }`}
          >
            {label}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        );
      })}
    </nav>

    <div className="mt-auto pt-8">
      <Link
        href="/contact"
        onClick={() => setOpenFor(null)}
        className="btn-yellow w-full"
      >
        Plan my trip <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </div>
  </div>
</dialog>
    </header>
  );
}
