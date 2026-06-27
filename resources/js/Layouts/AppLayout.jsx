import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function AppLayout({ children, history, onSelectHistoryItem, onClearHistory }) {
    const { auth } = usePage().props;
    const [showGuideModal, setShowGuideModal] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleExitGuest = () => {
        localStorage.removeItem('cabaicare_guest');
        window.location.href = '/login';
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans">
            {/* Top Header */}
            <header className="bg-white border-b border-slate-100 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm sticky top-0 z-40">
                {/* Brand Logo (Triggers Sidebar History) */}
                <button 
                    onClick={() => setIsSidebarOpen(true)}
                    className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition group text-left focus:outline-none"
                    title="Klik untuk membuka riwayat"
                >
                    <div className="bg-emerald-500 p-2 rounded-xl text-white shadow-md shadow-emerald-500/10 flex items-center justify-center w-11 h-11 group-hover:scale-105 transition-transform duration-200">
                        <img src="/images/logo.png" alt="Logo" className="w-full h-full object-contain rounded" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="font-extrabold text-xl text-slate-800 leading-none flex items-center gap-1.5">
                                CabaiCare AI
                                <span className="text-slate-400 group-hover:text-emerald-600 transition-colors text-[10px] select-none">▼</span>
                            </h1>
                            <span className="px-1.5 py-0.5 rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700 text-[10px] font-bold leading-none">
                                🌿 Expert AI
                            </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 font-medium">
                            Klik untuk riwayat • Sistem Pakar Deteksi
                        </p>
                    </div>
                </button>

                {/* Header Actions */}
                <div className="flex items-center gap-3">
                    {/* User profile / Logout / Login */}
                    {auth.user ? (
                        <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 pl-3 pr-2 py-1 rounded-xl">
                            <span className="text-xs font-semibold text-slate-600">
                                {auth.user.name}
                            </span>
                            <Link 
                                href={route('logout')} 
                                method="post" 
                                as="button" 
                                className="text-xs font-bold text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded-lg transition cursor-pointer"
                            >
                                Keluar
                            </Link>
                        </div>
                    ) : (
                        <button 
                            onClick={handleExitGuest} 
                            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl transition cursor-pointer bg-white"
                        >
                            Daftar / Masuk Akun
                        </button>
                    )}

                    <button 
                        onClick={() => setShowGuideModal(true)}
                        className="text-xs font-bold border border-slate-200 px-3 py-1.5 rounded-xl text-slate-600 hover:bg-slate-50 flex items-center gap-1.5 transition cursor-pointer bg-white"
                    >
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Panduan Penggunaan
                    </button>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
                {children}
            </main>

            {/* Sidebar History Panel */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
            <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-white border-r border-slate-100 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-800">Riwayat Analisis</span>
                        {history && history.length > 0 && (
                            <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
                                {history.length}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-3">
                        {history && history.length > 0 && onClearHistory && (
                            <button 
                                onClick={() => {
                                    onClearHistory();
                                    setIsSidebarOpen(false);
                                }} 
                                className="text-[10px] font-extrabold text-red-500 hover:text-red-700 uppercase cursor-pointer"
                            >
                                Hapus
                            </button>
                        )}
                        <button 
                            onClick={() => setIsSidebarOpen(false)} 
                            className="text-slate-400 hover:text-slate-600 cursor-pointer p-1 rounded-lg"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {history && history.length > 0 ? (
                        history.map((item, idx) => (
                            <button 
                                key={idx}
                                onClick={() => {
                                    onSelectHistoryItem(item);
                                    setIsSidebarOpen(false);
                                }}
                                className="w-full text-left p-3 border border-slate-100 hover:border-emerald-200 rounded-2xl flex items-center gap-3 bg-white hover:bg-slate-50 transition cursor-pointer focus:outline-none"
                            >
                                <img src={item.image_path} alt="scan" className="w-12 h-12 object-cover rounded-xl border border-slate-100 shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-xs text-slate-800 truncate">{item.disease}</h4>
                                    <p className="text-[10px] text-slate-400 mt-0.5">Tingkat: {item.severity}</p>
                                </div>
                            </button>
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <span className="text-2xl mb-2 block select-none">🌿</span>
                            <p className="text-xs text-slate-400 font-semibold">Belum ada riwayat</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Panduan Penggunaan Modal */}
            {showGuideModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-2xl border border-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex justify-between items-start">
                            <div className="flex gap-3">
                                <div className="bg-emerald-100 p-2.5 rounded-xl text-emerald-600 flex items-center justify-center w-11 h-11 shrink-0 mt-0.5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-lg text-slate-800">
                                        Panduan Penggunaan CabaiCare AI
                                    </h3>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Cara mengunggah foto untuk tingkat keakuratan diagnosis tertinggi.
                                    </p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setShowGuideModal(false)}
                                className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-50 rounded-lg transition cursor-pointer"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 overflow-y-auto space-y-6">
                            {/* 1. Cara Pengambilan Foto */}
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    1. Cara Pengambilan Foto yang Benar
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Saran Foto Baik */}
                                    <div className="bg-[#ecfdf5] border border-[#a7f3d0] rounded-2xl p-4 flex gap-3">
                                        <span className="bg-[#34d399] text-white w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-sm font-bold mt-0.5">✓</span>
                                        <div>
                                            <h5 className="font-bold text-[#065f46] text-sm">Saran Foto Baik</h5>
                                            <p className="text-[#047857] text-xs leading-relaxed mt-1">
                                                Ambil gambar jarak dekat (close-up) fokus pada 1-2 daun bermasalah. Pastikan cahaya terang alami di pagi/siang hari.
                                            </p>
                                        </div>
                                    </div>
                                    {/* Hindari Foto Buruk */}
                                    <div className="bg-[#fff5f5] border border-[#fecaca] rounded-2xl p-4 flex gap-3">
                                        <span className="bg-[#f87171] text-white w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-sm font-bold mt-0.5">✕</span>
                                        <div>
                                            <h5 className="font-bold text-[#991b1b] text-sm">Hindari Foto Buruk</h5>
                                            <p className="text-[#b91c1c] text-xs leading-relaxed mt-1">
                                                Foto dari terlalu jauh (keseluruhan pohon), foto buram/goyang, atau foto yang sangat gelap di malam hari.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 2. Cara Membaca Hasil */}
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    2. Cara Membaca Hasil Rekomendasi
                                </h4>
                                <div className="space-y-3.5">
                                    <div className="flex gap-3 text-xs leading-relaxed">
                                        <span className="bg-slate-100 text-slate-600 font-bold w-5.5 h-5.5 rounded-lg flex items-center justify-center shrink-0">1</span>
                                        <div>
                                            <span className="font-bold text-slate-700">Akurasi Diagnosis:</span> Menunjukkan tingkat keyakinan model machine learning AI kami terhadap penyakit tersebut.
                                        </div>
                                    </div>
                                    <div className="flex gap-3 text-xs leading-relaxed">
                                        <span className="bg-slate-100 text-slate-600 font-bold w-5.5 h-5.5 rounded-lg flex items-center justify-center shrink-0">2</span>
                                        <div>
                                            <span className="font-bold text-slate-700">Tindakan Darurat & Organik:</span> Kami mengutamakan solusi alami/non-kimia terlebih dahulu demi keberlanjutan lahan Anda.
                                        </div>
                                    </div>
                                    <div className="flex gap-3 text-xs leading-relaxed">
                                        <span className="bg-slate-100 text-slate-600 font-bold w-5.5 h-5.5 rounded-lg flex items-center justify-center shrink-0">3</span>
                                        <div>
                                            <span className="font-bold text-slate-700">Solusi Kimia (Last Resort):</span> Gunakan bahan kimia aktif yang direkomendasikan hanya jika serangan hama/penyakit sudah mencapai batas toleransi ekonomi atau sangat parah.
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Safety Alert */}
                            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex gap-3 text-xs text-amber-800 leading-relaxed">
                                <span className="text-base select-none">💡</span>
                                <div>
                                    <span className="font-bold">Pemberitahuan Keamanan:</span> Layanan ini didukung oleh kecerdasan buatan (Gemini 3.5 Flash). Hasil analisis bertujuan membantu identifikasi awal; konsultasikan dengan penyuluh pertanian setempat untuk penanganan skala besar.
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                            <button 
                                onClick={() => setShowGuideModal(false)}
                                className="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition text-sm cursor-pointer shadow-md shadow-emerald-600/10"
                            >
                                Mengerti & Siap Memulai
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}