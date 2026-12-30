import { useState } from 'react';
import { Check, Copy, ExternalLink, GlobeLock } from 'lucide-react';

const CONNECTVJ_URL = 'https://connectvjapp.vercel.app/';

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(CONNECTVJ_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = CONNECTVJ_URL;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#f8faf9] text-slate-900 flex flex-col">
      {/* Accent bar matching UPNVJ emerald palette */}
      <div className="h-1.5 w-full bg-gradient-to-r from-emerald-900 via-emerald-700 to-emerald-900" aria-hidden="true" />

      <main className="flex-1 flex items-center justify-center px-5 py-12 sm:px-8 sm:py-16">
        <section
          aria-labelledby="closed-heading"
          className="w-full max-w-xl bg-white border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden"
        >
          <div className="p-6 sm:p-10">
            {/* Institution emblem and quiet unboxed identity */}
            <div className="flex items-center gap-3.5 pb-6 border-b border-slate-100">
              <img
                src="/favicon.svg"
                alt="Logo UPN Veteran Jakarta"
                className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-emerald-900 tracking-tight truncate">
                  UPN &ldquo;Veteran&rdquo; Jakarta
                </p>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5 flex-wrap">
                  <span>Kampus Bela Negara</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>Pemberitahuan Layanan</span>
                </p>
              </div>
            </div>

            {/* Unreachable notice */}
            <div className="mt-7">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center mb-5">
                <GlobeLock className="w-6 h-6 text-emerald-800" aria-hidden="true" />
              </div>

              <h1
                id="closed-heading"
                className="font-cinzel text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight"
              >
                Situs Tidak Dapat Dijangkau
              </h1>

              <p className="mt-3.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Website <strong className="font-semibold text-slate-900">Kalender Akademik UPNVJ 2026/2027</strong> ini
                sudah tidak digunakan kembali dan akses pengguna telah ditutup secara permanen.
              </p>
            </div>

            {/* ConnectVJ replacement notice */}
            <div className="mt-7 bg-[#f8faf9] border border-emerald-200 border-l-4 border-l-emerald-700 rounded-xl p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                Platform Resmi Pengganti
              </p>
              <p className="mt-1.5 text-xl sm:text-2xl font-extrabold text-emerald-950 tracking-tight">
                ConnectVJ
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Silakan gunakan <strong className="font-semibold text-slate-900">ConnectVJ</strong> untuk
                mengakses layanan dan informasi akademik terbaru.
              </p>
              <p className="mt-2 text-xs text-emerald-800/90 font-medium break-all">
                connectvjapp.vercel.app
              </p>

              <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={CONNECTVJ_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-emerald-800 hover:bg-emerald-900 active:bg-emerald-950 text-white text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <span>Buka ConnectVJ</span>
                  <ExternalLink className="w-4 h-4 text-emerald-100" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-emerald-50 active:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                      <span>Tautan Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                      <span>Salin Tautan</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Subtle closure metadata without pills */}
            <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
              <span>Status layanan: Tidak aktif</span>
              <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
              <span>Akses halaman sebelumnya telah dihentikan</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-5 pb-6 text-center text-xs text-slate-500">
        <span>Kalender Akademik UPNVJ</span>
        <span className="mx-2" aria-hidden="true">&middot;</span>
        <span>Dialihkan ke ConnectVJ</span>
      </footer>
    </div>
  );
}
