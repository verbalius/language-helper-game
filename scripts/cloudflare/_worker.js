/** Cloudflare Pages sends whole files only, but iPhones ask for sound in parts. */
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request)
    const wanted = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') ?? '')
    if (!wanted || response.status !== 200 || request.method !== 'GET' || !(wanted[1] || wanted[2])) return response
    const all = await response.arrayBuffer()
    const size = all.byteLength
    const start = wanted[1] ? Number(wanted[1]) : Math.max(0, size - Number(wanted[2]))
    const end = wanted[1] && wanted[2] ? Math.min(Number(wanted[2]), size - 1) : size - 1
    const headers = new Headers(response.headers)
    headers.set('accept-ranges', 'bytes')
    headers.delete('content-length')
    if (start > end) {
      headers.set('content-range', `bytes */${size}`)
      return new Response(null, { status: 416, headers })
    }
    headers.set('content-range', `bytes ${start}-${end}/${size}`)
    return new Response(all.slice(start, end + 1), { status: 206, headers })
  },
}
