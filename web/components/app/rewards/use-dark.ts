"use client";

import { useEffect, useState } from "react";

export function useDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    try {
      setDark(localStorage.getItem("dj-app-theme") === "dark");
    } catch {}
  }, []);
  return dark;
}
