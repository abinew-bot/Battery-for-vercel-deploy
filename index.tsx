import Head from 'next/head'
import { useEffect, useState } from 'react'

const FILES = { apk: '/BatteryGuardian.apk', src: '/BatteryGuardian_Source.zip' }

async function sha256(url: string): Promise<string> {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Fetch failed')
  const buf = await res.arrayBuffer()
  const hash = await crypto.subtle.digest('SHA-256', buf)
  const arr = Array.from(new Uint8Array(hash))
  return arr.map(b => b.toString(16).padStart(2, '0')).join('')
}

async function headMeta(url: string) {
  try {
    const res = await fetch(url, { method: 'HEAD' })
    if (!res.ok) return null
    return { size: res.headers.get('content-length'), updated: res.headers.get('last-modified') }
  } catch { return null }
}

export default function Home() {
  const [apkMeta, setApkMeta] = useState<{size:string|null,updated:string|null}|null>(null)
  const [srcMeta, setSrcMeta] = useState<{size:string|null,updated:string|null}|null>(null)
  const [apkHash, setApkHash] = useState('')
  const [srcHash, setSrcHash] = useState('')
  const [loadingApkHash, setLoadingApkHash] = useState(false)
  const [loadingSrcHash, setLoadingSrcHash] = useState(false)

  useEffect(() => { headMeta(FILES.apk).then(setApkMeta); headMeta(FILES.src).then(setSrcMeta) }, [])

  return (
    <>
      <Head>
        <title>Battery Guardian — APK Download</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link relName="icon" href="/icon.png" />
      </Head>
      <main className="min-h-full flex items-center justify-center p-4">
        <div className="w-full max-w-2xl space-y-6">
          <header className="text-center space-y-2">
            <h1 className="text-3xl font-bold">🔋 Battery Guardian</h1>
            <p className="text-gray-300">MVP Download Portal (Vercel)</p>
          </header>

          <section className="card p-5 space-y-3">
            <h2 className="text-xl font-semibold">📱 Android APK</h2>
            {apkMeta ? (
              <p className="text-sm text-gray-400">
                {apkMeta.size ? <>Size: {(Number(apkMeta.size)/1_000_000).toFixed(2)} MB · </> : null}
                {apkMeta.updated ? <>Updated: {new Date(apkMeta.updated).toLocaleString()}</> : null}
              </p>
            ) : (
              <p className="text-sm text-amber-400">
                No APK uploaded yet (add <code>public/BatteryGuardian.apk</code> in the repo).
              </p>
            )}
            <div className="flex gap-3">
              <a href={FILES.apk} className="btn" download>⬇️ Download APK</a>
              <button className="btn" onClick={async () => {
                setLoadingApkHash(true); try { setApkHash(await sha256(FILES.apk)); } finally { setLoadingApkHash(false); }
              }}>{loadingApkHash ? 'Calculating…' : (apkHash ? 'Recalculate SHA‑256' : 'Get SHA‑256')}</button>
            </div>
            {apkHash && <code className="block break-all text-xs text-gray-400">{apkHash}</code>}
          </section>

          <section className="card p-5 space-y-3">
            <h2 className="text-xl font-semibold">🧰 Source Code (ZIP)</h2>
            {srcMeta ? (
              <p className="text-sm text-gray-400">
                {srcMeta.size ? <>Size: {(Number(srcMeta.size)/1_000_000).toFixed(2)} MB · </> : null}
                {srcMeta.updated ? <>Updated: {new Date(srcMeta.updated).toLocaleString()}</> : null}
              </p>
            ) : (
              <p className="text-sm text-red-400">Source ZIP missing.</p>
            )}
            <div className="flex gap-3">
              <a href={FILES.src} className="btn" download>⬇️ Download Source ZIP</a>
              <button className="btn" onClick={async () => {
                setLoadingSrcHash(true); try { setSrcHash(await sha256(FILES.src)); } finally { setLoadingSrcHash(false); }
              }}>{loadingSrcHash ? 'Calculating…' : (srcHash ? 'Recalculate SHA‑256' : 'Get SHA‑256')}</button>
            </div>
            {srcHash && <code className="block break-all text-xs text-gray-400">{srcHash}</code>}
          </section>

          <footer className="text-center text-xs text-gray-500">
            <p>Tip: Keep APK filename exactly <code>BatteryGuardian.apk</code>. Update by pushing a new file to <code>/public</code>.</p>
          </footer>
        </div>
      </main>
    </>
  )
}
