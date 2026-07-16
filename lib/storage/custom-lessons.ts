import type { Scenario } from "@/lib/data/scenarios";
const key = "re-custom-lessons";
export function getCustomLessons(): Scenario[] { if (typeof window === "undefined") return []; try { return JSON.parse(window.localStorage.getItem(key) || "[]") as Scenario[]; } catch { return []; } }
export function saveCustomLesson(scenario: Scenario) { const lessons = getCustomLessons().filter((item) => item.mission.id !== scenario.mission.id); lessons.unshift(scenario); window.localStorage.setItem(key, JSON.stringify(lessons)); }
export function findCustomLesson(id?: string) { return getCustomLessons().find((lesson) => lesson.mission.id === id); }
