import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SKILLS } from '../data/content';
import { useI18n } from '../lib/i18n';
import { Icon, LogoBox, useMedia } from './ui';
import { SectionHead } from './Projects';

const CAT_LOGO: Record<string, string> = { net: 'wireshark', sys: 'linux', cloud: 'azure', dev: 'react', db: 'postgresql', hw: 'zebra', ia: 'claude', prod: 'm365' };

const GRID = 'grid grid-cols-2 gap-2 max-[349px]:grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 lg:gap-2.5 xl:grid-cols-5';
const ITEM = 'flex min-h-[62px] items-center gap-3 rounded-[18px] border border-line px-3 py-2.5 text-sm leading-tight font-medium';
const ITEM_LOGO = '!size-10 !rounded-xl [&>img]:!size-[26px]';

/** Móvil y tablet: todas las categorías a la vista, cada una se despliega. Se pueden abrir varias,
    así la lista no salta al abrir otra. */
function Accordion() {
  const { b } = useI18n();
  const cats = Object.keys(SKILLS);
  const [open, setOpen] = useState<string[]>([cats[0]]);
  const toggle = (c: string) => setOpen((o) => (o.includes(c) ? o.filter((x) => x !== c) : [...o, c]));
  return (
    <ul className="card divide-y divide-line !rounded-[24px]">
      {cats.map((c) => {
        const on = open.includes(c);
        return (
          <li key={c}>
            <h3>
              <button id={`sk-b-${c}`} aria-expanded={on} aria-controls={`sk-${c}`} onClick={() => toggle(c)}
                className="flex min-h-[66px] w-full items-center gap-3 px-4 py-3 text-left">
                <LogoBox id={CAT_LOGO[c]} className="!size-9 !rounded-[11px]" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[16.5px] leading-tight font-bold tracking-[-.01em]">{b(`cat.${c}`)}</span>
                  <span className="mt-0.5 block truncate font-sans text-[13px] font-normal tracking-normal text-muted">{SKILLS[c].map(([n]) => n).join(' · ')}</span>
                </span>
                <span className="text-[13px] font-semibold text-muted tabular-nums">{SKILLS[c].length}</span>
                <Icon name="chevronDown" className={`size-5 shrink-0 text-muted transition-transform duration-300 ${on ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div id={`sk-${c}`} role="region" aria-labelledby={`sk-b-${c}`} className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                  <ul className={`${GRID} px-3 pb-3.5`}>
                    {SKILLS[c].map(([n, id]) => <li key={n} className={`${ITEM} bg-surface-2`}><LogoBox id={id} className={ITEM_LOGO} />{n}</li>)}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

/** Ordenador: las ocho pestañas caben a la vista */
function Tabs() {
  const { b } = useI18n();
  const cats = Object.keys(SKILLS);
  const [cat, setCat] = useState('ia');
  return (
    <>
      <div role="tablist" className="mb-4 flex flex-wrap gap-1.5">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={c === cat} onClick={() => setCat(c)}
            className={`relative inline-flex h-[42px] items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${c === cat ? 'border-transparent text-bg' : 'border-line bg-surface text-muted hover:text-ink'}`}>
            {c === cat && <motion.span layoutId="skill-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span className="relative z-[1] inline-flex items-center gap-2"><LogoBox id={CAT_LOGO[c]} />{b(`cat.${c}`)}</span>
          </button>
        ))}
      </div>
      <p className="mb-3.5 min-h-[1.6em] text-[14.5px] text-muted">{b(`catdesc.${cat}`)}</p>
      <AnimatePresence mode="popLayout">
        <motion.ul key={cat} className={GRID}>
          {SKILLS[cat].map(([n, id], i) => (
            <motion.li key={n} initial={{ opacity: 0, y: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ delay: i * 0.03, duration: 0.35, ease: [0.16, 1, 0.3, 1] }} whileHover={{ y: -3 }}
              className={`${ITEM} bg-surface`}>
              <LogoBox id={id} className={ITEM_LOGO} />{n}
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </>
  );
}

export function Skills() {
  const { t } = useI18n();
  const desktop = useMedia('(min-width: 1024px)');
  return (
    <section id="habilidades" className="wrap pt-[72px] lg:pt-[120px]">
      <SectionHead kicker={t('sk_kicker')} title={t('sk_title')} intro={t('sk_intro')} />
      {desktop ? <Tabs /> : <Accordion />}
    </section>
  );
}
