"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type { ScheduleEvent } from "@/data/groups";
import styles from "./EventCalendar.module.css";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function toKey(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export default function EventCalendar({
  events,
  initialMonth,
}: {
  events: ScheduleEvent[];
  /** YYYY-MM 형식. 지정하지 않으면 첫 일정의 월을 기본값으로 사용합니다. */
  initialMonth?: string;
}) {
  const base = initialMonth ?? events[0]?.date.slice(0, 7) ?? new Date().toISOString().slice(0, 7);
  const [year, setYear] = useState(Number(base.slice(0, 4)));
  const [month, setMonth] = useState(Number(base.slice(5, 7)) - 1); // 0-indexed
  const [selected, setSelected] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 날짜(모바일에서는 점)를 누르면 아래 일정 목록의 해당 항목으로 스크롤해서 보여준다
  useEffect(() => {
    if (!selected) return;
    const el = containerRef.current?.querySelector<HTMLElement>(`[data-event-date="${selected}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [selected]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, ScheduleEvent[]>();
    for (const ev of events) {
      const list = map.get(ev.date) ?? [];
      list.push(ev);
      map.set(ev.date, list);
    }
    return map;
  }, [events]);

  const todayKey = new Date().toISOString().slice(0, 10);

  const cells = useMemo(() => {
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const out: { key: string; day: number | null }[] = [];
    for (let i = 0; i < firstDayOfWeek; i++) out.push({ key: `blank-${i}`, day: null });
    for (let d = 1; d <= daysInMonth; d++) out.push({ key: toKey(year, month, d), day: d });
    return out;
  }, [year, month]);

  const goMonth = (delta: number) => {
    let m = month + delta;
    let y = year;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    setMonth(m);
    setYear(y);
    setSelected(null);
  };

  const monthEvents = events
    .filter((e) => e.date.slice(0, 7) === `${year}-${String(month + 1).padStart(2, "0")}`)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className={styles.calendar} ref={containerRef}>
      <div className={styles.header}>
        <button type="button" onClick={() => goMonth(-1)} aria-label="이전 달" className={styles.navBtn}>‹</button>
        <h3>{year}년 {month + 1}월</h3>
        <button type="button" onClick={() => goMonth(1)} aria-label="다음 달" className={styles.navBtn}>›</button>
      </div>

      <div className={styles.weekRow}>
        {WEEKDAYS.map((w, i) => (
          <span key={w} className={i === 0 ? styles.sun : i === 6 ? styles.sat : ""}>{w}</span>
        ))}
      </div>

      <div className={styles.grid}>
        {cells.map((cell) => {
          if (cell.day === null) return <div key={cell.key} className={styles.cellBlank} />;
          const dayEvents = eventsByDate.get(cell.key) ?? [];
          const isToday = cell.key === todayKey;
          const isSelected = cell.key === selected;
          const weekday = new Date(cell.key).getDay();
          return (
            <button
              type="button"
              key={cell.key}
              className={`${styles.cell} ${isToday ? styles.today : ""} ${isSelected ? styles.selected : ""}`}
              onClick={() => setSelected(dayEvents.length ? cell.key : null)}
            >
              <span className={`${styles.dayNum} ${weekday === 0 ? styles.sun : weekday === 6 ? styles.sat : ""}`}>
                {cell.day}
              </span>
              <span className={styles.tags}>
                {dayEvents.slice(0, 2).map((ev, i) => (
                  <span key={i} className={styles.tag}>{ev.title}</span>
                ))}
                {dayEvents.length > 2 && <span className={styles.more}>+{dayEvents.length - 2}</span>}
              </span>

              {dayEvents.length > 0 && (
                <span className={styles.eventDots} aria-hidden="true">
                  {dayEvents.slice(0, 4).map((_, i) => (
                    <span key={i} className={styles.eventDot} />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className={styles.list}>
        <h4>{month + 1}월 일정</h4>
        {monthEvents.length === 0 && <p className={styles.empty}>등록된 일정이 없습니다.</p>}
        <ul>
          {monthEvents.map((ev, i) => (
            <li
              key={i}
              data-event-date={ev.date}
              className={ev.date === selected ? styles.listActive : ""}
            >
              <span className={styles.listDate}>
                {Number(ev.date.slice(8, 10))}일 ({WEEKDAYS[new Date(ev.date).getDay()]})
              </span>
              <span>{ev.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
