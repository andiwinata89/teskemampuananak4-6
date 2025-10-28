<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tes Gaya Belajar Anak Usia 3–6 Tahun | MindLabs</title>
    <!-- Load Tailwind CSS --><script src="https://cdn.tailwindcss.com"></script>
    <!-- Load Inter Font --><link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet">
    
    <style>
        /* Konfigurasi Tailwind & Font */
        :root {
            --mindlabs-blue: #20a9e5;
        }

        /* Konfigurasi kustom untuk warna utama */
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        'mindlabs-blue': 'var(--mindlabs-blue)',
                    },
                    fontFamily: {
                        sans: ['Inter', 'SF Pro Display', 'sans-serif'],
                    },
                }
            }
        }

        /* Gaya Khusus */
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f8f8f8; /* Sedikit off-white untuk kesan bersih */
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }

        .test-container {
            max-width: 440px;
            width: 100%;
            background-color: white;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
            border-radius: 20px;
            padding: 1.5rem;
            transition: all 0.5s ease-in-out;
            min-height: 500px;
            display: flex;
            flex-direction: column;
            gap: 1rem; /* Spasi antara logo dan konten utama */
        }

        /* Transisi Halaman/Langkah */
        .page-transition {
            transition: opacity 0.4s ease-in-out, transform 0.4s ease-in-out;
        }
        .page-enter {
            opacity: 0;
            transform: translateY(20px);
        }
        .page-enter-active {
            opacity: 1;
            transform: translateY(0);
        }
        .page-exit {
            opacity: 1;
            transform: translateY(0);
        }
        .page-exit-active {
            opacity: 0;
            transform: translateY(-20px);
        }

        /* Gaya Card Pilihan Anak */
        .child-choice-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background-color: #f7f9fb;
            border: 2px solid transparent;
            border-radius: 12px;
            padding: 1.5rem 1rem;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: center;
        }
        .child-choice-card:hover {
            box-shadow: 0 4px 15px rgba(32, 169, 229, 0.1);
        }
        .child-choice-card.selected {
            border-color: var(--mindlabs-blue);
            background-color: #f1faff;
            box-shadow: 0 6px 20px rgba(32, 169, 229, 0.2);
            transform: translateY(-2px);
        }

        /* Input Focus */
        input:focus {
            border-color: var(--mindlabs-blue) !important;
            box-shadow: 0 0 0 3px rgba(32, 169, 229, 0.2);
            outline: none;
        }

        /* Animasi Loading Spinner */
        .spinner {
            border: 4px solid rgba(255, 255, 255, 0.3);
            border-top: 4px solid white;
            border-radius: 50%;
            width: 24px;
            height: 24px;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    </style>
</head>
<body>
    <div id="app" class="test-container mx-auto p-6 md:p-8">
        <!-- Logo MindLabs, akan selalu ada di bagian atas container --><div class="flex justify-center mb-4">
            <img src="https://raw.githubusercontent.com/andiwinata89/LOGOMINDLABS/main/MindLabs%20Logo%20(3).png" alt="MindLabs Logo" class="h-10 sm:h-12 md:h-14 object-contain">
        </div>
        
        <!-- Konten akan dirender di sini oleh JavaScript --><div id="content-area" class="flex flex-1 justify-center items-center">
            <div class="spinner"></div>
        </div>
    </div>

    <script>
        // --- KONSTANTA & DATA ---

        // Warna utama
        const PRIMARY_COLOR = '#20a9e5';
        const API_DELAY = 800; // Simulasi delay API (ms)
        const WEBHOOK_VALIDASI = 'https://api.mindlabs.co.id/webhook-validasi';
        const WEBHOOK_DATAUSER = 'https://api.mindlabs.co.id/webhook-datauser';
        
        // Data Pertanyaan Sesi 1 (Orang Tua)
        const QUESTIONS_PARENT = [
            { id: 1, text: "Saat belajar hal baru, anak lebih suka melihat gambar atau video.", options: { A: 'V', B: 'A', C: 'K' } },
            { id: 2, text: "Anak lebih mudah mengingat lagu atau suara cerita daripada gambar.", options: { A: 'K', B: 'A', C: 'V' } }, // Ubah urutan untuk variasi
            { id: 3, text: "Anak lebih fokus saat dia bisa bergerak sambil belajar (seperti menari, bermain).", options: { A: 'V', B: 'A', C: 'K' } },
            { id: 4, text: "Anak suka meniru gerakan atau ekspresi orang lain.", options: { A: 'K', B: 'V', C: 'A' } }, // Ubah urutan untuk variasi
            { id: 5, text: "Anak senang menggambar atau melihat warna-warna cerah.", options: { A: 'V', B: 'A', C: 'K' } },
            { id: 6, text: "Anak cepat tanggap jika mendengar perintah dibanding melihat contoh.", options: { A: 'A', B: 'K', C: 'V' } }, // Ubah urutan untuk variasi
            { id: 7, text: "Anak suka menyentuh dan mencoba langsung sesuatu yang baru.", options: { A: 'K', B: 'V', C: 'A' } },
            { id: 8, text: "Anak sering berbicara sendiri atau menyanyi saat bermain.", options: { A: 'A', B: 'V', C: 'K' } },
            { id: 9, text: "Anak suka memperhatikan detail bentuk dan warna mainan.", options: { A: 'V', B: 'K', C: 'A' } },
            { id: 10, text: "Anak cepat bosan jika hanya mendengarkan cerita tanpa aktivitas.", options: { A: 'A', B: 'V', C: 'K' } },
        ];
        
        // Data Pertanyaan Sesi 2 (Anak)
        const QUESTIONS_CHILD = [
            { id: 11, text: "Kamu suka belajar lewat...", options: { A: { text: "gambar 📚", score: 'V' }, B: { text: "lagu 🎵", score: 'A' }, C: { text: "bermain 🎲", score: 'K' } } },
            { id: 12, text: "Kamu lebih suka...", options: { A: { text: "menggambar 🖍️", score: 'V' }, B: { text: "mendengar cerita 📖", score: 'A' }, C: { text: "bermain peran 🎭", score: 'K' } } },
            { id: 13, text: "Kalau guru bercerita, kamu suka...", options: { A: { text: "melihat gambar 📷", score: 'V' }, B: { text: "mendengar ceritanya 👂", score: 'A' }, C: { text: "ikut bergerak 💃", score: 'K' } } },
            { id: 14, text: "Kamu paling suka mainan yang...", options: { A: { text: "bisa kamu lihat indahnya 🌈", score: 'V' }, B: { text: "bisa bunyi 🔊", score: 'A' }, C: { text: "bisa kamu gerak-gerakkan 🤸‍♂️", score: 'K' } } },
            { id: 15, text: "Kalau belajar huruf, kamu ingin...", options: { A: { text: "lihat hurufnya 🔠", score: 'V' }, B: { text: "dengar cara bacanya 🔈", score: 'A' }, C: { text: "pegang kartu hurufnya ✋", score: 'K' } } },
            { id: 16, text: "Kamu suka...", options: { A: { text: "menonton video 🎬", score: 'V' }, B: { text: "mendengar lagu 🎶", score: 'A' }, C: { text: "membuat sesuatu 🎨", score: 'K' } } },
            { id: 17, text: "Kalau ada hal baru, kamu ingin...", options: { A: { text: "melihat dulu 👀", score: 'V' }, B: { text: "mendengar dulu 👂", score: 'A' }, C: { text: "langsung coba ✋", score: 'K' } } },
            { id: 18, text: "Kamu suka...", options: { A: { text: "baca buku bergambar 📖", score: 'V' }, B: { text: "mendengarkan dongeng 🧚", score: 'A' }, C: { text: "main sambil belajar 🧩", score: 'K' } } },
            { id: 19, text: "Kamu cepat ingat kalau...", options: { A: { text: "melihat gambar 🖼️", score: 'V' }, B: { text: "mendengar kata-kata 🔊", score: 'A' }, C: { text: "melakukan sendiri 💪", score: 'K' } } },
            { id: 20, text: "Kalau main sama teman, kamu suka...", options: { A: { text: "menggambar bareng 🖍️", score: 'V' }, B: { text: "ngobrol bareng 💬", score: 'A' }, C: { text: "main lompat-lompatan 🕺", score: 'K' } } },
        ];

        // Deskripsi Hasil
        const RESULT_DESCRIPTIONS = {
            V: {
                title: "Visual Learner (Pembelajar Visual)",
                description: "Anak belajar terbaik dengan melihat. Ia mudah memahami gambar, warna, bentuk, dan pola.",
                activities: [
                    "Gunakan flashcard, puzzle bergambar, buku bergambar.",
                    "Tonton video edukatif singkat.",
                    "Gunakan warna berbeda untuk setiap huruf atau angka.",
                ]
            },
            A: {
                title: "Auditori Learner (Pembelajar Auditori)",
                description: "Anak mudah belajar dengan mendengarkan. Ia cepat tanggap lewat lagu, cerita, atau instruksi lisan.",
                activities: [
                    "Bacakan cerita dengan ekspresi dan intonasi menarik.",
                    "Gunakan lagu untuk menghafal huruf dan angka.",
                    "Diskusikan apa yang ia dengar untuk memperkuat pemahaman.",
                ]
            },
            K: {
                title: "Kinestetik Learner (Pembelajar Kinestetik)",
                description: "Anak belajar terbaik dengan bergerak dan melakukan langsung. Ia mudah memahami lewat pengalaman nyata.",
                activities: [
                    "Gunakan permainan fisik seperti melompat huruf, menyusun balok.",
                    "Ajak anak melakukan eksperimen kecil.",
                    "Libatkan anak dalam aktivitas rumah tangga sambil belajar.",
                ]
            }
        };

        // --- STATE APLIKASI ---
        let state = {
            currentPage: 'home', // 'home', 'q1', 'q2', 'result'
            currentQIndex: 0,
            userData: {
                nama: '',
                usia: '',
                token: '',
            },
            answersQ1: new Array(QUESTIONS_PARENT.length).fill(null),
            answersQ2: new Array(QUESTIONS_CHILD.length).fill(null),
            scores: { V: 0, A: 0, K: 0 },
            resultType: null,
            loading: false,
            message: null, // Untuk notifikasi
        };

        const app = document.getElementById('app');
        const contentArea = document.getElementById('content-area'); // Area konten utama

        // --- UTILITAS & FUNGSI API SIMULASI ---

        /**
         * Simulasikan POST request ke webhook
         * @param {string} url - URL webhook (simulasi)
         * @param {object} data - Data yang akan dikirim
         * @returns {Promise<boolean>} - Resolves true for success, false for failure
         */
        function postData(url, data) {
            state.loading = true;
            updateUI();
            
            console.log(`[SIMULASI API] Mengirim data ke: ${url}`, data);

            return new Promise((resolve) => {
                setTimeout(() => {
                    state.loading = false;
                    
                    // Simulasi respon sukses 90%
                    const success = Math.random() < 0.9; 

                    if (success) {
                        console.log(`[SIMULASI API] Sukses: ${url}`);
                        resolve(true);
                    } else {
                        // Simulasi kegagalan validasi token
                        console.error(`[SIMULASI API] Gagal: ${url}`);
                        state.message = 'Validasi gagal. Pastikan Kode Token benar atau coba lagi.';
                        resolve(false);
                    }
                    updateUI();
                }, API_DELAY);
            });
        }

        /**
         * Hitung total skor dari semua jawaban
         */
        function calculateResult() {
            let finalScores = { V: 0, A: 0, K: 0 };
            
            // Skor Q1 (Orang Tua)
            state.answersQ1.forEach((ans, index) => {
                if (ans) {
                    const scoreKey = QUESTIONS_PARENT[index].options[ans];
                    if (scoreKey) finalScores[scoreKey]++;
                }
            });

            // Skor Q2 (Anak)
            state.answersQ2.forEach((ans, index) => {
                if (ans) {
                    const scoreKey = QUESTIONS_CHILD[index].options[ans].score;
                    if (scoreKey) finalScores[scoreKey]++;
                }
            });

            state.scores = finalScores;

            // Tentukan tipe hasil
            let maxScore = -1;
            let resultType = 'V'; 
            
            // Urutan prioritas jika skor sama: Visual > Auditori > Kinestetik
            // Loop ini memastikan skor tertinggi diambil. Jika ada yang sama, yang pertama muncul (V, lalu A, lalu K) akan diambil.
            // Namun, kita akan menggunakan cara yang lebih eksplisit jika ada seri
            const scoreEntries = Object.entries(finalScores);
            scoreEntries.sort(([, scoreA], [, scoreB]) => scoreB - scoreA);

            const highestScore = scoreEntries[0][1];
            
            // Check for ties
            const highestTypes = scoreEntries.filter(([, score]) => score === highestScore).map(([type]) => type);
            
            if (highestTypes.length > 1) {
                // Handle tie: default to the first one found (V then A then K)
                resultType = highestTypes.includes('V') ? 'V' : (highestTypes.includes('A') ? 'A' : 'K');
                console.warn("Terjadi Seri! Memilih prioritas: ", resultType);
            } else {
                resultType = scoreEntries[0][0];
            }

            state.resultType = resultType;
        }


        // --- LOGIKA HALAMAN ---

        function resetTest() {
            state = {
                currentPage: 'home',
                currentQIndex: 0,
                userData: { nama: '', usia: '', token: '' },
                answersQ1: new Array(QUESTIONS_PARENT.length).fill(null),
                answersQ2: new Array(QUESTIONS_CHILD.length).fill(null),
                scores: { V: 0, A: 0, K: 0 },
                resultType: null,
                loading: false,
                message: null,
            };
            updateUI();
        }

        async function handleStartTest() {
            const { nama, usia, token } = state.userData;
            if (!nama || !usia || !token) {
                state.message = 'Semua kolom wajib diisi.';
                updateUI();
                return;
            }
            if (isNaN(parseInt(usia)) || parseInt(usia) < 3 || parseInt(usia) > 6) {
                state.message = 'Usia anak harus antara 3 sampai 6 tahun.';
                updateUI();
                return;
            }
            state.message = null; // Clear previous messages
            
            const isValid = await postData(WEBHOOK_VALIDASI, { nama, usia: parseInt(usia), token });

            if (isValid) {
                state.currentPage = 'q1';
                state.currentQIndex = 0;
                state.message = null;
                updateUI();
            }
        }

        function handleAnswer(session, index, value) {
            if (session === 'q1') {
                state.answersQ1[index] = value;
            } else if (session === 'q2') {
                state.answersQ2[index] = value;
            }
            updateUI();
        }

        async function handleNextQuestion(session) {
            const currentAnswers = session === 'q1' ? state.answersQ1 : state.answersQ2;
            const questions = session === 'q1' ? QUESTIONS_PARENT : QUESTIONS_CHILD;

            if (currentAnswers[state.currentQIndex] === null) {
                state.message = 'Mohon pilih salah satu jawaban sebelum melanjutkan.';
                updateUI();
                return;
            }
            state.message = null;

            // Check if there are more questions in the current session
            if (state.currentQIndex < questions.length - 1) {
                state.currentQIndex++;
            } else {
                // Move to the next session or results
                if (session === 'q1') {
                    state.currentPage = 'q2';
                    state.currentQIndex = 0;
                } else if (session === 'q2') {
                    calculateResult();
                    await postResultData();
                    state.currentPage = 'result';
                }
            }
            updateUI();
        }

        async function postResultData() {
            const resultData = {
                nama: state.userData.nama,
                usia: parseInt(state.userData.usia),
                token: state.userData.token,
                skor_visual: state.scores.V,
                skor_auditori: state.scores.A,
                skor_kinestetik: state.scores.K,
                tipe_gaya_belajar: state.resultType,
                timestamp: new Date().toISOString(),
            };

            await postData(WEBHOOK_DATAUSER, resultData);
        }

        function downloadResults() {
            const result = RESULT_DESCRIPTIONS[state.resultType];
            const content = `
MindLabs - Hasil Tes Gaya Belajar
================================

Nama Anak: ${state.userData.nama}
Usia: ${state.userData.usia} Tahun
Tanggal Tes: ${new Date().toLocaleDateString('id-ID')}

Skor Total:
Visual (V): ${state.scores.V}
Auditori (A): ${state.scores.A}
Kinestetik (K): ${state.scores.K}

================================
TIPE GAYA BELAJAR: ${result.title.toUpperCase()}
================================

DESKRIPSI:
${result.description}

REKOMENDASI AKTIVITAS:
${result.activities.map((act, i) => `${i + 1}. ${act}`).join('\n')}

---
Hasil ini hanya panduan, selalu dampingi anak Anda dalam proses belajar.
`;
            // Simulasi download PDF dengan membuat Blob dan URL object
            const blob = new Blob([content], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `MindLabs_HasilTes_${state.userData.nama.replace(/\s/g, '_')}.txt`; // Menggunakan .txt untuk simulasi
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        // --- FUNGSI RENDER UTAMA ---
        
        /**
         * Render komponen pesan notifikasi (alert/error)
         * @param {string} msg - Pesan yang akan ditampilkan
         * @returns {string} HTML string
         */
        function renderMessage(msg) {
            if (!msg) return '';
            return `
                <div class="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg transition-all duration-300" role="alert">
                    ${msg}
                </div>
            `;
        }
        
        function renderProgressBar(current, total, session) {
            const percent = ((current + 1) / total) * 100;
            const totalQuestions = QUESTIONS_PARENT.length + QUESTIONS_CHILD.length;
            const currentTotal = session === 'q1' 
                ? (current + 1) 
                : QUESTIONS_PARENT.length + (current + 1);
            
            return `
                <div class="mb-6">
                    <div class="text-sm font-medium text-gray-600 mb-2 flex justify-between">
                        <span>Sesi ${session === 'q1' ? '1/2 (Orang Tua)' : '2/2 (Anak)'}</span>
                        <span>${currentTotal} / ${totalQuestions} Pertanyaan</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2.5">
                        <div class="h-2.5 rounded-full" 
                            style="width: ${percent}%; background-color: ${PRIMARY_COLOR}; transition: width 0.4s ease;">
                        </div>
                    </div>
                </div>
            `;
        }

        function renderHome() {
            return `
                <div class="text-center">
                    <h1 class="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                        Tes Gaya Belajar Anak Usia 3–6 Tahun
                    </h1>
                    <p class="text-gray-600 mb-8 leading-relaxed">
                        Temukan metode belajar terbaik untuk anak Anda melalui tes interaktif singkat ini.
                    </p>
                    
                    ${renderMessage(state.message)}

                    <div class="space-y-4 text-left">
                        <input type="text" id="nama" placeholder="Nama Anak" value="${state.userData.nama}"
                            class="w-full p-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-mindlabs-blue transition-all" 
                            oninput="updateUserData('nama', this.value)">
                        
                        <input type="number" id="usia" placeholder="(Usia 3–6 Tahun)" value="${state.userData.usia}"
                            class="w-full p-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-mindlabs-blue transition-all" 
                            min="3" max="6"
                            oninput="updateUserData('usia', this.value)">
                        
                        <input type="text" id="token" placeholder="Kode Token" value="${state.userData.token}"
                            class="w-full p-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-mindlabs-blue transition-all" 
                            oninput="updateUserData('token', this.value)">
                    </div>

                    <button onclick="handleStartTest()" ${state.loading ? 'disabled' : ''}
                        class="mt-8 w-full py-3 px-6 bg-mindlabs-blue text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-300 shadow-lg shadow-mindlabs-blue/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center">
                        ${state.loading ? '<div class="spinner mr-2"></div> Memvalidasi...' : 'Mulai Tes'}
                    </button>
                </div>
            `;
        }

        function renderQuestions(session) {
            const questions = session === 'q1' ? QUESTIONS_PARENT : QUESTIONS_CHILD;
            const answers = session === 'q1' ? state.answersQ1 : state.answersQ2;
            const currentQ = questions[state.currentQIndex];
            const isLastQuestion = state.currentQIndex === questions.length - 1;
            const currentAnswer = answers[state.currentQIndex];

            return `
                <div>
                    <h2 class="text-lg font-semibold text-gray-800 mb-6 text-center">
                        <span style="color: ${PRIMARY_COLOR};">MindLabs</span> | Pertanyaan ${state.currentQIndex + 1} dari ${questions.length}
                    </h2>

                    ${renderProgressBar(state.currentQIndex, questions.length, session)}
                    ${renderMessage(state.message)}

                    <div class="h-32 mb-8 flex items-center justify-center transition-opacity duration-300">
                        <p class="text-xl md:text-2xl font-bold text-gray-900 leading-snug text-center">
                            ${currentQ.text}
                        </p>
                    </div>

                    ${session === 'q1' ? renderParentOptions(currentQ, currentAnswer) : renderChildOptions(currentQ, currentAnswer)}

                    <button onclick="handleNextQuestion('${session}')" ${state.loading ? 'disabled' : ''}
                        class="mt-8 w-full py-3 px-6 bg-mindlabs-blue text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-300 shadow-lg shadow-mindlabs-blue/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center">
                        ${state.loading 
                            ? '<div class="spinner mr-2"></div> Memuat...' 
                            : (isLastQuestion && session === 'q2' ? 'Lihat Hasil' : 'Lanjut')
                        }
                    </button>
                </div>
            `;
        }

        function renderParentOptions(question, currentAnswer) {
            // Options: A, B, C for Parent Questions
            const optionsMap = {
                A: { label: 'A', score: question.options.A },
                B: { label: 'B', score: question.options.B },
                C: { label: 'C', score: question.options.C },
            };

            return `
                <div class="space-y-4">
                    ${Object.keys(optionsMap).map(key => `
                        <label for="q1-opt-${key}" class="flex items-center p-4 border border-gray-200 rounded-xl cursor-pointer transition-all duration-200 hover:bg-gray-50 
                            ${currentAnswer === key ? 'bg-mindlabs-blue text-white border-mindlabs-blue shadow-md' : 'bg-white text-gray-800'}">
                            <input type="radio" name="q1-${question.id}" id="q1-opt-${key}" value="${key}" 
                                class="hidden" 
                                ${currentAnswer === key ? 'checked' : ''}
                                onclick="handleAnswer('q1', ${state.currentQIndex}, '${key}')">
                            <div class="w-6 h-6 flex items-center justify-center text-sm font-bold border-2 rounded-full mr-4 transition-colors duration-200 
                                ${currentAnswer === key ? 'bg-white text-mindlabs-blue border-white' : 'border-gray-400 text-gray-600'}">
                                ${key}
                            </div>
                            <span class="font-medium">
                                ${key === 'A' ? 'Sangat Suka/Sering' : (key === 'B' ? 'Cukup Suka/Kadang' : 'Kurang Suka/Jarang')}
                                <span class="text-xs ml-2 opacity-60">(${optionsMap[key].score})</span>
                            </span>
                        </label>
                    `).join('')}
                </div>
            `;
        }

        function renderChildOptions(question, currentAnswer) {
            // Options: A, B, C for Child Questions, using card style with emojis
            const options = question.options;

            return `
                <div class="grid grid-cols-3 gap-3">
                    ${Object.keys(options).map(key => {
                        const option = options[key];
                        const isSelected = currentAnswer === key;
                        return `
                            <div class="child-choice-card ${isSelected ? 'selected' : ''}"
                                onclick="handleAnswer('q2', ${state.currentQIndex}, '${key}')">
                                <div class="text-4xl mb-2">${option.text.split(' ')[1]}</div>
                                <div class="font-semibold text-gray-800 text-sm">${option.text.split(' ')[0]}</div>
                                <div class="text-xs opacity-60 mt-1">(${option.score})</div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        }


        function renderResult() {
            const result = RESULT_DESCRIPTIONS[state.resultType];
            const maxScore = state.scores.V + state.scores.A + state.scores.K;

            return `
                <div class="text-center">
                    <h1 class="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        🎉 Hasil Tes Gaya Belajar 🎉
                    </h1>
                    
                    ${renderMessage(state.message)}

                    <div class="p-5 border border-mindlabs-blue bg-mindlabs-blue/10 rounded-xl mb-8 text-left">
                        <p class="text-lg font-bold text-gray-700 mb-2">Tipe Anak Anda:</p>
                        <h3 class="text-3xl font-extrabold" style="color: ${PRIMARY_COLOR};">
                            ${result.title}
                        </h3>
                        <p class="text-gray-600 mt-3">${result.description}</p>
                    </div>

                    <h4 class="text-xl font-bold text-gray-800 mb-3 text-left">Rangkuman Skor (${maxScore} Total):</h4>
                    ${['V', 'A', 'K'].map(type => `
                        <div class="mb-3">
                            <div class="flex justify-between text-sm font-medium text-gray-700">
                                <span>${type === 'V' ? 'Visual' : (type === 'A' ? 'Auditori' : 'Kinestetik')}</span>
                                <span>${state.scores[type]} Poin</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                                <div class="h-2 rounded-full ${type === state.resultType ? 'bg-mindlabs-blue' : 'bg-gray-400'}" 
                                    style="width: ${(state.scores[type] / maxScore) * 100}%; transition: width 0.5s ease;">
                                </div>
                            </div>
                        </div>
                    `).join('')}
                    
                    <h4 class="text-xl font-bold text-gray-800 mt-8 mb-3 text-left">Rekomendasi Aktivitas:</h4>
                    <ul class="list-disc list-inside space-y-2 text-gray-700 ml-4 text-left">
                        ${result.activities.map(act => `<li>${act}</li>`).join('')}
                    </ul>

                    <div class="mt-10 space-y-3">
                        <button onclick="downloadResults()"
                            class="w-full py-3 px-6 border border-mindlabs-blue text-mindlabs-blue font-semibold rounded-xl hover:bg-mindlabs-blue/10 transition-all duration-300">
                            Download Hasil Tes (.txt)
                        </button>
                        <button onclick="resetTest()"
                            class="w-full py-3 px-6 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all duration-300">
                            Ulangi Tes
                        </button>
                    </div>
                </div>
            `;
        }

        // --- MANAJEMEN UI & TRANSISI ---

        function updateUserData(key, value) {
            state.userData[key] = value;
            state.message = null; // Clear error on input
            updateUI(false);
        }

        function updateUI(withTransition = true) {
            // Tentukan konten baru
            let newContent = '';
            switch (state.currentPage) {
                case 'home':
                    newContent = renderHome();
                    break;
                case 'q1':
                case 'q2':
                    newContent = renderQuestions(state.currentPage);
                    break;
                case 'result':
                    newContent = renderResult();
                    break;
                default:
                    newContent = '<div>Error: Halaman tidak ditemukan.</div>';
            }
            
            // Terapkan transisi
            if (withTransition) {
                contentArea.classList.add('page-exit-active');
                setTimeout(() => {
                    contentArea.innerHTML = newContent;
                    contentArea.classList.remove('page-exit-active', 'page-exit');
                    contentArea.classList.add('page-enter');
                    // Paksa reflow sebelum menerapkan state akhir
                    void contentArea.offsetWidth; 
                    contentArea.classList.add('page-enter-active');
                    setTimeout(() => {
                        contentArea.classList.remove('page-enter', 'page-enter-active');
                    }, 400); // Durasi transisi CSS
                }, 400); // Durasi transisi CSS
            } else {
                // Tanpa transisi (misalnya saat mengetik di form)
                contentArea.innerHTML = newContent;
            }
        }

        // Inisialisasi Aplikasi
        window.onload = () => {
            // Set up transition classes initially
            contentArea.classList.add('page-transition');
            resetTest(); // Mulai dari halaman home
        };
    </script>
</body>
</html>
