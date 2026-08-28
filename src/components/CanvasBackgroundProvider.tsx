"use client";

import { createContext, useContext, useState } from "react";

import CanvasBackground, { type CanvasMode } from "./CanvasBackground";

const DEFAULT_MODE: CanvasMode = "particles";

const CanvasModeContext = createContext<{
  mode: CanvasMode;
  setMode: (m: CanvasMode) => void;
} | null>(null);

export function useCanvasMode() {
  const ctx = useContext(CanvasModeContext);
  if (!ctx) throw new Error("useCanvasMode must be used within CanvasBackgroundProvider");
  return ctx;
}

/**
 * 배경 모드는 세션 동안만 유지되는 미리보기 상태입니다 (새로고침 시 기본값으로 초기화).
 * 최종 스타일이 정해지면 스위처를 제거하고 DEFAULT_MODE 를 고정값으로 사용하세요.
 */
export default function CanvasBackgroundProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<CanvasMode>(DEFAULT_MODE);

  return (
    <CanvasModeContext.Provider value={{ mode, setMode }}>
      <CanvasBackground mode={mode} />
      {children}
    </CanvasModeContext.Provider>
  );
}
