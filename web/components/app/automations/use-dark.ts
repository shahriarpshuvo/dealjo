"use client";

import { useEffect, useState } from "react";

export function useDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(localStorage.getItem("dj-app-theme") === "dark");
  }, []);
  return dark;
}
