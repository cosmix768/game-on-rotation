// app/order/page.tsx (or components/OrderCommission.tsx)
import React from "react";

export default function OrderCommissionPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#d9ebe4] via-[#7ba695] to-[#1d4536] py-10 px-4 flex flex-col items-center justify-center font-sans text-white">
      {/* Main Container */}
      <div className="w-full max-w-[640px]">
        {/* Page Header */}
        <h1 className="text-2xl font-bold text-[#14261f] mb-4 tracking-tight">
          Order Commission
        </h1>

        {/* Glassmorphic Form Card */}
        <div className="w-full rounded-2xl bg-[#24302c]/75 backdrop-blur-md border border-white/15 p-6 sm:p-8 shadow-2xl">
          <form className="space-y-5">
            {/* 1. Nama Client */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <svg
                  className="w-4 h-4 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span>Nama Client</span>
              </label>
              <input
                type="text"
                placeholder="Nama anda..."
                className="w-full rounded-lg bg-[#1d2220] border border-[#2c3834] px-3.5 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
              />
            </div>

            {/* 2. Discord / Telegram / WA */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <svg
                  className="w-4 h-4 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                  />
                </svg>
                <span>Discord / Telegram / WA</span>
              </label>
              <input
                type="text"
                placeholder="@username / 08xxxxxxxx"
                className="w-full rounded-lg bg-[#1d2220] border border-[#2c3834] px-3.5 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
              />
            </div>

            {/* 3. Email */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <svg
                  className="w-4 h-4 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>Email</span>
              </label>
              <input
                type="email"
                placeholder="email@example.com"
                className="w-full rounded-lg bg-[#1d2220] border border-[#2c3834] px-3.5 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
              />
            </div>

            {/* 4. Jenis Commission */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <svg
                  className="w-4 h-4 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
                <span>Jenis Commission</span>
              </label>
              <div className="relative">
                <select
                  defaultValue=""
                  className="w-full appearance-none rounded-lg bg-[#1d2220] border border-[#2c3834] px-3.5 py-2.5 text-sm text-gray-200 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
                >
                  <option value="" disabled>
                    Pilih Commission
                  </option>
                  <option value="headshot">Headshot / Icon</option>
                  <option value="bustup">Bust Up</option>
                  <option value="halfbody">Half Body</option>
                  <option value="fullbody">Full Body</option>
                </select>
              </div>
            </div>

            {/* 5. Add-ons *(Optional) */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-white">
                <svg
                  className="w-4 h-4 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>
                  Add-ons{" "}
                  <span className="italic font-normal text-gray-300">
                    *(Optional)
                  </span>
                </span>
              </label>
            </div>

            {/* 6. Extra Character (+80%) */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <svg
                  className="w-4 h-4 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span>Extra Character (+80%)</span>
              </label>
              <select
                defaultValue="0"
                className="w-full appearance-none rounded-lg bg-[#1d2220] border border-[#2c3834] px-3.5 py-2.5 text-sm text-gray-200 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
              >
                <option value="0">Tidak ada</option>
                <option value="1">+1 Character</option>
                <option value="2">+2 Characters</option>
                <option value="3">+3 Characters</option>
              </select>
            </div>

            {/* 7. Background */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <svg
                  className="w-4 h-4 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>Background</span>
              </label>
              <select
                defaultValue=""
                className="w-full appearance-none rounded-lg bg-[#1d2220] border border-[#2c3834] px-3.5 py-2.5 text-sm text-gray-200 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
              >
                <option value="" disabled>
                  Pilih Background
                </option>
                <option value="transparent">Transparent / Plain Color</option>
                <option value="simple">Simple Background</option>
                <option value="detailed">Detailed Background</option>
              </select>
            </div>

            {/* 8. Deskripsi Karakter *(Optional) */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <svg
                  className="w-4 h-4 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                <span>
                  Deskripsi Karakter{" "}
                  <span className="italic font-normal text-gray-300">
                    *(Optional)
                  </span>
                </span>
              </label>
              <textarea
                rows={4}
                placeholder="Jelaskan karakter, pose, ekspresi, outfit, warna, dan detail lainnya..."
                className="w-full rounded-lg bg-[#1d2220] border border-[#2c3834] px-3.5 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition resize-y"
              />
            </div>

            {/* 9. Link Referensi */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <svg
                  className="w-4 h-4 text-emerald-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
                <span>Link Referensi</span>
              </label>
              <input
                type="url"
                placeholder="https://... (*usahakan link Google Drive)"
                className="w-full rounded-lg bg-[#1d2220] border border-[#2c3834] px-3.5 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
              />
              <p className="mt-1.5 text-[11px] italic text-gray-300">
                *Pastikan link memiliki akses publik agar dapat diakses.
              </p>
            </div>

            {/* 10. Estimasi Harga Box */}
            <div className="rounded-xl bg-[#10422d]/65 border border-[#1d6e4c] p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-200/80">
                <svg
                  className="w-4 h-4 text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span>Estimasi Harga</span>
              </div>

              <div className="text-2xl font-bold text-[#10b981] tracking-tight">
                Rp 0
              </div>

              <p className="text-[11px] text-gray-300">
                Harga final akan dikonfirmasi setelah diskusi dan pengecekan
                detail commission.
              </p>

              <div className="pt-2 border-t border-emerald-500/20 text-[11px] space-y-1 text-gray-200">
                <div>
                  <span className="font-semibold text-white">Commission:</span>{" "}
                  -
                </div>
                <div>
                  <span className="font-semibold text-white">
                    Extra Character:
                  </span>{" "}
                  0
                </div>
                <div>
                  <span className="font-semibold text-white">Background:</span>{" "}
                  -
                </div>
              </div>
            </div>

            {/* 11. Submit Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-[#05b374] hover:bg-[#049c65] active:scale-[0.99] py-3 text-sm font-bold text-[#07261a] shadow-lg transition cursor-pointer"
            >
              Submit Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
