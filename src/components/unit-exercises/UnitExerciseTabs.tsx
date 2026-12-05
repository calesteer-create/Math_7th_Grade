"use client";

// غلاف تبويبات موحّد لتمرينات الوحدة: تبويب لكل تمرين، وتمرين واحد يظهر كل مرة،
// مثل «ورشة الكتاب» داخل الدرس. كل اللوحات تبقى مركّبة في الذاكرة وإخفاء غير النشط
// بـ hidden حتى لا تضيع إجابات الطالب عند التنقل بين التبويبات.
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export type UnitExerciseTab = { key: string; label: string; done?: boolean };

export default function UnitExerciseTabs({ tabs, renderPanel, ariaLabel = "تمرينات الوحدة" }: {
  tabs: UnitExerciseTab[];
  renderPanel: (index: number) => ReactNode;
  ariaLabel?: string;
}) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const panel = useRef<HTMLDivElement>(null);
  const count = tabs.length;
  const clamp = (index: number) => Math.max(0, Math.min(count - 1, index));

  function move(index: number) {
    const next = clamp(index);
    if (next === active) return;
    setActive(next);
    panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowLeft" ? (index + 1) % count
      : event.key === "ArrowRight" ? (index + count - 1) % count
      : event.key === "Home" ? 0
      : event.key === "End" ? count - 1
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  }

  return <section className="unit-exercise-tabs" data-unit-exercise-tabs="true">
    <div className="unit-exercise-tabbar" role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab, index) => <button key={tab.key} type="button" role="tab" id={`${uid}-tab-${index}`} data-unit-exercise-tab={tab.key} aria-selected={active === index} aria-controls={`${uid}-panel-${index}`} tabIndex={active === index ? 0 : -1} onKeyDown={event => handleKey(event, index)} onClick={() => move(index)} className={`unit-exercise-tab ${active === index ? "is-active" : ""}`}>
        <span className={`unit-exercise-tab-index ${tab.done ? "is-done" : ""}`}>{tab.done ? <CheckCircle2 size={13} /> : String(index + 1).padStart(2, "0")}</span>
        <b className="unit-exercise-tab-label">{tab.label}</b>
      </button>)}
    </div>

    <div ref={panel} className="unit-exercise-panels scroll-mt-32">
      {tabs.map((tab, index) => <div key={tab.key} id={`${uid}-panel-${index}`} role="tabpanel" aria-labelledby={`${uid}-tab-${index}`} hidden={index !== active} data-unit-exercise-panel={tab.key}>
        {renderPanel(index)}
      </div>)}
    </div>

    <div className="unit-exercise-tabnav no-print">
      <button type="button" className="btn btn-ghost text-xs disabled:opacity-35" onClick={() => move(active - 1)} disabled={active === 0}><ArrowRight size={14} /> التمرين السابق</button>
      <span className="text-[11px] font-semibold text-slate-400">تمرين <bdi dir="ltr">{active + 1}</bdi> من <bdi dir="ltr">{count}</bdi></span>
      <button type="button" className="btn btn-primary text-xs disabled:opacity-35" onClick={() => move(active + 1)} disabled={active === count - 1}>التمرين التالي <ArrowLeft size={14} /></button>
    </div>
  </section>;
}
