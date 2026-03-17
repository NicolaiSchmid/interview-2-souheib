import { type ReactNode, useSyncExternalStore } from "react"

export interface ToastOptions {
  title?: ReactNode
  body?: ReactNode
  icon?: ReactNode
  /** Auto-dismiss delay in ms. Defaults to 5000. Pass `false` or `0` to disable. */
  duration?: number | false
  closeable?: boolean
  progress?: number
}

export interface ToastEntry extends ToastOptions {
  id: number
}

let nextId = 0
let toasts: ToastEntry[] = []
const listeners = new Set<() => void>()

function notify() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return toasts
}

export function toast(options: ToastOptions): number {
  const id = nextId++
  toasts = [...toasts, { ...options, id, closeable: options.closeable ?? true }]
  notify()

  const duration = options.duration ?? 5000
  if (duration) {
    setTimeout(() => dismissToast(id), duration)
  }

  return id
}

export function updateToast(id: number, options: Partial<ToastOptions>) {
  toasts = toasts.map((t) => (t.id === id ? { ...t, ...options } : t))
  notify()
}

export function dismissToast(id: number) {
  const prev = toasts
  toasts = toasts.filter((t) => t.id !== id)
  if (toasts !== prev) notify()
}

export function useToastStore() {
  return useSyncExternalStore(subscribe, getSnapshot)
}
