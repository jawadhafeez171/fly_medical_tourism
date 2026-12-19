"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

import { Icon, type IconName } from "./Icon";

type Step = { title: string; text: string };

const PATH = "M12 120C110 40 210 40 312 90S510 150 612 90S810 30 912 80S1100 90 1180 24";
const STOPS = [[12, 120], [312, 90], [612, 90], [912, 80]];
const ICONS: IconName[] = ["mail", "file", "plane", "luggage"];
const PLANE = "M18 0 0-3-7-14h-4l3 12-7 .5-3-4h-2L-18 0l-2 5.5h2l3-4L-8 2l-3 12h4L0 3Z";

/** The logo's swoosh as a route: it draws itself as the reader scrolls. */
export function FlightPath({ steps }: { steps: Step[] }) {
  const section = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 0.85", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  useMotionValueEvent(progress, "change", (value) => {
    if (!path.current || !plane.current || reduced) return;
    const length = path.current.getTotalLength();
    const at = Math.min(Math.max(value, 0), 1) * length;
    const point = path.current.getPointAtLength(at);
    const before = path.current.getPointAtLength(Math.max(at - 2, 0));
    const after = path.current.getPointAtLength(Math.min(at + 2, length));
    const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI;
    plane.current.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle}) scale(1.5)`);
  });

  return (
    <div ref={section} className="relative mt-12">
      <svg viewBox="0 -10 1200 160" aria-hidden="true" className="hidden w-full overflow-visible lg:block">
        <path d={PATH} fill="none" stroke="var(--color-navy)" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
        <motion.path ref={path} d={PATH} fill="none" stroke="var(--color-gold)" strokeWidth="3" style={{ pathLength: reduced ? 1 : progress }} />
        {STOPS.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="9" fill="var(--color-ivory)" stroke="var(--color-teal)" strokeWidth="3" />
        ))}
        <g ref={plane} transform={reduced ? "translate(1180 24) rotate(-40) scale(1.5)" : "translate(12 120) rotate(-39) scale(1.5)"}>
          <path d={PLANE} fill="var(--color-navy)" />
        </g>
      </svg>

      <div aria-hidden="true" className="absolute inset-y-2 left-2 w-0.5 rounded bg-line lg:hidden">
        <motion.div className="h-full origin-top rounded bg-gold" style={{ scaleY: reduced ? 1 : progress }} />
      </div>
      <ol className="grid gap-10 lg:mt-6 lg:grid-cols-4 lg:gap-0">
        {steps.map((step, i) => (
          <li key={step.title} className="relative pl-10 lg:pl-0 lg:pr-10">
            <span aria-hidden="true" className="absolute left-0 top-1.5 size-[18px] rounded-full border-4 border-teal bg-ivory lg:hidden" />
            <span className="mb-5 hidden size-16 place-items-center rounded-full bg-glacier lg:grid">
              <Icon name={ICONS[i] ?? "file"} className="size-7 text-teal" />
            </span>
            <h3>{step.title}</h3>
            <p className="mt-2">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
