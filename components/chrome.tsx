'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useHC } from '@/lib/state';
import { CLOSE, PREORDER_CUT } from '@/lib/data';
import Lang from './Lang';

export function Header() {
  const { count, setOpen, sound, setSound, bump, mode, now, peek } = useHC();
  const bar = peek || mode === 'open' ? 'pre-order tomorrow’s croissants till 21:00 ;)' : mode === 'sunrise' ? 'ovens warming up. doors open at 7 ;)' : now >= CLOSE && now < PREORDER_CUT ? 'closed for today. pre-order for tomorrow till 21:00 ;)' : 'pre-orders closed at 21:00. see you at 7 ;)';
  const [wob, setWob] = useState(false);
  useEffect(() => { if (!bump) return; setWob(true); const t = setTimeout(() => setWob(false), 500); return () => clearTimeout(t); }, [bump]);
  return (
    <>
      <div className="topbar">
        {bar}
      </div>
      <header className="header wrap">
        <Link href="/" className="brand" aria-label="heavy cream, home">
          <span className="logo">heavy cream</span>
          <span className="mono">bakery &amp; coffee, dalston</span>
        </Link>
        <div className="header-right">
          <Lang />
          <button className="ding" role="switch" aria-checked={sound} onClick={() => setSound(!sound)}>
            <span className="small">listen for dings</span>
            <span className="toggle" aria-hidden><span /></span>
          </button>
          <button className={`boxicon ${wob ? 'wob' : ''}`} data-box-target onClick={() => setOpen(true)} aria-label={`your box, ${count} item${count === 1 ? '' : 's'}`}>
            <span className="lid" aria-hidden />
            <span className="badge" aria-hidden>{count}</span>
          </button>
        </div>
      </header>
    </>
  );
}

const LINKS = [['/menu/', 'menu'], ['/cakes/', 'cakes'], ['/coffee/', 'coffee'], ['/about/', 'about'], ['/about/#find-us', 'find us']] as const;

export function NavPill() {
  const path = usePathname();
  const { count, setOpen } = useHC();
  // hides while you scroll down so it never sits on the content, comes back when you scroll up
  const [hid, setHid] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY; const end = y + innerHeight > document.documentElement.scrollHeight - 160;
      if (Math.abs(y - last) > 6) { setHid(y > last && y > 120 && !end); last = y; }
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <nav className={`navpill${hid ? ' hid' : ''}`} aria-label="main">
      {LINKS.map(([h, l]) => (
        <Link key={l} href={h} aria-current={h.startsWith(path) && path !== '/' && !h.includes('#') ? 'page' : undefined} className={l === 'find us' || l === 'about' ? 'hide-m' : ''}>{l}</Link>
      ))}
      <Link href="/about/" className="show-m">more</Link>
      <button className="navbox" onClick={() => setOpen(true)}>box {count}</button>
    </nav>
  );
}
