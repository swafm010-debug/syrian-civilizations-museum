import { CheckCircle2, Clock } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';

export function AboutPage() {
  const { language, t, navigate } = useMuseum();
  const { content } = useMuseumContent();
  const isAr = language === 'ar';

  const phases = [
    {
      done: true,
      phaseAr: 'المرحلة الأولى (منفذة حالياً)',
      phaseEn: 'Phase 1 (Current Release)',
      descAr:
        'الهوية البصرية السينمائية، الصفحة الرئيسية، البهو الرئيسي مع حفظ التقدم، القاعات السبع المستقلة، الخريطة التخطيطية التفاعلية، المعرض الأثري، إعادة الزمن، المكتبة، وصفحة المشروع، مع دعم اللغتين العربية (RTL) والإنجليزية (LTR).',
      descEn:
        'Cinematic identity, Home page, Grand Lobby with persistent progress, 7 independent hall pages, offline schematic map, Artifact Gallery, Timeline, Library, About page, and Arabic RTL / English LTR support.',
    },
    {
      done: false,
      phaseAr: 'المرحلة الثانية (مخطط لها)',
      phaseEn: 'Phase 2 (Planned)',
      descAr:
        'إدراج المحتوى التاريخي الموثق بالكامل مع التواريخ الدقيقة والصور الأرشيفية وربط المراجع الأكاديمية المعتمدة.',
      descEn:
        'Populating verified historical dates, museum-grade archival photographs, and validated bibliographic citations.',
    },
    {
      done: false,
      phaseAr: 'المرحلة الثالثة (مخطط لها)',
      phaseEn: 'Phase 3 (Planned)',
      descAr:
        'تفعيل عارض Three.js للنماذج ثلاثية الأبعاد (GLB) داخل القاعات، وإضافة التسجيلات الصوتية والمرئية المحلية.',
      descEn:
        'Activating the Three.js GLB viewer inside each hall and attaching local audio and video narration.',
    },
    {
      done: false,
      phaseAr: 'المرحلة الرابعة (مخطط لها)',
      phaseEn: 'Phase 4 (Planned)',
      descAr:
        'بناء الشخصيات التاريخية التفاعلية وأنشطة تحدي عالم الآثار التعليمية.',
      descEn:
        'Implementing interactive historical figures and Archaeologist Challenge educational activities.',
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-20 space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-4 animate-museum-enter">
        <p className="text-xs text-[#C5A46D]">
          {isAr
            ? 'مسابقة الأسبوع البرمجي العربي · السياحة العربية'
            : 'Arab Code Week · Arab Tourism Theme'}
        </p>
        <h1
          className={`text-3xl md:text-5xl font-semibold text-[#F5F1E8] ${
            isAr ? '' : 'font-en-serif md:text-6xl'
          }`}
        >
          {isAr ? 'عن المشروع والفريق الطلابي' : 'About the Project & Team'}
        </h1>
        <p className="text-base md:text-lg text-[#D8C8A8]/90 leading-relaxed">
          {isAr
            ? 'يمثل متحف الحضارات السورية الافتراضي مبادرة طلابية من مدارس البيان النموذجية تهدف إلى توظيف تقنيات الويب الحديثة في التعريف بالتراث السوري وتجارب السياحة الثقافية الرقمية بأسلوب هادئ واحترافي، دون الاعتماد على أي خدمات مدفوعة أو مفاتيح API.'
            : 'The Syrian Civilizations Virtual Museum is a student initiative representing Al-Bayan Model Schools, applying modern web engineering to celebrate Syrian heritage and digital cultural tourism without paid APIs or cloud dependencies.'}
        </p>
      </header>

      {/* Institutional attribution strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-[#C5A46D]/18 py-8">
        <div>
          <p className="text-xs text-[#9E9689]">{isAr ? 'المؤسسة التعليمية' : 'Institution'}</p>
          <p className="text-lg font-semibold text-[#F5F1E8] mt-1">
            {isAr ? 'مدارس البيان النموذجية' : 'Al-Bayan Model Schools'}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#9E9689]">{isAr ? 'المسابقة' : 'Competition'}</p>
          <p className="text-lg font-semibold text-[#F5F1E8] mt-1">
            {isAr ? 'الأسبوع البرمجي العربي' : 'Arab Code Week'}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#9E9689]">{isAr ? 'المحور' : 'Theme'}</p>
          <p className="text-lg font-semibold text-[#C5A46D] mt-1">
            {isAr ? 'السياحة العربية' : 'Arab Tourism'}
          </p>
        </div>
      </section>

      {/* Roadmap */}
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs text-[#C5A46D]">
            {isAr ? 'خارطة التطوير' : 'Implementation Roadmap'}
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
            {isAr ? 'مراحل بناء المتحف' : 'Project Phases'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {phases.map((phase) => (
            <article
              key={phase.phaseEn}
              className="bg-[#252525] border border-[#C5A46D]/18 p-7 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
                {phase.done ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Clock className="w-4 h-4 text-[#9E9689]" />
                )}
                <span className={phase.done ? 'text-[#C5A46D]' : 'text-[#9E9689]'}>
                  {isAr ? phase.phaseAr : phase.phaseEn}
                </span>
              </div>
              <p className="text-sm text-[#D8C8A8]/90 leading-relaxed">
                {isAr ? phase.descAr : phase.descEn}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Student Team Role Structure (no fabricated names) */}
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs text-[#C5A46D]">
            {isAr ? 'توزيع الأدوار' : 'Team Roles'}
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
            {isAr ? 'الفريق الطلابي' : 'Student Team Structure'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.teamRoles.map((item) => (
            <article
              key={item.id}
              className="bg-[#1b1a18] border border-[#C5A46D]/18 p-6 space-y-3"
            >
              <h3 className="text-lg font-semibold text-[#F5F1E8]">
                {t(item.role)}
              </h3>
              <p className="text-sm text-[#D8C8A8]/85 leading-relaxed">
                {t(item.responsibility)}
              </p>
              <p className="text-xs text-[#9E9689] pt-3 border-t border-[#C5A46D]/12">
                {t(item.memberPlaceholder)}
              </p>
            </article>
          ))}
        </div>

        <div className="pt-4">
          <button
            type="button"
            onClick={() => navigate({ page: 'lobby' })}
            className="px-6 py-3 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors cursor-pointer"
          >
            {isAr ? 'العودة إلى البهو الرئيسي' : 'Return to Grand Lobby'}
          </button>
        </div>
      </section>
    </div>
  );
}
