import React from "react";
import { Logo } from "../../Components/Logo";

export default function Maintenance() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 text-white flex flex-col justify-between items-center p-6 relative overflow-hidden select-none">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-teal-500/10 rounded-full blur-2xl pointer-events-none"></div>

      {/* Header Logo */}
      <header className="w-full max-w-2xl flex justify-center pt-6 z-10">
        <Logo size="default" />
      </header>

      {/* Main Status Container */}
      <main className="w-full max-w-xl bg-slate-900/80 backdrop-blur-xl border border-emerald-500/20 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/50 text-center my-auto z-10">
        {/* Status Icon */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-amber-500/20 to-red-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner">
          <svg
            className="w-10 h-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
            />
          </svg>
        </div>

        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-5">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          Service Temporarily Suspended • الخدمة متوقفة مؤقتاً
        </div>

        {/* English Heading & Paragraph */}
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100 mb-3">
          Platform Access is Suspended
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
          The Hidayah platform and all integrated AI services have been temporarily deactivated by the developer. User sessions, live scripture routing, and multimodal emotion detection are currently offline.
        </p>

        {/* Arabic Translation for Local Context */}
        <div className="border-t border-emerald-900/50 pt-5 mb-7 text-right" dir="rtl">
          <h2 className="text-lg font-semibold text-emerald-300 mb-1.5">
            تم إيقاف تشغيل المنصة مؤقتاً
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            تم إيقاف خدمات منصة هداية مؤقتاً من قبل مطور النظام. جميع الوظائف السحابية ومعالجة المشاعر متوقفة حالياً. يرجى التواصل مع المطور المسؤول لإعادة تشغيل النظام وتفعيل الخدمات.
          </p>
        </div>

        {/* Action / Contact Developer Box */}
        <div className="bg-emerald-950/60 border border-emerald-700/30 rounded-2xl p-4 sm:p-5 text-left flex items-start gap-3.5">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 shrink-0 mt-0.5">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Action Required
            </h4>
            <p className="text-slate-200 text-xs sm:text-sm mt-0.5">
              Please contact the <strong>Lead System Developer</strong> to authorize and restore full platform availability.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-2xl text-center py-4 text-xs text-slate-400/80 z-10">
        Hidayah AI Platform • System Engineering & Development
      </footer>
    </div>
  );
}
