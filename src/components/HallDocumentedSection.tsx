import { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';
import { recordQuizAttempt } from '../lib/museumWrites';
import type { CertaintyLevel, HallData } from '../types/museum';
import { RevealOnScroll } from './RevealOnScroll';
import { UgariticAlphabetExplorer } from './UgariticAlphabetExplorer';
import { MariGeographyDiagram } from './MariGeographyDiagram';
import { PalmyraCaravanJourney } from './PalmyraCaravanJourney';
import { RomanByzantineInteractive } from './RomanByzantineInteractive';
import { SyrianHeritageInteractive } from './SyrianHeritageInteractive';

interface HallDocumentedSectionProps {
  hall: HallData;
}

const CERTAINTY_META: Record<
  CertaintyLevel,
  { ar: string; en: string; textClass: string }
> = {
  confirmed: {
    ar: 'تاريخ مؤكد',
    en: 'Confirmed date',
    textClass: 'text-[#C5A46D]',
  },
  approximate: {
    ar: 'تقديري',
    en: 'Approximate',
    textClass: 'text-[#D8C8A8]',
  },
  debated: {
    ar: 'موضع جدل بحثي',
    en: 'Scholarly debate',
    textClass: 'text-[#F5F1E8]',
  },
  unverified: {
    ar: 'غير متحقق',
    en: 'Unverified',
    textClass: 'text-[#9E9689]',
  },
};

export function HallDocumentedSection({ hall }: HallDocumentedSectionProps) {
  const { language, t } = useMuseum();
  const { getReferencesByIds } = useMuseumContent();
  const isAr = language === 'ar';
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const content = hall.documentedContent;
  if (!content) return null;

  const hallReferences = getReferencesByIds(content.referenceIds);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev, [questionId]: optionIndex };
      if (
        Object.keys(next).length === content.discoverQuestions.length &&
        Object.keys(prev).length < content.discoverQuestions.length
      ) {
        const score = content.discoverQuestions.reduce(
          (acc, q) => acc + (next[q.id] === q.correctIndex ? 1 : 0),
          0
        );
        void recordQuizAttempt({
          hallId: hall.id,
          score,
          total: content.discoverQuestions.length,
        });
      }
      return next;
    });
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = content.discoverQuestions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <div className="space-y-20">
      {/* 1. Six Structured Historical Sections */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-10">
        <div className="space-y-2 border-b border-[#C5A46D]/18 pb-5">
          <p className="text-xs text-[#C5A46D]">
            {t(content.verifiedBadgeNote)}
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
            {isAr ? 'الملف التاريخي والأثري الموثق' : 'Documented Historical Dossier'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {content.sections.map((section, idx) => {
            const sectionRefs = getReferencesByIds(section.referenceIds);
            return (
              <RevealOnScroll key={section.id} delayMs={idx * 40}>
                <article className="bg-[#252525] border border-[#C5A46D]/18 p-6 md:p-7 h-full flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <h3 className="text-xl font-semibold text-[#F5F1E8] leading-snug">
                      {t(section.title)}
                    </h3>
                    <p className="text-sm md:text-[15px] text-[#D8C8A8]/92 leading-[1.85]">
                      {t(section.body)}
                    </p>

                    {section.highlights && section.highlights.length > 0 && (
                      <ul className="space-y-2 pt-2 border-t border-[#C5A46D]/12 text-sm text-[#F5F1E8]/90">
                        {section.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              className="text-[#C5A46D] text-xs mt-1 shrink-0"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                            <span>{t(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.certaintyNote && (
                      <div className="bg-[#1b1a18] border border-[#C5A46D]/20 p-3.5 flex items-start gap-2.5 text-xs text-[#D8C8A8]/90 leading-relaxed">
                        <AlertCircle className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                        <span>{t(section.certaintyNote)}</span>
                      </div>
                    )}
                  </div>

                  {sectionRefs.length > 0 && (
                    <div className="pt-3 border-t border-[#C5A46D]/12 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#9E9689]">
                      <span>{isAr ? 'المراجع:' : 'Sources:'}</span>
                      {sectionRefs.map((ref, refIdx) => (
                        <span key={ref.id} className="inline-flex items-center gap-1">
                          {refIdx > 0 && <span aria-hidden="true">·</span>}
                          <button
                            type="button"
                            onClick={() => {
                              document
                                .getElementById(`ref-${ref.id}`)
                                ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }}
                            className="text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-2 transition-colors cursor-pointer"
                          >
                            {t(ref.authorOrInstitution).split('—')[0].trim()}
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Transparent Media & Verification Boundary Note */}
        <div className="bg-[#191816] border border-[#C5A46D]/18 p-6 md:p-7 space-y-4">
          <div className="space-y-1.5">
            <p className="text-xs text-[#C5A46D]">
              {isAr ? 'حدود التوثيق ومصدر الوسائط' : 'Verification Limits & Media Credits'}
            </p>
            <p className="text-sm text-[#D8C8A8]/90 leading-relaxed">
              {t(content.mediaCreditNote)}
            </p>
          </div>
          <div className="border-t border-[#C5A46D]/12 pt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#9E9689]">
            {content.unverifiedNotes.map((note, idx) => (
              <p key={idx} className="leading-relaxed">
                <span className="text-[#C5A46D] me-1.5">—</span>
                {t(note)}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Chronological Milestones Timeline */}
      <section className="bg-[#191816] border-y border-[#C5A46D]/16 py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs text-[#C5A46D]">
              {isAr ? 'التسلسل الزمني الموثق' : 'Documented Chronology'}
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
              {isAr ? 'خط زمني لأبرز المحطات التاريخية' : 'Key Historical Milestones Timeline'}
            </h2>
            <p className="text-sm text-[#D8C8A8]/85 leading-relaxed">
              {isAr
                ? 'تم تمييز درجة اليقين التاريخي لكل محطة بين تواريخ مؤكدة وتواريخ تقريبية وقضايا لا تزال قيد الجدل البحثي.'
                : 'Each milestone explicitly notes whether the date is confirmed, approximate, or subject to ongoing scholarly debate.'}
            </p>
          </div>

          <ol className="divide-y divide-[#C5A46D]/16 border-t border-b border-[#C5A46D]/16">
            {content.timeline.map((entry) => {
              const certainty = CERTAINTY_META[entry.certainty];
              return (
                <li
                  key={entry.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
                >
                  <div className="md:col-span-3 space-y-1">
                    <p className="text-base font-semibold text-[#C5A46D] tabular-nums">
                      {t(entry.dateLabel)}
                    </p>
                    <p className={`text-xs ${certainty.textClass}`}>
                      {isAr ? certainty.ar : certainty.en}
                    </p>
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="text-lg font-semibold text-[#F5F1E8]">
                      {t(entry.title)}
                    </h3>
                    <p className="text-sm text-[#D8C8A8]/85 leading-relaxed">
                      {t(entry.summary)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Optional Hall-Specific Interactive Module */}
      {content.interactiveModule === 'ugaritic-alphabet' && (
        <UgariticAlphabetExplorer />
      )}
      {content.interactiveModule === 'mari-euphrates-map' && (
        <MariGeographyDiagram />
      )}
      {content.interactiveModule === 'palmyra-caravan' && (
        <PalmyraCaravanJourney />
      )}
      {content.interactiveModule === 'roman-byzantine-city' && (
        <RomanByzantineInteractive />
      )}
      {content.interactiveModule === 'syrian-heritage-journey' && (
        <SyrianHeritageInteractive />
      )}

      {/* 3. Interactive "Discover Yourself" Questions */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#C5A46D]/16 pb-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
              <HelpCircle className="w-4 h-4" />
              <span>{isAr ? 'مراجعة تفاعلية للمحتوى' : 'Reflective Content Check'}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
              {isAr ? 'اكتشف بنفسك' : 'Discover Yourself'}
            </h2>
            <p className="text-sm text-[#D8C8A8]/85">
              {isAr
                ? `أسئلة تفاعلية مرتبطة مباشرة بالمحتوى الموثق داخل قاعة ${t(hall.title)} لاختبار استيعابك دون الحاجة لأي خدمات خارجية.`
                : `Interactive questions grounded directly in the verified content of ${t(hall.title)}—fully local with no external services.`}
            </p>
          </div>

          {answeredCount > 0 && (
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-xs text-[#C5A46D] tabular-nums">
                {isAr
                  ? `النتيجة: ${correctCount} / ${content.discoverQuestions.length}`
                  : `Score: ${correctCount} / ${content.discoverQuestions.length}`}
              </span>
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1.5 text-xs text-[#D8C8A8] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة المحاولة' : 'Reset'}</span>
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.discoverQuestions.map((question, qIdx) => {
            const chosen = selectedAnswers[question.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === question.correctIndex;

            return (
              <article
                key={question.id}
                className="bg-[#252525] border border-[#C5A46D]/18 p-6 space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <p className="text-xs text-[#C5A46D] tabular-nums">
                    {isAr ? `السؤال 0${qIdx + 1}` : `Question 0${qIdx + 1}`}
                  </p>
                  <h3 className="text-base md:text-lg font-semibold text-[#F5F1E8] leading-snug">
                    {t(question.prompt)}
                  </h3>

                  <div className="space-y-2.5">
                    {question.options.map((opt, optIdx) => {
                      const selected = chosen === optIdx;
                      const correctOpt = optIdx === question.correctIndex;
                      let stateClasses =
                        'bg-[#1b1a18] border-[#C5A46D]/18 text-[#D8C8A8] hover:border-[#C5A46D]/60';
                      if (isAnswered) {
                        if (correctOpt) {
                          stateClasses =
                            'bg-[#C5A46D]/16 border-[#C5A46D] text-[#F5F1E8]';
                        } else if (selected && !correctOpt) {
                          stateClasses =
                            'bg-[#382320] border-[#a86258] text-[#F5F1E8]';
                        } else {
                          stateClasses =
                            'bg-[#1b1a18] border-[#C5A46D]/10 text-[#9E9689]';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(question.id, optIdx)}
                          className={`w-full text-start px-4 py-3 text-sm border transition-colors cursor-pointer ${stateClasses}`}
                        >
                          {t(opt)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isAnswered && (
                  <div className="pt-4 border-t border-[#C5A46D]/14 space-y-1.5 text-sm">
                    <p
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isCorrect ? 'text-[#C5A46D]' : 'text-[#D8C8A8]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isCorrect
                        ? isAr
                          ? 'إجابة صحيحة'
                          : 'Correct'
                        : isAr
                          ? 'إجابة غير دقيقة — راجع التوضيح:'
                          : 'Not quite — review note:'}
                    </p>
                    <p className="text-[#D8C8A8]/90 leading-relaxed text-xs md:text-sm">
                      {t(question.explanation)}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Verified Institutional References for this Hall */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-6">
        <div className="space-y-1.5 border-b border-[#C5A46D]/16 pb-5">
          <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
            <BookOpen className="w-4 h-4" />
            <span>{isAr ? 'التوثيق والمصادر المعتمدة' : 'Verified Sources'}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
            {isAr ? `مراجع قاعة ${t(hall.title)}` : `References for ${t(hall.title)}`}
          </h2>
        </div>

        <div className="divide-y divide-[#C5A46D]/14 border-t border-b border-[#C5A46D]/14">
          {hallReferences.map((ref) => (
            <article
              key={ref.id}
              id={`ref-${ref.id}`}
              className="py-5 flex flex-col md:flex-row md:items-start justify-between gap-4 scroll-mt-24"
            >
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5A46D]">
                  <span>{t(ref.sourceType)}</span>
                  {ref.yearNote && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{t(ref.yearNote)}</span>
                    </>
                  )}
                </div>
                <h3 className="text-base font-semibold text-[#F5F1E8]">
                  {t(ref.title)}
                </h3>
                <p className="text-sm text-[#D8C8A8]">
                  {t(ref.authorOrInstitution)}
                </p>
                <p className="text-xs text-[#9E9689] leading-relaxed">
                  {t(ref.verificationNote)}
                </p>
                {ref.urlStatusNote && (
                  <p className="text-[11px] text-[#C5A46D]/85 leading-relaxed">
                    {t(ref.urlStatusNote)}
                  </p>
                )}
              </div>

              {ref.url ? (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-4 whitespace-nowrap shrink-0 self-start"
                >
                  <span>{isAr ? 'فتح المرجع الرسمي' : 'Open Official Source'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs text-[#9E9689] whitespace-nowrap shrink-0 self-start">
                  {isAr ? 'مرجع مطبوع / معرّف علمي' : 'Print / archival identifier'}
                </span>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
