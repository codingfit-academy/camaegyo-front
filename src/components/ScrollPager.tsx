"use client";

import { useEffect, useRef } from "react";

const SELECTOR = "[data-snap-section]";
const LOCK_MS = 700;
const IGNORE_TAGS = ["INPUT", "TEXTAREA", "BUTTON", "A", "SELECT"];
// 모바일에서는 손가락 스와이프와 겹쳐 스크롤이 이상하게 튀는 느낌이 들어서
// 이 너비 아래에서는 페이지 넘기기 자체를 켜지 않는다 (헤더 모바일 메뉴 기준과 동일).
const DESKTOP_QUERY = "(min-width: 881px)";

/**
 * 스크롤을 조금만 내려도 다음 섹션으로 즉시 이동하는 "페이지 넘기기" 스크롤.
 * 단, 화면보다 긴 섹션(예: 일정/갤러리)은 그 섹션 내부 스크롤이 끝(위/아래)에
 * 닿기 전까지는 일반 스크롤을 허용해 내용이 건너뛰어지지 않게 한다.
 */
export default function ScrollPager() {
  const locked = useRef(false);

  useEffect(() => {
    const getSections = () => Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));

    const isAtEdge = (el: HTMLElement, direction: 1 | -1) => {
      if (el.scrollHeight <= el.clientHeight + 1) return true;
      if (direction > 0) return el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      return el.scrollTop <= 1;
    };

    // 고정 헤더를 피하려고 scroll-margin-top 만큼 띄워서 정착하므로,
    // "도착했다"고 인정하는 허용 오차도 헤더 높이만큼 넉넉히 잡아야 한다.
    const headerOffset =
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 80;
    const arrivalTolerance = headerOffset + 4;

    const getCurrentSection = (sections: HTMLElement[]) => {
      let active = sections[0];
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= arrivalTolerance) active = s;
      }
      return active;
    };

    const goTo = (target: HTMLElement) => {
      locked.current = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        locked.current = false;
      }, LOCK_MS);
    };

    /** true 를 반환하면 이 라이브러리가 처리했다는 뜻이므로 호출부에서 preventDefault 한다 */
    const handleDirection = (direction: 1 | -1, eventTarget: EventTarget | null): boolean => {
      if (locked.current) return true; // 애니메이션 중엔 추가 입력을 무시(=기본 동작도 막음)

      const sections = getSections();
      if (!sections.length) return false;

      const current = getCurrentSection(sections);
      const withinCurrent = eventTarget instanceof Node && current.contains(eventTarget);

      // 현재 슬라이드 내부에 아직 덜 스크롤된 콘텐츠가 있으면 일반 스크롤을 그대로 허용
      if (withinCurrent && !isAtEdge(current, direction)) return false;

      const idx = sections.indexOf(current);
      const nextIdx = idx + direction;
      if (nextIdx < 0 || nextIdx >= sections.length) return false; // 맨 처음/끝은 기본 스크롤 유지

      goTo(sections[nextIdx]);
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      const direction = e.deltaY > 0 ? 1 : -1;
      if (handleDirection(direction, e.target)) e.preventDefault();
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY ?? touchStartY;
      const dy = touchStartY - y;
      if (Math.abs(dy) < 24) return;
      const direction = dy > 0 ? 1 : -1;
      if (handleDirection(direction, e.target)) e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(e.key)) return;
      const tag = (e.target as HTMLElement | null)?.tagName ?? "";
      if (IGNORE_TAGS.includes(tag)) return;
      const direction = e.key === "ArrowUp" || e.key === "PageUp" ? -1 : 1;
      if (handleDirection(direction, e.target)) e.preventDefault();
    };

    const attach = () => {
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("keydown", onKeyDown);
    };

    const detach = () => {
      locked.current = false;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };

    // 데스크톱 폭일 때만 켜고, 모바일 폭으로 바뀌면(창 크기 조절·기기 회전) 바로 끈다
    const mql = window.matchMedia(DESKTOP_QUERY);
    let attached = false;
    const sync = () => {
      if (mql.matches && !attached) {
        attach();
        attached = true;
      } else if (!mql.matches && attached) {
        detach();
        attached = false;
      }
    };
    sync();
    mql.addEventListener("change", sync);

    return () => {
      mql.removeEventListener("change", sync);
      if (attached) detach();
    };
  }, []);

  return null;
}
