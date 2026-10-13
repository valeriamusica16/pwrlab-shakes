"use client";

import { useSyncExternalStore } from "react";

import { OFFICIAL_SLUGS } from "@/lib/catalog";

export const COMPARE_LIMIT = 3;

const DEFAULT_SELECTION: string[] = OFFICIAL_SLUGS.slice(0, COMPARE_LIMIT);

let selection: string[] = DEFAULT_SELECTION;
const listeners = new Set<() => void>();

function emit(next: string[]) {
  selection = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCompareSelection() {
  return useSyncExternalStore(
    subscribe,
    () => selection,
    () => DEFAULT_SELECTION,
  );
}

export function toggleCompare(slug: string) {
  if (selection.includes(slug)) {
    emit(selection.filter((item) => item !== slug));
    return false;
  }
  const next = [...selection, slug];
  emit(next.length > COMPARE_LIMIT ? next.slice(next.length - COMPARE_LIMIT) : next);
  return true;
}

export function setCompareSlot(index: number, slug: string) {
  const next = [...selection];
  const existing = next.indexOf(slug);
  if (existing === index) return;
  if (existing !== -1) {
    if (index < next.length) [next[existing], next[index]] = [next[index], next[existing]];
    emit(next);
    return;
  }
  if (index < next.length) next[index] = slug;
  else next.push(slug);
  emit(next.slice(0, COMPARE_LIMIT));
}

export function removeFromCompare(slug: string) {
  emit(selection.filter((item) => item !== slug));
}
