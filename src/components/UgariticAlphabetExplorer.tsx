import { useState } from 'react';
import { BookOpen, Info } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import alphabetData from '../data/ugariticAlphabet.json';
import { useMuseumContent } from '../context/MuseumContentContext';

export function UgariticAlphabetExplorer() {
  const { language, t } = useMuseum();
  const { getReferencesByIds } = useMuseumContent();
  const isAr = language === 'ar';
  const [selectedOrder, setSelectedOrder] = useState<number>(1);
  const [activeExampleId, setActiveExampleId] = useState<string>(alphabetData.examples[0].id);

  const selectedLetter =
    alphabetData.letters.find((item) => item.order === selectedOrder) ?? alphabetData.letters[0];
  const activeExample =
    alphabetData.examples.find((ex) => ex.id === activeExampleId) ?? alphabetData.examples[0];
  const refs = getReferencesByIds(alphabetData.metadata.referenceIds);

  const rows = [1, 2, 3].map((rowNum) =>
    alphabetData.letters.filter((item) => item.row === rowNum)
  );

  return (
    <section
      aria-labelledby="ugaritic-alphabet-heading"
      className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-8"
    >
      <div className="space-y-2 border-b border-[#C5A46D]/18 pb-5">
        <p className="text-xs text-[#C5A46D]">
          {isAr
            ? `تجربة تفاعلية موثقة · وفق ترتيب اللوح ${alphabetData.metadata.sourceTablet}`
            : `Documented Interactive Lab · Following ${alphabetData.metadata.sourceTablet}`}
        </p>
        <h2
          id="ugaritic-alphabet-heading"
          className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]"
        >
          {isAr
            ? 'مستكشف الأبجدية الأوغاريتية (30 حرفاً)'
            : 'Ugaritic Alphabet Explorer (30 Signs)'}
        </h2>
        <p className="text-sm text-[#D8C8A8]/90 max-w-3xl leading-relaxed">
          {isAr
            ? 'تُرتّب الرموز أدناه من اليسار إلى اليمين في ثلاثة صفوف أفقية وفق الترتيب الشمالي الكنعاني المحفوظ في اللوح المدرسي RS 12.063 (KTU 5.6)، مع عرض النقل الصوتي العلمي المعتمد (Transliteration) ورمز Unicode الرسمي دون اختلاق نطق تخميني.'
            : 'The 30 cuneiform signs are arranged left-to-right across three horizontal registers matching the Northern Semitic order preserved on tablet RS 12.063 (KTU 5.6). Entries show standard scholarly consonantal transliteration and official Unicode code points without invented phonetic pronunciations.'}
        </p>
      </div>

      {/* Main Tablet Grid + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 3-Register Abecedary (explicitly LTR to mirror RS 12.063) */}
        <div
          className="lg:col-span-8 bg-[#1b1a17] border border-[#C5A46D]/25 p-5 md:p-6 space-y-4"
          dir="ltr"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9E9689] pb-2 border-b border-[#C5A46D]/14">
            <span>
              {isAr ? 'اتجاه القراءة على اللوح الأصلي: من اليسار إلى اليمين ←' : 'Reading direction on RS 12.063: Left to Right →'}
            </span>
            <span className="font-mono text-[#C5A46D]">U+10380 – U+1039D</span>
          </div>

          <div className="space-y-3">
            {rows.map((rowItems, rowIdx) => (
              <div key={rowIdx} className="space-y-1.5">
                <p className="text-[11px] text-[#9E9689] font-mono">
                  {isAr ? `الصف 0${rowIdx + 1}` : `Register 0${rowIdx + 1}`}
                </p>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {rowItems.map((letter) => {
                    const isSelected = letter.order === selectedLetter.order;
                    const inActiveWord = activeExample.letters.includes(letter.glyph);
                    return (
                      <button
                        key={letter.codePoint}
                        type="button"
                        onClick={() => setSelectedOrder(letter.order)}
                        aria-pressed={isSelected}
                        aria-label={`${letter.order}. ${letter.unicodeName} (${letter.transliteration})`}
                        className={`flex flex-col items-center justify-center py-2.5 px-1 border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#F5F1E8]'
                            : inActiveWord
                              ? 'bg-[#2a251d] border-[#C5A46D]/55 text-[#F5F1E8]'
                              : 'bg-[#252525] border-[#C5A46D]/16 text-[#D8C8A8] hover:border-[#C5A46D]/60'
                        }`}
                      >
                        <span className="text-xl md:text-2xl leading-none font-normal">
                          {letter.glyph}
                        </span>
                        <span className="text-[10px] font-mono mt-1.5 text-[#C5A46D]">
                          {letter.transliteration}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Word Divider Strip */}
          <div className="pt-4 border-t border-[#C5A46D]/14 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-xl text-[#C5A46D] bg-[#252525] border border-[#C5A46D]/25 px-3 py-1">
                {alphabetData.metadata.wordDivider.glyph}
              </span>
              <div className="space-y-0.5 text-start" dir={isAr ? 'rtl' : 'ltr'}>
                <p className="text-[#F5F1E8] font-medium">
                  {isAr ? 'فاصل الكلمات المسماري' : 'Ugaritic Word Divider'}
                </p>
                <p className="text-[#9E9689] font-mono text-[11px]">
                  {alphabetData.metadata.wordDivider.codePoint} · {alphabetData.metadata.wordDivider.unicodeName}
                </p>
              </div>
            </div>
            <p className="text-[11px] text-[#D8C8A8]/85 font-mono">
              𐎁𐎚𐎟𐎛𐎍 · <span className="text-[#C5A46D]">bt · ʾil</span>
            </p>
          </div>
        </div>

        {/* Selected Sign Inspector */}
        <aside className="lg:col-span-4 bg-[#252525] border border-[#C5A46D]/24 p-6 space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-[#C5A46D]/16 pb-4">
            <div className="space-y-1">
              <p className="text-xs text-[#C5A46D] tabular-nums">
                {isAr
                  ? `الرمز ${String(selectedLetter.order).padStart(2, '0')} من 30 · الصف 0${selectedLetter.row}`
                  : `Sign ${String(selectedLetter.order).padStart(2, '0')} of 30 · Register 0${selectedLetter.row}`}
              </p>
              <h3 className="text-base font-semibold text-[#F5F1E8] font-mono">
                {selectedLetter.unicodeName}
              </h3>
            </div>
            <div
              className="w-14 h-14 bg-[#191815] border border-[#C5A46D]/45 flex items-center justify-center text-3xl text-[#F5F1E8] shrink-0"
              dir="ltr"
            >
              {selectedLetter.glyph}
            </div>
          </div>

          <dl className="divide-y divide-[#C5A46D]/14 text-sm">
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-xs text-[#9E9689]">
                {isAr ? 'النقل العلمي (Transliteration)' : 'Academic Transliteration'}
              </dt>
              <dd className="text-lg font-mono text-[#C5A46D]" dir="ltr">
                {selectedLetter.transliteration}
              </dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-xs text-[#9E9689]">
                {isAr ? 'رمز الترميز القياسي' : 'Unicode Code Point'}
              </dt>
              <dd className="font-mono text-[#F5F1E8]" dir="ltr">
                {selectedLetter.codePoint}
              </dd>
            </div>
            <div className="py-3 space-y-1.5">
              <dt className="text-xs text-[#9E9689]">
                {isAr ? 'ملاحظة لغوية موثقة' : 'Documented Linguistic Note'}
              </dt>
              <dd className="text-xs text-[#D8C8A8]/90 leading-relaxed">
                {t(selectedLetter.note)}
              </dd>
            </div>
          </dl>

          <div className="bg-[#1b1a18] border border-[#C5A46D]/18 p-3.5 flex items-start gap-2.5 text-[11px] text-[#9E9689] leading-relaxed">
            <Info className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
            <span>
              {isAr
                ? 'تمثل الرموز نظاماً صامتياً (Abjad) دون تدوين الحركات المستقلة، باستثناء ثلاث صيغ للهمزة. قد تعتمد طريقة عرض الخطوط المسمارية على دعم جهازك لمجموعة Unicode U+10380.'
                : 'These signs represent a consonantal abjad without independent vowel letters (apart from three aleph forms). Glyph rendering depends on local OS/browser font support for Unicode block U+10380.'}
            </span>
          </div>
        </aside>
      </div>

      {/* Verified Lexical Examples */}
      <div className="bg-[#191816] border border-[#C5A46D]/18 p-6 md:p-7 space-y-5">
        <div className="space-y-1">
          <p className="text-xs text-[#C5A46D]">
            {isAr ? 'أمثلة معجمية موثقة (تُظلّل حروفها في الجدول أعلاه)' : 'Verified Lexical Examples (Highlighted in Grid Above)'}
          </p>
          <p className="text-xs text-[#9E9689]">
            {isAr
              ? 'مستمدة من معجم اللغة الأوغاريتية في التقليد الأبجدي (del Olmo Lete & Sanmartín) ونصوص KTU.'
              : 'Drawn from A Dictionary of the Ugaritic Language in the Alphabetic Tradition (del Olmo Lete & Sanmartín) and KTU.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {alphabetData.examples.map((ex) => {
            const isActive = ex.id === activeExample.id;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setActiveExampleId(ex.id);
                  const firstMatch = alphabetData.letters.find((l) => l.glyph === ex.letters[0]);
                  if (firstMatch) setSelectedOrder(firstMatch.order);
                }}
                aria-pressed={isActive}
                className={`text-start p-4 border transition-colors cursor-pointer space-y-2 ${
                  isActive
                    ? 'bg-[#252525] border-[#C5A46D]'
                    : 'bg-[#1e1d1a] border-[#C5A46D]/16 hover:border-[#C5A46D]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2" dir="ltr">
                  <span className="text-2xl text-[#F5F1E8] tracking-wider">{ex.glyphs}</span>
                  <span className="text-sm font-mono text-[#C5A46D]">{ex.transliteration}</span>
                </div>
                <p className="text-sm font-semibold text-[#F5F1E8]">{t(ex.meaning)}</p>
                <p className="text-[11px] text-[#9E9689] leading-relaxed">{t(ex.context)}</p>
              </button>
            );
          })}
        </div>

        {refs.length > 0 && (
          <div className="pt-4 border-t border-[#C5A46D]/12 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9E9689]">
            <BookOpen className="w-3.5 h-3.5 text-[#C5A46D]" />
            <span>{isAr ? 'مراجع الأبجدية:' : 'Alphabet references:'}</span>
            {refs.map((ref, idx) => (
              <span key={ref.id} className="inline-flex items-center gap-1.5">
                {idx > 0 && <span aria-hidden="true">·</span>}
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
      </div>
    </section>
  );
}
