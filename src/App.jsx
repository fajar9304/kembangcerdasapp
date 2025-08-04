import React, { useState, useEffect, useMemo } from 'react';

// --- DATA SAINTIFIK (Berdasarkan CDC Milestones, diperluas hingga 6 bulan) ---
const initialMilestoneData = [
    // Usia 0-2 Bulan
    { id: 'M1', ageRange: [0, 2], domain: 'Sosial & Emosional', title: 'Mulai tenang saat diangkat atau melihat wajah Anda', description: 'Kemampuan untuk menenangkan diri adalah fondasi pertama regulasi emosi. Kontak mata dan sentuhan fisik membangun rasa aman.', activities: [{ title: 'Gendong & Tatap', desc: 'Saat bayi rewel, angkat dan dekap di dada Anda. Tatap matanya dengan lembut dan ajak bicara dengan suara pelan.' }], fatherRoles: [{ title: 'Dekapan Ayah', desc: 'Ayah memiliki detak jantung yang lebih stabil dan suara yang lebih berat, yang bisa sangat menenangkan bayi. Lakukan skin-to-skin contact.' }], motherNutritionPrompt: 'Berikan 5 ide makanan kaya Magnesium dan Triptofan untuk ibu menyusui di Indonesia guna membantu produksi hormon penenang dalam ASI. Fokus pada bahan lokal.', status: 'locked' },
    { id: 'M2', ageRange: [0, 2], domain: 'Bahasa & Komunikasi', title: 'Mengeluarkan suara selain menangis (cooing & gurgling)', description: 'Ini adalah percobaan pertama bayi dalam menggunakan pita suara dan mulutnya untuk berkomunikasi, cikal bakal dari kemampuan berbicara.', activities: [{ title: 'Obrolan Tatap Muka', desc: 'Posisikan wajah Anda sekitar 20-30 cm dari wajah bayi. Saat ia bersuara, tirukan suaranya dengan antusias.' }], fatherRoles: [{ title: 'Duet Suara Berat', desc: 'Suara Ayah yang lebih dalam memberikan rentang frekuensi yang berbeda untuk didengar bayi. Lakukan "duet" cooing bersama bayi.' }], motherNutritionPrompt: 'Berikan 5 contoh makanan kaya Kolin dan Asam Folat untuk ibu menyusui di Indonesia untuk mendukung perkembangan area bahasa di otak bayi. Gunakan bahan yang mudah didapat.', status: 'locked' },
    { id: 'M3', ageRange: [0, 2], domain: 'Kognitif', title: 'Mengikuti objek bergerak dengan mata', description: 'Menunjukkan perkembangan koordinasi mata dan kemampuan otak untuk memproses objek visual secara berkelanjutan.', activities: [{ title: 'Parade Mainan Lambat', desc: 'Gerakkan mainan berwarna cerah atau kontras (hitam-putih) secara perlahan dari satu sisi ke sisi lain di depan wajah bayi.' }], fatherRoles: [{ title: 'Permainan Cilukba Lambat', desc: 'Ayah bisa bersembunyi di balik bantal dan muncul perlahan di sisi yang berbeda untuk melatih pelacakan visual bayi.' }], motherNutritionPrompt: 'Berikan 5 ide menu makanan kaya Lutein dan Vitamin A untuk ibu menyusui di Indonesia untuk mendukung kesehatan mata dan perkembangan visual bayi. Prioritaskan sayuran dan buah-buahan lokal.', status: 'locked' },
    { id: 'M4', ageRange: [0, 2], domain: 'Motorik Kasar', title: 'Mengangkat kepala sejenak saat tengkurap (Tummy Time)', description: 'Ini adalah latihan fundamental untuk memperkuat otot leher, punggung, dan bahu, yang krusial untuk milestone selanjutnya.', activities: [{ title: 'Tummy Time Singkat & Sering', desc: 'Lakukan tummy time di permukaan yang datar dan aman selama 1-3 menit beberapa kali sehari.' }], fatherRoles: [{ title: 'Arena Bermain Ayah', desc: 'Ayah bisa berbaring telentang dan melakukan tummy time dengan bayi di atas dada Ayah. Ini membuat tummy time lebih menyenangkan.' }], motherNutritionPrompt: 'Berikan 5 rekomendasi makanan kaya Kalsium dan Protein untuk ibu menyusui di Indonesia untuk mendukung pertumbuhan otot dan tulang bayi.', status: 'locked' },
    
    // Usia 3-4 Bulan
    { id: 'M5', ageRange: [3, 4], domain: 'Sosial & Emosional', title: 'Tersenyum spontan untuk bersosialisasi', description: 'Senyum sosial adalah tanda bahwa bayi mulai memahami interaksi dua arah dan menggunakan ekspresi untuk terhubung dengan orang lain.', activities: [{ title: 'Permainan Cermin', desc: 'Ajak bayi melihat cermin bersama. Tunjuk bayangannya dan bayangan Anda sambil tersenyum dan berbicara.' }], fatherRoles: [{ title: 'Raja Muka Lucu', desc: 'Ayah bisa membuat berbagai ekspresi wajah lucu untuk memancing senyum dan tawa dari bayi.' }], motherNutritionPrompt: 'Berikan 5 ide camilan sehat kaya Omega-3 untuk ibu menyusui di Indonesia untuk meningkatkan mood dan mendukung perkembangan otak sosial bayi.', status: 'locked' },
    { id: 'M6', ageRange: [3, 4], domain: 'Bahasa & Komunikasi', title: 'Mulai mengoceh (babbling) dan meniru suara', description: 'Bayi sedang bereksperimen dengan kombinasi huruf vokal dan konsonan (seperti "ba-ba", "da-da"), sebuah langkah penting menuju kata pertama.', activities: [{ title: 'Jawab Ocehannya', desc: 'Setiap kali bayi mengoceh, tanggapi seolah Anda mengerti. Gunakan kata-kata sederhana dan ulangi ocehannya.' }], fatherRoles: [{ title: 'Orkestra Suara', desc: 'Buat berbagai macam suara (suara binatang, kendaraan) untuk ditiru oleh bayi. Ini melatih kepekaan pendengarannya.' }], motherNutritionPrompt: 'Berikan 5 contoh makanan kaya Zinc dan Zat Besi untuk ibu menyusui di Indonesia untuk mendukung fungsi kognitif dan kemampuan bayi meniru suara.', status: 'locked' },
    { id: 'M7', ageRange: [3, 4], domain: 'Motorik Halus', title: 'Menggenggam dan menggoyangkan mainan', description: 'Menunjukkan peningkatan koordinasi tangan-mata dan kekuatan genggaman.', activities: [{ title: 'Raih Mainan Gantung', desc: 'Gantungkan mainan yang aman di atas bayi (saat telentang) agar ia termotivasi untuk meraih dan menggenggamnya.' }], fatherRoles: [{ title: 'Tukar Mainan', desc: 'Berikan mainan ringan ke satu tangan bayi. Setelah ia menggenggamnya, tawarkan mainan lain untuk melihat apakah ia mencoba meraihnya juga.' }], motherNutritionPrompt: 'Berikan 5 ide lauk pauk kaya Protein dan Vitamin B kompleks untuk ibu menyusui di Indonesia untuk mendukung energi dan perkembangan koordinasi motorik bayi.', status: 'locked' },

    // Usia 5-6 Bulan
    { id: 'M8', ageRange: [5, 6], domain: 'Kognitif', title: 'Merespons saat namanya dipanggil', description: 'Ini adalah tanda awal kesadaran diri dan kemampuan untuk membedakan suara namanya dari suara lain.', activities: [{ title: 'Panggil & Puji', desc: 'Dari jarak dekat, panggil nama bayi dengan jelas. Saat ia menoleh, berikan pujian, senyuman, atau ciuman.' }], fatherRoles: [{ title: 'Permainan Sembunyi Panggil', desc: 'Ayah bisa bersembunyi di balik pintu dan memanggil nama bayi, lalu muncul dengan senyum saat bayi mencari sumber suara.' }], motherNutritionPrompt: 'Berikan 5 ide menu sarapan kaya Zat Besi untuk ibu menyusui di Indonesia untuk mendukung konsentrasi dan fungsi pendengaran bayi.', status: 'locked' },
    { id: 'M9', ageRange: [5, 6], domain: 'Motorik Kasar', title: 'Mulai berguling dari telentang ke tengkurap (dan sebaliknya)', description: 'Ini adalah pencapaian besar dalam mobilitas, menunjukkan kekuatan inti (core strength) dan koordinasi tubuh yang baik.', activities: [{ title: 'Guling Berbantu', desc: 'Letakkan mainan di salah satu sisi bayi untuk memotivasinya berbalik. Bantu dengan sedikit dorongan lembut pada pinggulnya.' }], fatherRoles: [{ title: 'Pemandu Sorak', desc: 'Ciptakan lingkungan yang aman dan luas di lantai. Tugas Ayah adalah memberi semangat dari sisi yang dituju bayi, membuatnya merasa aman untuk mencoba.' }], motherNutritionPrompt: 'Berikan 5 rekomendasi makanan kaya Vitamin D dan Kalsium untuk ibu menyusui di Indonesia untuk memperkuat tulang yang menopang gerakan berguling bayi.', status: 'locked' },
    { id: 'M10', ageRange: [5, 6], domain: 'Sosial & Emosional', title: 'Mengenali wajah orang-orang terdekat', description: 'Bayi mulai memiliki memori visual yang lebih kuat dan bisa membedakan antara orang yang familiar dengan orang asing.', activities: [{ title: 'Album Foto Keluarga', desc: 'Tunjukkan foto-foto anggota keluarga (Ayah, Nenek, Kakek) dan sebutkan nama mereka. "Ini foto Ayah!"' }], fatherRoles: [{ title: 'Jadilah Wajah Familiar', desc: 'Konsistensi adalah kunci. Pastikan Ayah sering berinteraksi tatap muka dengan bayi setiap hari, bahkan untuk beberapa menit, untuk memperkuat ikatan dan pengenalan.' }], motherNutritionPrompt: 'Berikan 5 ide masakan rumahan yang lezat dan bergizi (comfort food) untuk ibu menyusui di Indonesia, karena ibu yang bahagia akan mentransfer emosi positif ke bayi.', status: 'locked' },
];


// --- Komponen UI & Logika ---

const Icon = ({ name, className, path }) => {
    const icons = {
        baby: <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-3.74-2.72a3 3 0 00-4.682 2.72 9.094 9.094 0 003.741.479m-4.245-4.245a3 3 0 114.245-4.245 3 3 0 01-4.245 4.245zM12 12a3 3 0 100-6 3 3 0 000 6z" />,
        nutrition: <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9" />,
        father: <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />,
        back: <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />,
        chart: <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />,
        check: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
        question: <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />,
        chevron: <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    };
    return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>{icons[name] || <path d={path} />}</svg>;
}

const Tooltip = ({ text }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="relative inline-flex">
            <button onClick={() => setIsOpen(!isOpen)} className="ml-2 text-gray-400 hover:text-blue-600">
                <Icon name="question" className="w-5 h-5"/>
            </button>
            {isOpen && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-gray-800 text-white text-xs rounded-lg p-3 shadow-lg z-10">
                    {text}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-gray-800"></div>
                </div>
            )}
        </div>
    );
};

const WelcomePage = ({ onProfileSubmit }) => {
    const [childName, setChildName] = useState('');
    const [dob, setDob] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (childName && dob) {
            onProfileSubmit({ name: childName, dob });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-green-100 p-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Selamat Datang di</h1>
                <h2 className="text-4xl font-extrabold text-blue-600 mb-6">Kembang Cerdas</h2>
                <p className="text-gray-600 mb-8">Platform untuk memantau, menstimulasi, dan mendukung tumbuh kembang emas si kecil bersama-sama.</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-left text-sm font-medium text-gray-700 mb-1">Nama Panggilan si Kecil</label>
                        <input type="text" value={childName} onChange={(e) => setChildName(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Contoh: Bintang" required />
                    </div>
                    <div>
                        <label className="block text-left text-sm font-medium text-gray-700 mb-1">Tanggal Lahir</label>
                        <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300">Mulai Petualangan</button>
                </form>
            </div>
        </div>
    );
};

const DashboardPage = ({ child, milestones, onSelectMilestone, setPage, onSimulateNewChild }) => {
    const getAgeInMonths = (dob) => {
        const today = new Date();
        const birthDate = new Date(dob);
        let months = (today.getFullYear() - birthDate.getFullYear()) * 12;
        months -= birthDate.getMonth();
        months += today.getMonth();
        return months < 0 ? 0 : months;
    };
    
    const ageInMonths = useMemo(() => getAgeInMonths(child.dob), [child.dob]);
    const activeMilestones = milestones.filter(m => ageInMonths >= m.ageRange[0] && ageInMonths <= m.ageRange[1]);

    const getStatusChip = (status) => {
        switch (status) {
            case 'completed': return <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-1 rounded-full">Selesai</span>;
            case 'active': return <span className="text-xs font-medium bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Dikerjakan</span>;
            default: return <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Belum</span>;
        }
    };

    return (
        <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Dasbor {child.name}</h1>
                    <p className="text-blue-600 font-semibold">Usia: {ageInMonths} bulan</p>
                </div>
                <div className="mb-6">
                    <div className="flex items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-700">Fokus Minggu Ini</h2>
                        <Tooltip text="Ini adalah tonggak perkembangan (milestones) yang direkomendasikan untuk usia si kecil saat ini, berdasarkan panduan CDC." />
                    </div>
                    <div className="space-y-3">
                        {activeMilestones.length > 0 ? activeMilestones.map(milestone => (
                            <div key={milestone.id} onClick={() => onSelectMilestone(milestone.id)} className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow">
                                <div className="flex-1 pr-4">
                                    <p className="font-semibold text-gray-800">{milestone.title}</p>
                                    <p className="text-sm text-gray-500">{milestone.domain}</p>
                                </div>
                                <div className="flex items-center space-x-3">
                                   {getStatusChip(milestone.status)}
                                   <Icon name="chevron" className="w-5 h-5 text-gray-400"/>
                                </div>
                            </div>
                        )) : (
                            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                                <p className="text-gray-600">Tidak ada milestone aktif untuk usia ini dalam data kami.</p>
                                <p className="text-sm text-gray-400 mt-1">Coba masukkan usia antara 0-6 bulan.</p>
                            </div>
                        )}
                    </div>
                </div>
                <div className="space-y-4">
                    <button onClick={() => setPage('report')} className="flex items-center justify-center w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors">
                        <Icon name="chart" className="w-5 h-5 mr-2" /> Lihat Laporan Perkembangan
                    </button>
                    <button onClick={onSimulateNewChild} className="flex items-center justify-center w-full bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors">
                        Simulasikan Anak Lain
                    </button>
                </div>
            </div>
        </div>
    );
};

const MilestoneDetailPage = ({ milestone, setPage, onUpdateStatus }) => {
    const [activeTab, setActiveTab] = useState('anak');
    const [nutritionAdvice, setNutritionAdvice] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const getNutritionAdviceFromGemini = async () => {
        setIsLoading(true);
        setError('');
        setNutritionAdvice('');
        try {
            const prompt = milestone.motherNutritionPrompt;
            const payload = { contents: [{ role: "user", parts: [{ text: prompt }] }] };
            const apiKey = ""; // Disediakan oleh lingkungan Canvas
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
            const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (!response.ok) throw new Error(`API error: ${response.statusText}`);
            const result = await response.json();
            if (result.candidates && result.candidates.length > 0) {
                const text = result.candidates[0].content.parts[0].text;
                setNutritionAdvice(text);
            } else {
                throw new Error("Tidak ada rekomendasi yang ditemukan.");
            }
        } catch (err) {
            setError(err.message);
            console.error("Gemini API Error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const TabButton = ({ tabName, icon, label }) => (
        <button onClick={() => setActiveTab(tabName)} className={`flex-1 flex items-center justify-center p-3 text-sm font-bold rounded-t-lg border-b-4 transition-colors ${ activeTab === tabName ? 'text-blue-600 border-blue-600' : 'text-gray-500 border-transparent hover:bg-gray-100' }`}>
            <Icon name={icon} className="w-5 h-5 mr-2" /> {label}
        </button>
    );

    return (
        <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <button onClick={() => setPage('dashboard')} className="flex items-center text-blue-600 mb-4 font-semibold">
                    <Icon name="back" className="w-5 h-5 mr-2" /> Kembali ke Dasbor
                </button>
                <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
                    <p className="text-sm text-blue-600 font-semibold">{milestone.domain}</p>
                    <h1 className="text-2xl font-bold text-gray-800 mt-1">{milestone.title}</h1>
                    <p className="text-gray-600 mt-2">{milestone.description}</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm">
                    <div className="flex border-b"><TabButton tabName="anak" icon="baby" label="Aktivitas Anak" /><TabButton tabName="ibu" icon="nutrition" label="Nutrisi Ibu" /><TabButton tabName="ayah" icon="father" label="Peran Ayah" /></div>
                    <div className="p-6">
                        {activeTab === 'anak' && <div className="space-y-4">{milestone.activities.map((act, index) => <div key={index} className="p-4 bg-blue-50 rounded-lg"><h3 className="font-bold text-blue-800">{act.title}</h3><p className="text-sm text-blue-700">{act.desc}</p></div>)}</div>}
                        {activeTab === 'ibu' && <div><button onClick={getNutritionAdviceFromGemini} disabled={isLoading} className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 disabled:bg-green-300 mb-4">{isLoading ? 'Meminta Saran Gizi...' : 'Dapatkan Rekomendasi Menu dari AI'}</button>{error && <p className="text-red-500 text-sm">Error: {error}</p>}{nutritionAdvice && <div className="prose prose-sm max-w-none text-gray-700">{nutritionAdvice.split('\n').map((line, i) => { if (line.startsWith('* ') || line.match(/^\d\./)) { return <li key={i}>{line.replace(/^\* |^\d\. /, '')}</li>; } return <p key={i}>{line}</p>; })}</div>}</div>}
                        {activeTab === 'ayah' && <div className="space-y-4">{milestone.fatherRoles.map((role, index) => <div key={index} className="p-4 bg-indigo-50 rounded-lg"><h3 className="font-bold text-indigo-800">{role.title}</h3><p className="text-sm text-indigo-700">{role.desc}</p></div>)}</div>}
                    </div>
                </div>
                <div className="mt-6 bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-3">Update Status Perkembangan Ini</h3>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button onClick={() => onUpdateStatus(milestone.id, 'active')} className="flex-1 bg-yellow-100 text-yellow-800 font-semibold py-2 px-4 rounded-lg border border-yellow-300 hover:bg-yellow-200">Tandai: Sedang Mencoba</button>
                        <button onClick={() => onUpdateStatus(milestone.id, 'completed')} className="flex-1 bg-green-100 text-green-800 font-semibold py-2 px-4 rounded-lg border border-green-300 hover:bg-green-200">Tandai: Sudah Bisa</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ReportPage = ({ milestones, setPage }) => {
    const completed = milestones.filter(m => m.status === 'completed').length;
    const total = milestones.length;
    return (
        <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <button onClick={() => setPage('dashboard')} className="flex items-center text-blue-600 mb-4 font-semibold"><Icon name="back" className="w-5 h-5 mr-2" /> Kembali ke Dasbor</button>
                <div className="bg-white p-6 rounded-xl shadow-sm mb-6 text-center">
                    <h1 className="text-2xl font-bold text-gray-800">Laporan Perkembangan</h1>
                    <p className="text-gray-600 mt-1">Anda telah menyelesaikan <span className="font-bold text-green-600">{completed}</span> dari <span className="font-bold">{total}</span> milestone yang tersedia dalam data.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-xl font-bold text-gray-700 mb-4">Milestone yang Telah Dicapai</h2>
                    <ul className="space-y-3">
                        {milestones.filter(m => m.status === 'completed').map(m => <li key={m.id} className="flex items-center p-3 bg-green-50 rounded-lg"><Icon name="check" className="w-6 h-6 text-green-600 mr-3" /><div><p className="font-semibold text-gray-800">{m.title}</p><p className="text-sm text-gray-500">{m.domain}</p></div></li>)}
                    </ul>
                    {completed === 0 && <p className="text-center text-gray-500 py-4">Belum ada milestone yang selesai. Teruslah bersemangat!</p>}
                </div>
            </div>
        </div>
    );
};

export default function App() {
    const [child, setChild] = useState(null);
    const [milestones, setMilestones] = useState(initialMilestoneData);
    const [page, setPage] = useState('welcome'); // welcome, dashboard, detail, report
    const [selectedMilestoneId, setSelectedMilestoneId] = useState(null);

    const handleProfileSubmit = (profile) => {
        setChild(profile);
        setMilestones(initialMilestoneData); // Reset milestones for new child simulation
        setPage('dashboard');
    };
    
    const handleSimulateNewChild = () => {
        setChild(null);
        setPage('welcome');
    };

    const handleSelectMilestone = (id) => {
        setSelectedMilestoneId(id);
        setPage('detail');
    };

    const updateMilestoneStatus = (id, status) => {
        setMilestones(prev => prev.map(m => m.id === id ? { ...m, status } : m));
        alert(`Status untuk milestone ini telah diperbarui menjadi "${status}"!`);
        setPage('dashboard');
    };

    const renderPage = () => {
        if (!child || page === 'welcome') {
            return <WelcomePage onProfileSubmit={handleProfileSubmit} />;
        }
        switch (page) {
            case 'dashboard':
                return <DashboardPage child={child} milestones={milestones} onSelectMilestone={handleSelectMilestone} setPage={setPage} onSimulateNewChild={handleSimulateNewChild} />;
            case 'detail':
                const selected = milestones.find(m => m.id === selectedMilestoneId);
                return <MilestoneDetailPage milestone={selected} setPage={setPage} onUpdateStatus={updateMilestoneStatus} />;
            case 'report':
                return <ReportPage milestones={milestones} setPage={setPage} />;
            default:
                return <WelcomePage onProfileSubmit={handleProfileSubmit} />;
        }
    };

    return (
        <div className="font-sans antialiased">
            {renderPage()}
        </div>
    );
}
