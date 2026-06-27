import React, { useState, useEffect } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { useForm, usePage, Head, router } from '@inertiajs/react';

// Mappings for Disease Details (highly clinical/expert content matching the UI mockup)
const diseaseMapping = {
    "Whitefly": {
        scientific: "Bemisia tabaci",
        global: "Whitefly Infestation",
        cause: "Disebabkan oleh serangan hama kutu kebul (whitefly) yang menghisap cairan daun, mengekskresikan embun madu, dan menyebarkan berbagai jenis virus berbahaya.",
        emergency: [
            "Menyemprotkan air bertekanan sedang ke bagian bawah daun untuk menggugurkan kutu kebul secara fisik.",
            "Memangkas daun yang terinfeksi parah yang ditumbuhi jelaga hitam."
        ],
        organic: [
            "Menyemprotkan larutan sabun neem (minyak mimba) atau sabun kalium untuk mematikan kutu kebul secara aman.",
            "Pemasangan perangkap kuning perekat (yellow sticky trap) di dekat kanopi tanaman."
        ]
    },
    "Yellowish": {
        scientific: "Begomovirus / Gemini Virus",
        global: "Yellowish Disease / Jaundice",
        cause: "Infeksi virus kuning (Begomovirus) yang ditularkan oleh hama kutu kebul. Virus menyerang zat hijau daun (klorofil) sehingga daun berubah warna menjadi kuning terang.",
        emergency: [
            "Segera cabut tanaman yang menunjukkan gejala kuning terang agar tidak menjadi sumber penularan.",
            "Karantina lahan dengan mencabut tanaman inang liar (gulma) di pematang."
        ],
        organic: [
            "Gunakan varietas cabai tahan virus (toleran Begomovirus) di penanaman berikutnya.",
            "Semprotkan pestisida nabati secara intensif untuk mengendalikan kutu kebul sebagai vektor pembawa virus."
        ]
    },
    "Damping-off": {
        scientific: "Pythium debaryanum / Rhizoctonia solani",
        global: "Damping-off / Root Rot",
        cause: "Disebabkan oleh infeksi cendawan (jamur) tanah akibat kelembapan tanah yang terlalu tinggi, tanah padat, dan sirkulasi udara buruk pada area pembibitan.",
        emergency: [
            "Pisahkan pembibitan sehat dari bibit yang mulai roboh segera untuk mencegah penularan melingkar.",
            "Hentikan penyiraman sementara dan biarkan media tanam terpapar sinar matahari langsung agar kering."
        ],
        organic: [
            "Mengaplikasikan Trichoderma sp. pada media tanah sebelum penyemaian sebagai agen pengendali hayati.",
            "Gunakan media semai yang porous (drainase lancar) seperti campuran arang sekam dan kompos steril."
        ]
    },
    "Leaf Curl Virus": {
        scientific: "Chili Leaf Curl Virus (ChiLCV)",
        global: "Chili Leaf Curl Virus",
        cause: "Disebabkan oleh virus Gemini/Begomovirus yang ditularkan oleh vektor kutu kebul. Virus memicu pertumbuhan sel daun yang tidak normal sehingga daun mengeriting hebat.",
        emergency: [
            "Memangkas bagian tunas/daun yang baru mulai mengeriting jika serangan masih sangat awal.",
            "Mencabut tanaman yang sudah kerdil parah dan membakarnya jauh dari kebun."
        ],
        organic: [
            "Gunakan mulsa plastik perak untuk memantulkan sinar matahari guna mengusir hama kutu kebul.",
            "Semprotkan imunostimulan tanaman organik atau nutrisi mikro lengkap untuk memulihkan vigor tanaman."
        ]
    },
    "Leaf Spot": {
        scientific: "Cercospora capsici",
        global: "Cercospora Leaf Spot",
        cause: "Disebabkan oleh infeksi jamur Cercospora capsici yang menyebar melalui spora ditiup angin atau cipratan air. Berkembang cepat pada kondisi lingkungan lembap.",
        emergency: [
            "Memotong daun-daun tua bagian bawah yang memiliki bercak melingkar kecokelatan.",
            "Lakukan sanitasi kebun dengan membersihkan daun-daun gugur di sekitar dasar batang tanaman."
        ],
        organic: [
            "Semprotkan fungisida organik berbahan aktif tembaga organik atau larutan sulfur ramah lingkungan.",
            "Atur jarak tanam lebih lebar agar aliran udara lancar dan kelembapan mikro di sekitar daun menurun."
        ]
    },
    "Veinal Mottle Virus": {
        scientific: "Chilli Veinal Mottle Potyvirus (ChiVMV)",
        global: "Chilli Veinal Mottle Virus (ChiVMV)",
        cause: "Infeksi virus Chilli Veinal Mottle yang disebarkan secara non-persisten oleh kutu daun (Aphids). Mengakibatkan gangguan pembentukan pigmen klorofil di sekitar tulang daun.",
        emergency: [
            "Eradikasi (cabut dan musnahkan) tanaman yang menunjukkan gejala mosaik/belang hijau tua-hijau muda.",
            "Bersihkan gulma sefamili Solanaceae di sekitar lahan yang dapat menjadi inang virus."
        ],
        organic: [
            "Kendalikan kutu daun (vektor pembawa) dengan menyemprotkan air rebusan tembakau dicampur sedikit deterjen ramah lingkungan.",
            "Gunakan perangkap kuning perekat untuk memantau kedatangan serangga vektor."
        ]
    },
    "Healthy": {
        scientific: "Capsicum annuum L.",
        global: "Healthy Chili Leaf",
        cause: "Tanaman cabai tumbuh optimal dengan pemenuhan hara seimbang, pengairan teratur, drainase baik, dan bebas dari serangan hama/patogen.",
        emergency: [
            "Lakukan monitoring berkala seminggu dua kali untuk memastikan tidak ada gejala awal serangan hama.",
            "Bersihkan gulma di sekeliling piringan tanaman agar pupuk terserap optimal."
        ],
        organic: [
            "Berikan pupuk kandang/kompos matang dan aplikasikan PGPR (bakteri perakaran) untuk ketahanan jangka panjang.",
            "Jaga kelembapan tanah tetap stabil (tidak becek dan tidak kekeringan)."
        ]
    }
};

const getDiseaseInfo = (diseaseName) => {
    if (!diseaseName) return null;
    const nameLower = diseaseName.toLowerCase();
    if (nameLower.includes("whitefly") || nameLower.includes("kutu kebul") || nameLower.includes("kutu putih")) {
        return diseaseMapping["Whitefly"];
    }
    if (nameLower.includes("yellowish") || nameLower.includes("kuning") || nameLower.includes("jaundice")) {
        return diseaseMapping["Yellowish"];
    }
    if (nameLower.includes("damping") || nameLower.includes("rebah") || nameLower.includes("busuk akar")) {
        return diseaseMapping["Damping-off"];
    }
    if (nameLower.includes("curl") || nameLower.includes("keriting") || nameLower.includes("thrips") || nameLower.includes("tungau")) {
        return diseaseMapping["Leaf Curl Virus"];
    }
    if (nameLower.includes("spot") || nameLower.includes("bercak") || nameLower.includes("cercospora")) {
        return diseaseMapping["Leaf Spot"];
    }
    if (nameLower.includes("mottle") || nameLower.includes("chivmv") || nameLower.includes("veinal")) {
        return diseaseMapping["Veinal Mottle Virus"];
    }
    return diseaseMapping["Healthy"];
};

// Static Library Data for Tab 2
const libraryDiseases = [
    {
        key: "whitefly",
        title: "Whitefly (Kutu Kebul / Kutu Putih)",
        scientific: "Bemisia tabaci",
        global: "Whitefly Infestation",
        thumbnail: "/images/whitefly.png",
        cause: "Disebabkan oleh serangan hama kutu kebul yang menghisap cairan daun, mengekskresikan embun madu, dan menyebarkan berbagai jenis virus berbahaya.",
        symptoms: [
            "Terdapat kutu-kutu kecil berwarna putih/keperakan di bawah permukaan daun.",
            "Daun mengalami klorosis (menguning) dan terdapat bercak-bercak nekrotik.",
            "Daun tertutup lapisan hitam seperti jelaga (embun jelaga).",
            "Tanaman tampak lemas, layu, dan pertumbuhan terhambat."
        ],
        preventions: [
            "Pemasangan perangkap kuning perekat (yellow sticky trap) di dekat kanopi tanaman.",
            "Memanfaatkan musuh alami seperti predator Menochilus sexmaculatus.",
            "Menyemprotkan pestisida nabati secara berkala (misal larutan daun mimba).",
            "Melakukan sanitasi lahan dengan membersihkan gulma inang kutu kebul."
        ]
    },
    {
        key: "yellowish",
        title: "Yellowish / Penyakit Kuning (Jaundice)",
        scientific: "Begomovirus / Gemini Virus",
        global: "Yellowish Disease / Jaundice",
        thumbnail: "/images/yellowish.png",
        cause: "Infeksi virus kuning (Begomovirus) yang ditularkan oleh hama kutu kebul. Virus menyerang zat hijau daun (klorofil) sehingga daun berubah warna menjadi kuning terang.",
        symptoms: [
            "Urat daun menguning, diikuti oleh helai daun yang berubah menjadi kuning cerah secara merata.",
            "Daun tampak lebih kaku dan rapuh daripada biasanya.",
            "Tanaman menjadi kerdil jika terinfeksi sejak fase vegetatif awal.",
            "Jumlah bunga dan buah menurun drastis."
        ],
        preventions: [
            "Menanam varietas cabai yang toleran/tahan terhadap virus kuning.",
            "Melakukan rotasi tanaman dengan tanaman non-inang (seperti jagung atau padi).",
            "Mengendalikan populasi vektor kutu kebul sejak awal tanam.",
            "Memusnahkan tanaman yang mulai menunjukkan gejala menguning sejak dini."
        ]
    },
    {
        key: "damping_off",
        title: "Damping-off (Rebah Kecambah / Busuk Akar)",
        scientific: "Pythium debaryanum / Rhizoctonia solani",
        global: "Damping-off / Root Rot",
        thumbnail: "/images/damping_off.png",
        cause: "Disebabkan oleh infeksi cendawan (jamur) tanah akibat kelembapan tanah yang terlalu tinggi, tanah padat, dan sirkulasi udara buruk pada area pembibitan.",
        symptoms: [
            "Batang bibit di dekat permukaan tanah tampak menyusut, membusuk, dan berwarna cokelat kehitaman.",
            "Bibit tiba-tiba rebah ke tanah dan layu secara mendadak.",
            "Akar membusuk, rapuh, dan mudah tercabut dari media tanam.",
            "Pada pembibitan padat, infeksi menyebar melingkar dengan cepat."
        ],
        preventions: [
            "Sterilisasi media semai dan menggunakan benih berkualitas tinggi yang diberi perlakuan fungisida.",
            "Mengatur drainase dan penyiraman agar media semai tidak terlalu basah/becek.",
            "Menghindari kerapatan bibit yang terlalu padat pada tray semai.",
            "Mengaplikasikan agens hayati Trichoderma sp. pada media tanah sebelum semai."
        ]
    },
    {
        key: "leaf_curl",
        title: "Leaf Curl Virus (Virus Keriting Daun)",
        scientific: "Chili Leaf Curl Virus (ChiLCV)",
        global: "Chili Leaf Curl Virus",
        thumbnail: "/images/leaf_curl.png",
        cause: "Disebabkan oleh virus Gemini/Begomovirus yang ditularkan oleh vektor kutu kebul. Virus memicu pertumbuhan sel daun yang tidak normal sehingga daun mengeriting hebat.",
        symptoms: [
            "Daun mengeriting dan melengkung ke atas membentuk mangkuk.",
            "Urat daun menebal, helai daun mengecil dan berkerut hebat.",
            "Jarak antar ruas batang memendek, membuat pucuk tanaman tampak menumpuk/kerdil.",
            "Tanaman tidak mampu memproduksi bunga dan buah secara optimal."
        ],
        preventions: [
            "Memasang jaring/screen net pada pembibitan untuk mencegah masuknya kutu kebul.",
            "Mengaplikasikan mulsa perak untuk memantulkan sinar matahari dan mengusir hama serangga.",
            "Melakukan eradikasi (pencabutan dan pemusnahan) total pada tanaman bergejala keriting.",
            "Menjaga nutrisi tanaman tetap seimbang terutama unsur mikro untuk memperkuat imun tanaman."
        ]
    },
    {
        key: "leaf_spot",
        title: "Leaf Spot (Bercak Daun)",
        scientific: "Cercospora capsici",
        global: "Cercospora Leaf Spot",
        thumbnail: "/images/leaf_spot.png",
        cause: "Disebabkan oleh infeksi jamur Cercospora capsici yang menyebar melalui spora ditiup angin atau cipratan air. Berkembang cepat pada kondisi lingkungan lembap.",
        symptoms: [
            "Bercak bulat kecil berwarna cokelat tua pada daun dengan bagian tengah berwarna abu-abu muda.",
            "Terdapat lingkaran atau cincin berwarna cokelat kemerahan di sekeliling bercak.",
            "Jika bercak semakin banyak, daun akan menguning dan gugur sebelum waktunya (defoliasi).",
            "Batang dan tangkai buah juga dapat terserang bercak serupa."
        ],
        preventions: [
            "Sanitasi lahan dengan membersihkan dan membakar sisa tanaman yang sakit.",
            "Rotasi tanaman dengan keluarga non-Solanaceae selama minimal satu tahun.",
            "Menghindari penyiraman di sore/malam hari agar daun tidak basah semalaman.",
            "Menggunakan fungisida nabati atau kimia secara bijak jika serangan meluas."
        ]
    },
    {
        key: "veinal_mottle",
        title: "Veinal Mottle Virus (ChiVMV)",
        scientific: "Chilli Veinal Mottle Potyvirus (ChiVMV)",
        global: "Chilli Veinal Mottle Virus (ChiVMV)",
        thumbnail: "/images/veinal_mottle.png",
        cause: "Infeksi virus Chilli Veinal Mottle yang disebarkan secara non-persisten oleh kutu daun (Aphids). Mengakibatkan gangguan pembentukan pigmen klorofil di sekitar tulang daun.",
        symptoms: [
            "Muncul pola hijau tua yang menebal di sepanjang urat daun (vein banding/veinal mottle).",
            "Daun mengalami belang-belang hijau tua dan hijau muda (mosaik).",
            "Tepi daun bergelombang dan permukaan daun menjadi tidak rata.",
            "Buah cabai yang dihasilkan berukuran kecil, belang, dan bentuknya cacat."
        ],
        preventions: [
            "Mengendalikan vektor kutu daun menggunakan pestisida organik (ekstrak tembakau/bawang putih).",
            "Memasang perangkap kuning perekat untuk memonitor kedatangan kutu daun.",
            "Hindari penanaman tumpang sari dengan tanaman sefamili (Solanaceae) yang rentan.",
            "Selalu membersihkan peralatan pertanian dengan disinfektan sebelum digunakan."
        ]
    },
    {
        key: "cabe_sehat",
        title: "Daun Cabai Sehat",
        scientific: "Capsicum annuum L.",
        global: "Healthy Chili Leaf",
        thumbnail: "/images/cabe_sehat.png",
        cause: "Tanaman cabai tumbuh optimal dengan pemenuhan hara seimbang, pengairan teratur, drainase baik, dan bebas dari serangan hama/patogen.",
        symptoms: [
            "Daun berwarna hijau segar merata (tidak belang atau pucat).",
            "Permukaan daun rata, lentur, dan melebar sempurna tanpa kerutan/keriting.",
            "Batang kokoh dan pertumbuhan tunas baru berjalan aktif serta simetris.",
            "Sistem perakaran sehat dan tanaman berbunga/berbuah normal."
        ],
        preventions: [
            "Memberikan pemupukan berimbang (organik dan makro/mikro) sesuai fase tumbuh.",
            "Melakukan penyiraman teratur tanpa menggenangi lahan (sistem drainase baik).",
            "Rutin memonitor kondisi tanaman untuk mendeteksi dini tanda-tanda hama.",
            "Menjaga kebersihan lahan dan memelihara ekosistem mikroba tanah yang baik."
        ]
    }
];

export default function Index({ history }) {
    const { auth, flash } = usePage().props;
    
    // Redirect guard for unauthenticated users not in a guest session
    useEffect(() => {
        if (!auth.user && localStorage.getItem('cabaicare_guest') !== 'true') {
            router.visit(route('login'));
        }
    }, [auth.user]);

    // Active Tab State ('pemindai' or 'perpustakaan')
    const [activeTab, setActiveTab] = useState('pemindai');

    // Tab 1: Scanner States
    const { data, setData, post, processing, errors } = useForm({ image: null });
    const [preview, setPreview] = useState(null);
    const [activeResult, setActiveResult] = useState(null);
    const [scanHistoryList, setScanHistoryList] = useState([]);

    // Feedback states
    const [feedbackSubmitting, setFeedbackSubmitting] = useState(false);
    const [showKoreksiSelect, setShowKoreksiSelect] = useState(false);
    const [koreksiDisease, setKoreksiDisease] = useState('');

    // Reset feedback UI when activeResult changes
    useEffect(() => {
        setShowKoreksiSelect(false);
        setKoreksiDisease('');
    }, [activeResult]);

    const handleSubmitFeedback = (isCorrect) => {
        if (!activeResult) return;
        setFeedbackSubmitting(true);

        router.post(route('scan.feedback', activeResult.id), {
            is_correct: isCorrect,
            suggested_disease: isCorrect ? null : koreksiDisease
        }, {
            preserveScroll: true,
            onFinish: () => {
                setFeedbackSubmitting(false);
            },
            onSuccess: () => {
                // If guest, update local history state and activeResult manually
                if (!auth.user) {
                    const localHistory = localStorage.getItem('cabaicare_local_history');
                    if (localHistory) {
                        const parsed = JSON.parse(localHistory);
                        const updated = parsed.map(item => {
                            if (item.id === activeResult.id) {
                                return {
                                    ...item,
                                    is_correct: isCorrect ? 1 : 0,
                                    suggested_disease: isCorrect ? null : koreksiDisease
                                };
                            }
                            return item;
                        });
                        localStorage.setItem('cabaicare_local_history', JSON.stringify(updated));
                        setScanHistoryList(updated);
                    }
                    setActiveResult(prev => ({
                        ...prev,
                        is_correct: isCorrect ? 1 : 0,
                        suggested_disease: isCorrect ? null : koreksiDisease
                    }));
                }
            }
        });
    };

    // Tab 2: Library States
    const [searchQuery, setSearchQuery] = useState('');
    const [activeLibraryDisease, setActiveLibraryDisease] = useState(libraryDiseases[0]);

    // Load History depending on Auth status (LocalStorage for guests, DB for users)
    useEffect(() => {
        if (auth.user) {
            setScanHistoryList(history || []);
        } else {
            const localHistory = localStorage.getItem('cabaicare_local_history');
            if (localHistory) {
                setScanHistoryList(JSON.parse(localHistory));
            } else {
                setScanHistoryList([]);
            }
        }
    }, [history, auth.user]);

    // Track when FastAPI analysis returns a new result
    useEffect(() => {
        if (flash?.result) {
            const newScan = flash.result;
            setActiveResult(newScan);
            
            // If Guest, update local storage history list
            if (!auth.user) {
                const localHistory = localStorage.getItem('cabaicare_local_history');
                let updated = [];
                if (localHistory) {
                    updated = JSON.parse(localHistory);
                }
                // Prepend new scan if not existing
                if (!updated.some(item => item.id === newScan.id)) {
                    updated.unshift(newScan);
                    localStorage.setItem('cabaicare_local_history', JSON.stringify(updated));
                    setScanHistoryList(updated);
                }
            }
        }
    }, [flash]);

    // Image Input Selection
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            setPreview(URL.createObjectURL(file));
        }
    };

    // Scan form Submit
    const submitScan = (e) => {
        e.preventDefault();
        post(route('scan'), {
            preserveScroll: true,
        });
    };

    // Clear History Button
    const handleClearHistory = () => {
        if (confirm("Apakah Anda yakin ingin menghapus semua riwayat analisis?")) {
            if (auth.user) {
                router.delete(route('history.clear'), {
                    preserveScroll: true,
                });
            } else {
                localStorage.removeItem('cabaicare_local_history');
                setScanHistoryList([]);
                setActiveResult(null);
            }
        }
    };

    // Filter Library List by Search Query
    const filteredLibrary = libraryDiseases.filter(d => 
        d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.scientific.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.global.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <AppLayout 
            history={scanHistoryList} 
            onSelectHistoryItem={(item) => {
                setActiveResult(item);
                setActiveTab('pemindai');
            }} 
            onClearHistory={handleClearHistory}
        >
            <Head title="Pemindai & Sistem Pakar Cabai - CabaiCare AI" />

            {/* Navigation Tabs */}
            <div className="mb-8 flex gap-8 border-b border-slate-100 pb-0">
                <button 
                    onClick={() => setActiveTab('pemindai')}
                    className={`font-bold text-sm pb-3 transition flex items-center gap-2 border-b-2 cursor-pointer ${activeTab === 'pemindai' ? 'text-emerald-700 border-emerald-600 font-extrabold' : 'text-slate-400 hover:text-slate-600 border-transparent'}`}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Pemindai Daun AI
                </button>
                <button 
                    onClick={() => setActiveTab('perpustakaan')}
                    className={`font-bold text-sm pb-3 transition flex items-center gap-2 border-b-2 cursor-pointer ${activeTab === 'perpustakaan' ? 'text-emerald-700 border-emerald-600 font-extrabold' : 'text-slate-400 hover:text-slate-600 border-transparent'}`}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Perpustakaan Penyakit
                </button>
            </div>

            {/* TAB 1: PEMINDAI DAUN AI */}
            {activeTab === 'pemindai' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column: Upload card & History list */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* Upload Form */}
                        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 p-6">
                            <h2 className="text-lg font-bold text-slate-800">Analisis Daun Cabai Baru</h2>
                            <p className="text-xs text-slate-400 mt-1 mb-5">
                                Unggah foto daun cabai yang sakit atau mencurigakan untuk mendiagnosis penyakitnya.
                            </p>

                            <form onSubmit={submitScan} className="space-y-4">
                                <div 
                                    className="border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 flex flex-col items-center justify-center p-2 relative overflow-hidden h-72 transition hover:bg-slate-100/50 cursor-pointer"
                                    onClick={() => document.getElementById('file-upload').click()}
                                >
                                    {preview ? (
                                        <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                                    ) : (
                                        <div className="text-center p-6 flex flex-col items-center">
                                            <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600 mb-3 shadow-sm shadow-emerald-500/5">
                                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <p className="text-emerald-600 font-bold text-sm">Klik untuk memilih foto</p>
                                            <p className="text-[10px] text-slate-400 mt-1">Mendukung format JPG, PNG, atau WEBP</p>
                                        </div>
                                    )}
                                    <input id="file-upload" type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                                </div>

                                {errors.image && <p className="text-red-500 text-xs font-semibold mt-1">{errors.image}</p>}
                                {errors.api && <p className="text-red-500 text-xs font-semibold mt-1">{errors.api}</p>}

                                {preview && (
                                    <button 
                                        type="button"
                                        onClick={() => {
                                            setPreview(null);
                                            setData('image', null);
                                        }}
                                        className="w-full py-2.5 border border-slate-200 text-slate-600 font-semibold rounded-xl text-xs hover:bg-slate-50 transition cursor-pointer"
                                    >
                                        Analisis Ulang / Ganti Foto
                                    </button>
                                )}

                                <button 
                                    type="submit" 
                                    disabled={!data.image || processing}
                                    className={`w-full py-3 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-md ${(!data.image || processing) ? 'bg-slate-100 text-slate-400 border border-slate-100 shadow-none cursor-not-allowed' : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-600/10'}`}
                                >
                                    {processing ? (
                                        <>
                                            <svg className="animate-spin h-4 w-4 text-emerald-700" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Menganalisis Gambar...
                                        </>
                                    ) : (
                                        <>
                                            Analisis Daun
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* Expert Tips */}
                            <div className="mt-5 p-4 rounded-2xl bg-amber-50 border border-amber-200/50 flex gap-3 text-xs leading-relaxed text-amber-800">
                                <span className="text-base select-none">💡</span>
                                <div>
                                    <span className="font-bold text-amber-900">TIPS AHLI:</span> Ambil foto sedekat mungkin (close-up) pada daun cabai dengan pencahayaan yang cukup. Pastikan urat daun, bintik warna, atau kerutan daun terlihat dengan jelas untuk akurasi terbaik dari AI.
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Right Column: AI Analysis Result Panel */}
                    <div className="lg:col-span-7">
                        {activeResult ? (
                            (() => {
                                const details = getDiseaseInfo(activeResult.disease);
                                return (
                                    <div className="bg-[#fff9f6] border border-[#ffeedd] rounded-3xl p-6 shadow-xl shadow-[#ffe7d5]/20 flex flex-col space-y-6">
                                        {/* Badges & Alert Icon Header */}
                                        <div className="flex justify-between items-center border-b border-[#ffe7d5] pb-4">
                                            <div className="flex gap-2">
                                                <span className="bg-[#fecaca] text-[#991b1b] px-3 py-1 rounded-full text-[10px] font-bold border border-[#fca5a5] flex items-center">
                                                    Tingkat: {activeResult.severity || 'Tinggi'}
                                                </span>
                                                <span className="bg-[#dbeafe] text-[#1e40af] px-3 py-1 rounded-full text-[10px] font-bold border border-[#bfdbfe] flex items-center gap-1">
                                                    ✨ Akurasi AI: 92%
                                                </span>
                                            </div>
                                            <span className="bg-[#fecaca]/50 text-[#e11d48] p-1.5 rounded-full border border-[#fca5a5]">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                                </svg>
                                            </span>
                                        </div>

                                        {/* Titles */}
                                        <div>
                                            <h2 className="text-2xl font-extrabold text-slate-800">{activeResult.disease}</h2>
                                            <p className="text-xs text-slate-400 mt-1 font-semibold italic">
                                                {details?.global || 'Scientific Disease Classification'}
                                            </p>
                                        </div>

                                        {/* Image & Cause section */}
                                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                                            <div className="md:col-span-5">
                                                <img 
                                                    src={activeResult.image_path} 
                                                    alt="Uploaded chili leaf" 
                                                    className="w-full h-44 object-cover rounded-2xl border-4 border-white shadow-md shadow-slate-200/50" 
                                                />
                                            </div>
                                            <div className="md:col-span-7 bg-white p-4 rounded-2xl border border-[#ffe7d5] flex flex-col justify-start">
                                                <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5 border-b pb-2 mb-2 border-slate-100">
                                                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    Penyebab Utama
                                                </h4>
                                                <p className="text-slate-500 text-xs leading-relaxed">
                                                    {details?.cause || activeResult.solution}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Recommendations Box */}
                                        <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-5 shadow-sm">
                                            <h3 className="font-extrabold text-[#065f46] text-xs uppercase tracking-wider border-b pb-3 mb-1 border-slate-100 flex items-center gap-1.5">
                                                💡 Rekomendasi Penanganan dan Solusi Praktis
                                            </h3>

                                            {/* Emergency Solutions */}
                                            <div className="bg-amber-50/50 border border-amber-200/50 p-4 rounded-2xl space-y-2.5">
                                                <h4 className="font-bold text-amber-900 text-xs uppercase tracking-wide flex items-center gap-1.5">
                                                    💡 Tindakan Darurat (Mekanis/Kultural)
                                                </h4>
                                                <ul className="space-y-1.5">
                                                    {details?.emergency.map((item, idx) => (
                                                        <li key={idx} className="text-[11px] text-amber-800 flex items-start gap-1.5 leading-relaxed">
                                                            <span className="text-amber-500 shrink-0 font-bold">→</span>
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Organic/Eco Solutions */}
                                            <div className="bg-emerald-50/30 border border-emerald-200/40 p-4 rounded-2xl space-y-2.5">
                                                <h4 className="font-bold text-emerald-900 text-xs uppercase tracking-wide flex items-center gap-1.5">
                                                    🌱 Solusi Organik & Nabati (Ramah Lingkungan)
                                                </h4>
                                                <ul className="space-y-1.5">
                                                    {details?.organic.map((item, idx) => (
                                                        <li key={idx} className="text-[11px] text-emerald-800 flex items-start gap-1.5 leading-relaxed">
                                                            <span className="text-emerald-500 shrink-0 font-bold">→</span>
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        {/* Feedback Loop Section */}
                                        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-4">
                                            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                                                📝 Validasi Hasil Analisis
                                            </h4>

                                            {activeResult.is_correct !== null && activeResult.is_correct !== undefined ? (
                                                <div className={`p-4 rounded-xl text-xs flex gap-2.5 items-start ${activeResult.is_correct ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : 'bg-rose-50 text-rose-800 border border-rose-100'}`}>
                                                    <span className="text-base select-none">{activeResult.is_correct ? '✓' : '✗'}</span>
                                                    <div>
                                                        {activeResult.is_correct ? (
                                                            <p className="font-semibold">Anda mengonfirmasi hasil analisis ini sudah benar. Terima kasih atas umpan balik Anda!</p>
                                                        ) : (
                                                            <div>
                                                                <p className="font-semibold">Anda menandai bahwa analisis ini salah.</p>
                                                                <p className="mt-1 font-medium text-slate-500">Diagnosis yang benar menurut Anda: <strong className="text-rose-900">{activeResult.suggested_disease}</strong>. Data ini akan dipelajari oleh model AI.</p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="space-y-4">
                                                    <p className="text-xs text-slate-500 leading-relaxed">
                                                        Apakah diagnosis penyakit daun cabai di atas sudah sesuai? Bantu kami melatih AI agar lebih akurat.
                                                    </p>
                                                    <div className="flex flex-wrap gap-3">
                                                        <button
                                                            onClick={() => handleSubmitFeedback(true)}
                                                            disabled={feedbackSubmitting}
                                                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition shadow-sm hover:shadow shadow-emerald-600/5 cursor-pointer"
                                                        >
                                                            ✓ Ya, Sudah Benar
                                                        </button>
                                                        <button
                                                            onClick={() => setShowKoreksiSelect(true)}
                                                            disabled={feedbackSubmitting}
                                                            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                                                        >
                                                            ✗ Salah, Koreksi Hasil
                                                        </button>
                                                    </div>

                                                    {showKoreksiSelect && (
                                                        <div className="pt-3 border-t border-slate-100 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                                                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                                                Pilih Diagnosis yang Benar:
                                                            </label>
                                                            <div className="flex flex-col sm:flex-row gap-3">
                                                                <select
                                                                    value={koreksiDisease}
                                                                    onChange={(e) => setKoreksiDisease(e.target.value)}
                                                                    className="flex-1 rounded-xl border border-slate-200 text-xs px-3 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                                                                >
                                                                    <option value="" disabled>-- Pilih Penyakit yang Benar --</option>
                                                                    <option value="Whitefly">Whitefly (Kutu Kebul / Kutu Putih)</option>
                                                                    <option value="Yellowish">Yellowish (Penyakit Kuning / Jaundice)</option>
                                                                    <option value="Damping-off">Damping-off (Rebah Kecambah / Busuk Akar)</option>
                                                                    <option value="Leaf Curl Virus">Leaf Curl Virus (Virus Keriting Daun)</option>
                                                                    <option value="Leaf Spot">Leaf Spot (Bercak Daun)</option>
                                                                    <option value="Veinal Mottle Virus">Veinal Mottle Virus (ChiVMV)</option>
                                                                    <option value="Healthy">Healthy (Daun Cabai Sehat)</option>
                                                                </select>
                                                                <button
                                                                    onClick={() => handleSubmitFeedback(false)}
                                                                    disabled={!koreksiDisease || feedbackSubmitting}
                                                                    className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${(!koreksiDisease || feedbackSubmitting) ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 text-white'}`}
                                                                >
                                                                    Kirim Umpan Balik
                                                                </button>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })()
                        ) : (
                            <div className="h-full border-2 border-dashed border-slate-200 rounded-3xl flex items-center justify-center bg-white min-h-[500px] shadow-sm shadow-slate-200/10">
                                <div className="text-center p-8 flex flex-col items-center">
                                    <div className="bg-slate-50 p-4 rounded-3xl text-slate-400 mb-4 w-16 h-16 flex items-center justify-center">
                                        🌿
                                    </div>
                                    <h3 className="text-slate-800 font-bold text-sm">Belum ada daun yang dianalisis</h3>
                                    <p className="text-slate-400 text-xs mt-1 max-w-xs leading-relaxed">
                                        Unggah foto di panel kiri atau pilih riwayat analisis untuk melihat lembar rekomendasi lengkap di sini.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* TAB 2: PERPUSTAKAAN PENYAKIT */}
            {activeTab === 'perpustakaan' && (
                <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 p-6 flex flex-col">
                    
                    {/* Header + Search bar */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                                Perpustakaan Penyakit Daun Cabai
                            </h2>
                            <p className="text-xs text-slate-400 mt-1">
                                Pelajari bermacam gejala, penyebab, dan penanganan optimal untuk cabai sehat Anda.
                            </p>
                        </div>

                        {/* Search Bar */}
                        <div className="relative w-full md:max-w-xs rounded-xl border border-slate-200 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition duration-200 bg-white">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </span>
                            <input 
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari penyakit/hama..."
                                className="w-full pl-10 pr-4 py-2 border-0 bg-transparent rounded-xl focus:ring-0 focus:outline-none text-xs text-slate-700 placeholder-slate-400"
                            />
                        </div>
                    </div>

                    {/* Columns layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        
                        {/* Library List Column */}
                        <div className="lg:col-span-5 space-y-3">
                            {filteredLibrary.length > 0 ? (
                                filteredLibrary.map((disease) => (
                                    <button
                                        key={disease.key}
                                        onClick={() => setActiveLibraryDisease(disease)}
                                        className={`w-full text-left p-3 border rounded-2xl flex items-center gap-3.5 transition cursor-pointer ${activeLibraryDisease.key === disease.key ? 'border-emerald-500 bg-emerald-50/20 shadow-md shadow-emerald-500/5' : 'border-slate-100 hover:bg-slate-50 bg-white'}`}
                                    >
                                        <img 
                                            src={disease.thumbnail} 
                                            alt={disease.title} 
                                            className="w-14 h-14 object-cover rounded-xl border border-slate-100 shrink-0" 
                                        />
                                        <div className="min-w-0">
                                            <h4 className="font-bold text-xs text-slate-800">{disease.title}</h4>
                                            <p className="text-[10px] text-slate-400 mt-1 italic font-medium truncate">{disease.scientific}</p>
                                        </div>
                                    </button>
                                ))
                            ) : (
                                <div className="text-center py-10 border border-dashed border-slate-100 rounded-2xl bg-slate-50/40">
                                    <p className="text-xs text-slate-400 font-semibold">Tidak ditemukan hasil pencarian</p>
                                </div>
                            )}
                        </div>

                        {/* Library Details Column */}
                        <div className="lg:col-span-7">
                            {activeLibraryDisease && (
                                <div className="space-y-6">
                                    
                                    {/* Thumbnail, Name, Scientific, Global */}
                                    <div className="flex flex-col md:flex-row gap-5 items-start">
                                        <img 
                                            src={activeLibraryDisease.thumbnail} 
                                            alt={activeLibraryDisease.title} 
                                            className="w-full md:w-36 h-36 object-cover rounded-2xl border border-slate-100 shadow-sm" 
                                        />
                                        <div className="space-y-2">
                                            <span className="px-2 py-0.5 rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700 text-[10px] font-bold leading-none inline-block">
                                                🌿 Pakar Botani
                                            </span>
                                            <h3 className="text-xl font-extrabold text-slate-800">{activeLibraryDisease.title}</h3>
                                            <div className="space-y-1 font-semibold">
                                                <p className="text-xs text-slate-500">
                                                    Penyebab Ilmiah: <span className="italic text-slate-600">{activeLibraryDisease.scientific}</span>
                                                </p>
                                                <p className="text-xs text-slate-400">
                                                    Nama Global: <span className="text-slate-600">{activeLibraryDisease.global}</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Penyebab & Cara Penularan */}
                                    <div className="bg-[#f8fafc] border border-slate-200/50 rounded-2xl p-4 space-y-1.5">
                                        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                                            Penyebab & Cara Penularan
                                        </h4>
                                        <p className="text-slate-500 text-xs leading-relaxed">
                                            {activeLibraryDisease.cause}
                                        </p>
                                    </div>

                                    {/* Gejala and Pencegahan Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-5">
                                        
                                        {/* Symptoms */}
                                        <div className="space-y-3">
                                            <h4 className="font-bold text-amber-700 text-xs uppercase tracking-wider flex items-center gap-1.5">
                                                ⚠ Daftar Gejala Umum
                                            </h4>
                                            <ul className="space-y-2.5">
                                                {activeLibraryDisease.symptoms.map((sym, idx) => (
                                                    <li key={idx} className="text-xs text-slate-500 flex items-start gap-2 leading-relaxed">
                                                        <span className="text-amber-500 shrink-0 select-none">•</span>
                                                        {sym}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Preventions */}
                                        <div className="space-y-3">
                                            <h4 className="font-bold text-emerald-700 text-xs uppercase tracking-wider flex items-center gap-1.5">
                                                ✓ Langkah Pencegahan
                                            </h4>
                                            <ul className="space-y-2.5">
                                                {activeLibraryDisease.preventions.map((prev, idx) => (
                                                    <li key={idx} className="text-xs text-slate-500 flex items-start gap-2 leading-relaxed">
                                                        <span className="text-emerald-500 shrink-0 select-none">•</span>
                                                        {prev}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                    </div>

                                </div>
                            )}
                        </div>

                    </div>

                </div>
            )}
        </AppLayout>
    );
}