import Link from "next/link";
import type { Metadata } from "next";
import BoulderImageModal from "@/components/BoulderImageModal";
import {
  boulderData,
  colorGradeOrder,
  treelabColorGradeOrder,
  colorGradeGyms,
  type BoulderGrade,
  type BoulderProject,
  type BoulderSend,
} from "@/data/hobbies";

export const metadata: Metadata = {
  title: "Boulder | Pedro Matumoto",
  description: "Rotas mandadas e evolução de graduação no bouldering.",
};

const gradeColors: Record<string, string> = {
  V0: "bg-green-100 text-green-700",
  V1: "bg-green-200 text-green-800",
  V2: "bg-yellow-100 text-yellow-700",
  V3: "bg-amber-100 text-amber-700",
  V4: "bg-orange-100 text-orange-700",
  V5: "bg-red-100 text-red-700",
  V6: "bg-red-200 text-red-800",
  V7: "bg-purple-100 text-purple-700",
  "V8+": "bg-purple-200 text-purple-800",
  Branco: "bg-white text-stone-600 border border-stone-300",
  Amarelo: "bg-yellow-100 text-yellow-700",
  Rosa: "bg-pink-100 text-pink-700",
  Azul: "bg-blue-100 text-blue-700",
  Verde: "bg-green-100 text-green-700",
  Laranja: "bg-orange-100 text-orange-700",
  Vermelho: "bg-red-100 text-red-700",
  Preto: "bg-stone-900 text-white",
};

const vGradeOrder: BoulderGrade[] = ["V0", "V1", "V2", "V3", "V4", "V5", "V6", "V7", "V8+"];

type ProgressionEvent = { date: string; grade: BoulderGrade };

/** Parse full dates and month-only dates in local time, avoiding timezone shifts. */
function parseLocalDate(date: string): Date {
  const [year, month, day = "1"] = date.split("-");
  return new Date(Number(year), Number(month) - 1, Number(day));
}

function formatDate(date: string, includeDay = false): string {
  const value = parseLocalDate(date);
  return value.toLocaleDateString(
    "pt-BR",
    date.length === 7 || !includeDay
      ? { month: "short", year: "numeric" }
      : { day: "2-digit", month: "short", year: "numeric" },
  );
}

function topGrade(grades: BoulderGrade[], order: BoulderGrade[]): BoulderGrade | null {
  const valid = grades.filter((grade) => order.includes(grade));
  if (valid.length === 0) return null;
  return valid.reduce((best, grade) => order.indexOf(grade) > order.indexOf(best) ? grade : best);
}

function buildProgression(
  order: BoulderGrade[],
  matchesGym: (gym: string) => boolean,
  sends: BoulderSend[] = [],
): ProgressionEvent[] {
  const gradesByDate = new Map<string, BoulderGrade[]>();
  const add = (date: string, grades: BoulderGrade[]) => {
    const existing = gradesByDate.get(date) ?? [];
    gradesByDate.set(date, [...existing, ...grades.filter((grade) => order.includes(grade))]);
  };

  for (const session of boulderData.recentSessions) {
    if (matchesGym(session.gym)) add(session.date, session.topSends);
  }
  for (const send of sends) {
    if (send.sentDate) add(send.sentDate, [send.grade]);
  }

  let bestSoFar: BoulderGrade | null = null;
  const records: ProgressionEvent[] = [];
  for (const [date, grades] of Array.from(gradesByDate.entries()).sort(([dateA], [dateB]) => dateA.localeCompare(dateB))) {
    const bestOnDate = topGrade(grades, order);
    if (bestOnDate && (!bestSoFar || order.indexOf(bestOnDate) > order.indexOf(bestSoFar))) {
      bestSoFar = bestOnDate;
      records.push({ date, grade: bestSoFar });
    }
  }
  return records;
}

function ProgressionChart({
  events,
  order,
  title,
}: {
  events: ProgressionEvent[];
  order: BoulderGrade[];
  title: string;
}) {
  if (events.length === 0) return null;

  const left = 74;
  const right = 790;
  const top = 28;
  const bottom = 250;
  const maxIndex = Math.max(order.length - 1, 1);
  const timestamps = events.map((event) => parseLocalDate(event.date).getTime());
  const firstDate = parseLocalDate(events[0].date);
  const lastDate = parseLocalDate(events[events.length - 1].date);
  const firstMonth = new Date(firstDate.getFullYear(), firstDate.getMonth(), 1);
  const endMonth = new Date(lastDate.getFullYear(), lastDate.getMonth() + 1, 1);
  const firstTime = firstMonth.getTime();
  const timeRange = endMonth.getTime() - firstTime;
  const xForTime = (time: number) => left + ((time - firstTime) / timeRange) * (right - left);
  const x = (index: number) => xForTime(timestamps[index]);
  const monthNames = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const monthTicks: { time: number; label: string }[] = [];
  for (let date = new Date(firstMonth); date < endMonth; date = new Date(date.getFullYear(), date.getMonth() + 1, 1)) {
    monthTicks.push({
      time: date.getTime(),
      label: `${monthNames[date.getMonth()]}/${String(date.getFullYear()).slice(-2)}`,
    });
  }
  const y = (grade: BoulderGrade) => bottom - (order.indexOf(grade) / maxIndex) * (bottom - top);
  const path = events.reduce((result, event, index) => {
    if (index === 0) return `M ${x(index)} ${y(event.grade)}`;
    return `${result} H ${x(index)} V ${y(event.grade)}`;
  }, "");

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-5 md:p-7 min-w-0">
      <h3 className="text-sm font-semibold text-stone-800 mb-2">{title}</h3>
      <p className="text-xs text-stone-500 mb-4">Cada ponto marca uma nova melhor graduação.</p>
      <div className="overflow-x-auto">
        <svg viewBox="0 0 840 330" role="img" aria-label={`${title}: evolução do recorde`} className="w-full min-w-[700px] h-auto">
        {order.map((grade) => {
          const yPosition = y(grade);
          return (
            <g key={grade}>
              <line x1={left} x2={right} y1={yPosition} y2={yPosition} stroke="#e7e5e4" />
              <text x="60" y={yPosition + 5} textAnchor="end" fill="#57534e" fontSize="13" fontWeight="600">{grade}</text>
            </g>
          );
        })}
        {monthTicks.map((tick) => {
          const tickX = xForTime(tick.time);
          return (
            <g key={tick.label}>
              <line x1={tickX} x2={tickX} y1={top} y2={bottom} stroke="#f5f5f4" />
              <text x={tickX} y="278" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="500">{tick.label}</text>
            </g>
          );
        })}
        <path d={path} fill="none" stroke="#ea580c" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        {events.map((event, index) => {
          const pointX = x(index);
          const pointY = y(event.grade);
          const labelY = pointY < top + 32 ? pointY + 30 : pointY - 15;
          return (
            <g key={`${event.date}-${event.grade}`}>
              <circle cx={pointX} cy={pointY} r="7" fill="#ea580c" stroke="white" strokeWidth="3" />
              <text x={pointX} y={labelY} textAnchor="middle" fill="#9a3412" fontSize="14" fontWeight="700">{event.grade}</text>
              <title>{`${event.grade} · ${formatDate(event.date, true)}`}</title>
            </g>
          );
        })}
        </svg>
      </div>
      <p className="text-[11px] text-stone-500 mt-1">Graduação no eixo vertical · mês/ano no eixo horizontal; data exata no ponto.</p>
    </div>
  );
}

function BoulderCard({
  name,
  grade,
  gym,
  imageUrl,
  sector,
  sentDate,
  attempts,
  notes,
  status,
}: {
  name: string;
  grade: BoulderGrade;
  gym: string;
  imageUrl?: string;
  sector?: string;
  sentDate?: string;
  attempts?: number;
  notes?: string;
  status?: "projecting" | "archived" | "abandoned";
}) {
  const statusInfo = status === "projecting"
    ? { label: "Projetando", style: "bg-amber-100 text-amber-700" }
    : status === "archived"
      ? { label: "Desmontado", style: "bg-slate-100 text-slate-600" }
      : status === "abandoned"
        ? { label: "Abandonado", style: "bg-stone-100 text-stone-600" }
        : null;

  return (
    <article className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col sm:flex-row min-h-40">
      {imageUrl ? (
        <BoulderImageModal src={imageUrl} alt={name} />
      ) : (
        <div className="relative aspect-[4/3] shrink-0 bg-stone-100 sm:aspect-auto sm:min-h-40 sm:w-40">
          <div className="absolute inset-0 flex items-center justify-center text-xs text-stone-400">Sem foto</div>
        </div>
      )}
      <div className="p-4 flex-1 min-w-0 flex flex-col justify-center">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${gradeColors[grade] ?? "bg-stone-100 text-stone-600"}`}>
            {grade}
          </span>
          {sector && <span className="text-xs text-stone-500">{sector}</span>}
          {statusInfo && <span className={`text-xs px-2 py-1 rounded-full ${statusInfo.style}`}>{statusInfo.label}</span>}
        </div>
        <h3 className="font-semibold text-stone-900 text-sm">{name}</h3>
        <p className="text-xs text-stone-500 mt-1">{gym}</p>
        {attempts !== undefined && <p className="text-xs text-stone-400 mt-2">{attempts} tentativas</p>}
        {sentDate && <p className="text-xs text-stone-400 mt-2">Mandada em {formatDate(sentDate, true)}</p>}
        {notes && <p className="text-xs text-stone-500 mt-2 italic line-clamp-2">{notes}</p>}
      </div>
    </article>
  );
}

function SendCard({ send }: { send: BoulderSend }) {
  return (
    <BoulderCard
      name={send.name}
      grade={send.grade}
      gym={send.gym}
      imageUrl={send.imageUrl}
      sector={send.sector}
      sentDate={send.sentDate}
    />
  );
}

function ProjectCard({ project }: { project: BoulderProject }) {
  return (
    <BoulderCard
      name={project.name}
      grade={project.grade}
      gym={project.gym}
      imageUrl={project.photos?.[0]}
      sentDate={project.sentDate}
      attempts={project.attempts}
      notes={project.notes}
      status={project.status === "projecting" || project.status === "archived" || project.status === "abandoned" ? project.status : undefined}
    />
  );
}

export default function BoulderPage() {
  const { projects, recentSessions, sentRoutes } = boulderData;
  const projecting = projects.filter((project) => project.status === "projecting");
  const sentProjects = projects.filter((project) => project.status === "sent");
  const archivedProjects = projects.filter((project) => project.status === "archived" || project.status === "abandoned");
  const completedRoutes: BoulderSend[] = [
    ...sentRoutes,
    ...sentProjects.map((project) => ({
      id: `legacy-${project.name}`,
      name: project.name,
      grade: project.grade,
      gym: project.gym,
      imageUrl: project.photos?.[0],
      sentDate: project.sentDate,
    })),
  ].sort((a, b) => vGradeOrder.indexOf(b.grade) - vGradeOrder.indexOf(a.grade));
  const vSessions = recentSessions.filter((session) => !colorGradeGyms.includes(session.gym));
  const fabricaSessions = recentSessions.filter((session) => session.gym.startsWith("FABRICA"));
  const treelabSessions = recentSessions.filter((session) => session.gym === "Treelab - SP");
  const maxV = topGrade([
    ...vSessions.flatMap((session) => session.topSends),
    ...completedRoutes.map((send) => send.grade),
  ], vGradeOrder);
  const maxFabrica = topGrade(fabricaSessions.flatMap((session) => session.topSends), colorGradeOrder);
  const maxTreelab = topGrade(treelabSessions.flatMap((session) => session.topSends), treelabColorGradeOrder);
  const vProgression = buildProgression(vGradeOrder, (gym) => !colorGradeGyms.includes(gym), completedRoutes);
  const fabricaProgression = buildProgression(colorGradeOrder, (gym) => gym.startsWith("FABRICA"));
  const treelabProgression = buildProgression(treelabColorGradeOrder, (gym) => gym === "Treelab - SP");

  return (
    <main className="min-h-screen bg-stone-50 pt-20 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <Link href="/hobbies" className="text-xs text-stone-400 hover:text-stone-700 transition-colors uppercase tracking-widest">← Hub</Link>
          <div className="mt-4 flex items-end gap-4">
            <span className="text-8xl font-serif text-orange-500 opacity-80 leading-none">岩</span>
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-stone-900 tracking-tighter">Boulder</h1>
              <p className="text-stone-500 mt-1">Indoor Climbing — Bouldering</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 col-span-2">
            <p className="text-xs text-stone-400 uppercase tracking-wider mb-2">Melhores marcas</p>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className={`text-xl font-bold ${maxV ? "text-orange-600" : "text-stone-300"}`}>{maxV ?? "—"}</p>
                <p className="text-[10px] text-stone-400 mt-0.5">V-grade</p>
              </div>
              <div>
                <p className={`text-xl font-bold ${maxFabrica ? "text-blue-600" : "text-stone-300"}`}>{maxFabrica ?? "—"}</p>
                <p className="text-[10px] text-stone-400 mt-0.5">FÁBRICA · cores</p>
              </div>
              <div>
                <p className={`text-xl font-bold ${maxTreelab ? "text-green-600" : "text-stone-300"}`}>{maxTreelab ?? "—"}</p>
                <p className="text-[10px] text-stone-400 mt-0.5">Treelab · cores</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-stone-200 p-5">
            <p className="text-3xl font-bold text-stone-900">{completedRoutes.length}</p>
            <p className="text-xs text-stone-400 mt-1 tracking-wider uppercase">Rotas mandadas</p>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-lg font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-px bg-orange-400 inline-block" />Evolução
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <ProgressionChart events={vProgression} order={vGradeOrder} title="V-grade · recorde ao longo do tempo" />
            <ProgressionChart events={fabricaProgression} order={colorGradeOrder} title="FÁBRICA · recorde por cor" />
            <ProgressionChart events={treelabProgression} order={treelabColorGradeOrder} title="Treelab · recorde por cor" />
          </div>
        </section>

        {projecting.length > 0 && (
          <section className="mb-12">
            <h2 className="text-lg font-semibold text-stone-900 mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-orange-400 inline-block" />Projetos atuais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{projecting.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
          </section>
        )}

        <section>
          <h2 className="text-lg font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-px bg-orange-400 inline-block" />Rotas mandadas
          </h2>
          {completedRoutes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {completedRoutes.map((send) => <SendCard key={send.id} send={send} />)}
            </div>
          ) : (
            <p className="bg-white rounded-xl border border-stone-200 p-5 text-sm text-stone-500">As rotas que você mandar vão aparecer aqui.</p>
          )}
        </section>

        {archivedProjects.length > 0 && (
          <section className="mb-12">
            <h2 className="text-lg font-semibold text-stone-900 mb-1 flex items-center gap-2">
              <span className="w-6 h-px bg-slate-400 inline-block" />Desmontados
            </h2>
            <p className="text-xs text-stone-400 mb-4">Projetos antigos que não foram mandados.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {archivedProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
