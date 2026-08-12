"use client";

import { useEffect, useState } from "react";

import { config } from "@/config";
import type { Item } from "@/lib/types";

/**
 * 풀스택 스타터 화면.
 * 같은 서버의 /api 를 그대로 호출합니다 (src/app/api/ 참고).
 *
 * 클라이언트 컴포넌트라 브라우저에서 fetch 합니다.
 * 서버 컴포넌트에서 DB 를 직접 읽고 싶다면 "use client" 를 지우고
 * `import { query } from "@/lib/db"` 로 바로 쿼리해도 됩니다.
 */
export default function Home() {
  const [health, setHealth] = useState<unknown>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  const loadItems = () =>
    fetch(`${config.apiUrl}/items`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(setItems)
      .catch((e: Error) => setError(e.message));

  useEffect(() => {
    fetch(`${config.apiUrl}/health`)
      .then((r) => r.json())
      .then(setHealth)
      .catch(() => setHealth({ status: "API 연결 실패" }));
    loadItems();
  }, []);

  const addItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError(null);
    try {
      const res = await fetch(`${config.apiUrl}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error((await res.json()).error || `HTTP ${res.status}`);
      setTitle("");
      loadItems();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  const removeItem = async (id: number) => {
    await fetch(`${config.apiUrl}/items/${id}`, { method: "DELETE" });
    loadItems();
  };

  return (
    <main style={{ padding: 40, fontFamily: "sans-serif", maxWidth: 640 }}>
      <h1>My App</h1>
      <p>
        API 상태: <code>{health ? JSON.stringify(health) : "로딩 중..."}</code>
      </p>

      <h2>items</h2>
      <form onSubmit={addItem}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="할 일을 입력하세요"
        />
        <button type="submit">추가</button>
      </form>

      {error && <p style={{ color: "crimson" }}>오류: {error}</p>}

      <ul>
        {items.map((it) => (
          <li key={it.id}>
            {it.title} <button onClick={() => removeItem(it.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
