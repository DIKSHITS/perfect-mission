"use client"

import useSWR from "swr"

export function useLocalSWR<T>(key: string, initial: T) {
  const fetcher = () => {
    if (typeof window === "undefined") return initial
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : initial
  }
  const { data, mutate, isLoading, error } = useSWR<T>(key, fetcher, { fallbackData: initial })
  const set = async (updater: (curr: T) => T) => {
    const next = updater((data ?? initial) as T)
    if (typeof window !== "undefined") {
      window.localStorage.setItem(key, JSON.stringify(next))
    }
    await mutate(next, { revalidate: false })
  }
  return { data: (data ?? initial) as T, set, isLoading, error }
}
