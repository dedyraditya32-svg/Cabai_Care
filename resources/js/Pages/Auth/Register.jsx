import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const handlePasswordChange = (val) => {
        // Mirrored so password_confirmation passes Laravel validation rules
        setData((prev) => ({
            ...prev,
            password: val,
            password_confirmation: val,
        }));
    };

    const handleContinueAsGuest = () => {
        localStorage.setItem('cabaicare_guest', 'true');
        window.location.href = '/';
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <Head title="Daftar Akun - CabaiCare AI" />

            {/* Logo & Header */}
            <div className="text-center flex flex-col items-center">
                <div className="bg-emerald-500 p-3.5 rounded-[22px] text-white shadow-lg shadow-emerald-500/20 mb-4 flex items-center justify-center w-16 h-16">
                    <img src="/images/logo.png" alt="Logo" className="w-full h-full object-contain rounded-md" />
                </div>
                <h1 className="text-3xl font-extrabold text-slate-800 flex items-center justify-center gap-2">
                    CabaiCare <span className="text-emerald-600">AI</span> 
                    <span className="px-2 py-0.5 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-semibold flex items-center gap-1">
                        🌿 Sistem Pakar
                    </span>
                </h1>
                <p className="text-center text-sm text-slate-500 mt-3 max-w-sm leading-relaxed">
                    Deteksi otomatis penyakit daun cabai Anda dalam hitungan detik menggunakan Kecerdasan Buatan tingkat lanjut.
                </p>
            </div>

            {/* Form Card */}
            <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-8 mt-8">
                {/* Tabs */}
                <div className="flex border-b border-slate-100 mb-8">
                    <Link 
                        href={route('login')} 
                        className="w-1/2 text-center pb-4 text-base font-semibold text-slate-400 hover:text-slate-600 transition"
                    >
                        Masuk Akun
                    </Link>
                    <Link 
                        href={route('register')} 
                        className="w-1/2 text-center pb-4 text-base font-bold text-emerald-700 border-b-2 border-emerald-600 transition"
                    >
                        Daftar Akun
                    </Link>
                </div>

                <form onSubmit={submit} className="space-y-5">
                    {/* Nama Lengkap */}
                    <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Nama Lengkap
                        </label>
                        <div className="relative rounded-xl border border-slate-200 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition duration-200 bg-white">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </span>
                            <input 
                                type="text" 
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Nama Lengkap Anda" 
                                className="w-full pl-12 pr-4 py-3 border-0 bg-transparent rounded-xl focus:ring-0 focus:outline-none text-sm text-slate-700 placeholder-slate-400"
                                required 
                            />
                        </div>
                        {errors.name && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.name}</p>}
                    </div>

                    {/* Alamat Email */}
                    <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Alamat Email
                        </label>
                        <div className="relative rounded-xl border border-slate-200 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition duration-200 bg-white">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </span>
                            <input 
                                type="email" 
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="nama@email.com" 
                                className="w-full pl-12 pr-4 py-3 border-0 bg-transparent rounded-xl focus:ring-0 focus:outline-none text-sm text-slate-700 placeholder-slate-400"
                                required 
                            />
                        </div>
                        {errors.email && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.email}</p>}
                    </div>

                    {/* Kata Sandi */}
                    <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Kata Sandi
                        </label>
                        <div className="relative rounded-xl border border-slate-200 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition duration-200 bg-white">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </span>
                            <input 
                                type={showPassword ? "text" : "password"} 
                                value={data.password}
                                onChange={(e) => handlePasswordChange(e.target.value)}
                                placeholder="Minimal 6 karakter" 
                                className="w-full pl-12 pr-12 py-3 border-0 bg-transparent rounded-xl focus:ring-0 focus:outline-none text-sm text-slate-700 placeholder-slate-400"
                                required 
                            />
                            <button 
                                type="button" 
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 focus:outline-none"
                            >
                                {showPassword ? (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                                    </svg>
                                ) : (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        {errors.password && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.password}</p>}
                    </div>

                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        disabled={processing}
                        className="w-full py-3.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition duration-200 shadow-md hover:shadow-lg shadow-emerald-600/10 flex items-center justify-center gap-2 text-sm cursor-pointer"
                    >
                        {processing ? 'Memproses...' : 'Daftar Sekarang'}
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <div className="flex-grow border-t border-slate-100"></div>
                    <span className="mx-4 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Atau</span>
                    <div className="flex-grow border-t border-slate-100"></div>
                </div>

                {/* Guest Button */}
                <button 
                    type="button" 
                    onClick={handleContinueAsGuest}
                    className="w-full py-3.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition duration-200 text-sm flex items-center justify-center cursor-pointer bg-white"
                >
                    Lanjutkan sebagai Tamu
                </button>
            </div>

            {/* Note */}
            <div className="w-full max-w-lg mt-6 p-4 rounded-2xl bg-amber-50/70 border border-amber-200/50 flex gap-3 text-xs text-amber-800 leading-relaxed shadow-sm">
                <span className="text-base select-none">💡</span>
                <div>
                    <span className="font-bold">Keuntungan Memiliki Akun:</span> Riwayat diagnosis daun cabai Anda akan otomatis tersimpan permanen di cloud database server, sehingga tidak akan hilang saat menghapus data browser.
                </div>
            </div>
        </div>
    );
}
