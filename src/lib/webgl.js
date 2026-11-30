/**
 * True when this browser can open a WebGL context.
 * Sandboxed previews and machines with hardware acceleration off report
 * GL_RENDERER = Disabled and Three throws instead of rendering.
 * The probe context is dropped immediately so it does not count against
 * the browser's context limit.
 */
let cached

export function webglAvailable() {
  if (cached !== undefined) return cached
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false })
      || canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false })
    if (!gl) {
      cached = false
      return false
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    cached = true
    return true
  } catch {
    cached = false
    return false
  }
}
