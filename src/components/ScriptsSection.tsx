import { WHATSAPP_SCRIPTS } from '../data/guideData';
import type { WhatsappScript } from '../types/guide';
import { CopyButton } from './CopyButton';

interface ScriptsSectionProps {
  scripts?: WhatsappScript[];
}

function renderMessageWithHighlights(message: string) {
  const parts = message.split(/(\[[^\]]+\])/g);
  return parts.map((part, index) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={`${index}-${part}`}
          className="font-semibold text-[#1D63FF] bg-[#EEF4FF] px-1 rounded"
        >
          {part}
        </span>
      );
    }
    return <span key={`${index}-${part}`}>{part}</span>;
  });
}

export function ScriptsSection({ scripts = WHATSAPP_SCRIPTS }: ScriptsSectionProps) {
  return (
    <section aria-labelledby="scripts-title" className="space-y-5">
      <div>
        <h2 id="scripts-title" className="text-xl sm:text-2xl font-bold text-slate-900">
          Scripts de WhatsApp prontos
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Mensagens curtas e profissionais. Substitua os campos em{' '}
          <span className="font-semibold text-[#1D63FF]">[colchetes]</span> antes de enviar ao
          cliente.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {scripts.map((script) => (
          <article
            key={script.id}
            className="flex flex-col rounded-2xl bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.05)] border border-slate-200/70"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 tabular-nums">
                  Script {String(script.number).padStart(2, '0')}
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{script.title}</h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">{script.summary}</p>
              </div>
              <CopyButton text={script.message} label="Copiar" copiedLabel="Copiado" />
            </div>

            <div className="mt-4 flex-1 rounded-xl bg-[#F7FAFF] border border-slate-200/80 p-4 text-sm leading-relaxed text-slate-800 whitespace-pre-line">
              {renderMessageWithHighlights(script.message)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
