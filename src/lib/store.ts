// src/lib/store.ts
import type { LegalTerm } from '../domain/LegalTerm';

type KV<T> = Record<string, T>;

export function put<T>(ns: string, id: string, value: T) {
  const raw = localStorage.getItem(ns);
  const kv: KV<T> = raw ? JSON.parse(raw) : {};
  kv[id] = value;
  localStorage.setItem(ns, JSON.stringify(kv));
}

export function list<T>(ns: string): T[] {
  const raw = localStorage.getItem(ns);
  if (!raw) return [];
  return Object.values(JSON.parse(raw));
}

export function get<T>(ns: string, id: string): T | null {
    const raw = localStorage.getItem(ns);
    if (!raw) return null;
    const kv: KV<T> = JSON.parse(raw);
    return kv[id] ?? null;
}

export function saveTerm(term: LegalTerm) {
  put('legalTerms', term.id, term);
}

export function getTerms(): LegalTerm[] {
  return list<LegalTerm>('legalTerms');
}