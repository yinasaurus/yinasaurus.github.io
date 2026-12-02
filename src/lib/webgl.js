import { useLayoutEffect, useState } from 'react'

/**
 * Attributes shared with every react-three-fiber canvas.
 *
 * `powerPreference: 'high-performance'` makes Chrome ask for the discrete GPU.
 * In a sandboxed renderer that bind fails with
 * "BindToCurrentSequence failed" / GL_RENDERER = Disabled, and Three throws.
 * 'default' lets the browser pick a context it can actually create.
 */
export const WEBGL_GL = {
  alpha: true,
  antialias: true,
  powerPreference: 'default',
  failIfMajorPerformanceCaveat: false,
}

/**
 * True when this browser can open a WebGL context.
 * Sandboxed previews and machines with hardware acceleration off report
 * GL_RENDERER = Disabled and Three throws instead of rendering.
 * The probe context is dropped immediately so it does not count against
 * the browser's context limit.
 */
let cached
const listeners = new Set()

export function webglAvailable() {
  installWebGLGuard()
  if (cached !== undefined) return cached
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', WEBGL_GL)
    if (!gl) {
      cached = false
      return false
    }
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = info
      ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    cached = !/disabled/i.test(String(renderer || ''))
    return cached
  } catch {
    cached = false
    return false
  }
}

export function markWebGLFailed() {
  if (cached === false) return
  cached = false
  listeners.forEach((listener) => listener())
}

function subscribeWebGL(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function installWebGLGuard() {
  if (typeof window === 'undefined' || installWebGLGuard.done) return
  installWebGLGuard.done = true
  window.addEventListener('unhandledrejection', (event) => {
    const message = String(event.reason?.message || event.reason || '')
    if (!/WebGL context/i.test(message)) return
    event.preventDefault()
    markWebGLFailed()
  })
}

/** Re-renders when a later context creation fails, so canvases can unmount. */
export function useWebGLAvailable() {
  const [ok, setOk] = useState(webglAvailable)
  useLayoutEffect(() => subscribeWebGL(() => setOk(false)), [])
  return ok
}
