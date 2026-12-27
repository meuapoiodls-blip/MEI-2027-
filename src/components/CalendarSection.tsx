import { ArrowUpRight } from 'lucide-react';
import { CALENDAR_GROUPS } from '../data/guideData';

interface CalendarSectionProps {
  onOpenCard: (cardId: string) => void;
}

export function CalendarSection({ onOpenCard }: CalendarSectionProps) {
  return (
    <section aria-labelledby="calendar-title" className="space-y-5">
      <div>
        <h2 id="calendar-title" className="text-xl sm:text-2xl font-bold text-slate-900">
          Calendário MEI 2027
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Datas e rotinas principais organizadas por mês para consulta rápida no escritório.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CALENDAR_GROUPS.map((group) => (
          <article
            key={group.id}
            className={`rounded-2xl bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.05)] border border-slate-200/70 ${
              group.id === 'cal-jan' || group.id === 'cal-recorrente' ? 'md:col-span-2' : ''
            }`}
          >
            <h3 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
              {group.monthLabel}
            </h3>

            <ul className="mt-3 divide-y divide-slate-100">
              {group.entries.map((entry) => (
                <li
                  key={entry.id}
                  className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5"
                >
                  <div className="sm:w-40 shrink-0">
                    <span className="text-sm font-bold text-[#1D63FF] tabular-nums">
                      {entry.dateLabel}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm sm:text-[15px] font-semibold text-slate-900">
                      {entry.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {entry.description}
                    </p>
                    {entry.relatedCardId && (
                      <button
                        type="button"
                        onClick={() => onOpenCard(entry.relatedCardId!)}
                        className="mt-1.5 inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#1D63FF] hover:text-[#154FD1] transition-colors cursor-pointer"
                      >
                        <span>Ver cartão relacionado</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
