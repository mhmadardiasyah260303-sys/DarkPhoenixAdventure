/**
 * ============================================================================
 * LOGIKA INTERAKTIF WEBSITE — DARK PHOENIX Adventure (@darkphoenix.adventure)
 * ============================================================================
 */

const DPO_CONFIG = {
    adminWa: '6289506151793',
    brandName: 'DARK PHOENIX Adventure',
    igHandle: '@darkphoenix.adventure',
    tagline: '“Menembus Gelapnya Jalur Malam Menuju Cahaya Puncak”'
};

let currentModalMode = 'booking'; // 'booking' | 'waitlist'

// Helper: Notifikasi Toast
function showToast(title, message) {
    const box = document.getElementById('toastBox');
    const titleEl = document.getElementById('toastTitle');
    const msgEl = document.getElementById('toastMessage');
    if (!box || !titleEl || !msgEl) return;

    titleEl.textContent = title;
    msgEl.textContent = message;
    box.classList.remove('translate-x-[120%]', 'opacity-0');
    box.classList.add('translate-x-0', 'opacity-100');

    setTimeout(() => {
        box.classList.remove('translate-x-0', 'opacity-100');
        box.classList.add('translate-x-[120%]', 'opacity-0');
    }, 3800);
}

// Helper: Buka Modal Reservasi Open Trip
function openBookingModal(destinasiName) {
    currentModalMode = 'booking';
    document.getElementById('modalBadgeLabel').textContent = 'Reservasi Open Trip';
    document.getElementById('modalTitleLabel').textContent = 'Form Booking Cepat';
    document.getElementById('qmDestinasi').value = destinasiName;
    document.getElementById('qmTripFields').classList.remove('hidden');

    const modal = document.getElementById('quickBookingModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Helper: Buka Modal Priority Waiting List (Coming Soon)
function openWaitlistModal(regionName) {
    currentModalMode = 'waitlist';
    document.getElementById('modalBadgeLabel').textContent = 'Priority Waiting List • Coming Soon';
    document.getElementById('modalTitleLabel').textContent = 'Daftar Info Jadwal Rilis';
    document.getElementById('qmDestinasi').value = `Coming Soon — ${regionName}`;
    document.getElementById('qmTripFields').classList.add('hidden');

    const modal = document.getElementById('quickBookingModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Inisialisasi Semua Modul saat DOM Siap
document.addEventListener('DOMContentLoaded', () => {
    initNavigationMenu();
    initTripCatalogFilter();
    initFaqAccordion();
    initBookingModalHandlers();
    initPrivateTripForm();
});

// 1. Modul Navigasi Mobile
function initNavigationMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuPanel = document.getElementById('mobileMenuPanel');
    if (!mobileMenuBtn || !mobileMenuPanel) return;

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuPanel.classList.toggle('hidden');
    });

    mobileMenuPanel.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenuPanel.classList.add('hidden'));
    });
}

// 2. Modul Filter Katalog Open Trip
function initTripCatalogFilter() {
    const filterBtns = document.querySelectorAll('.trip-filter-btn');
    const tripCards = document.querySelectorAll('.trip-card');
    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach(b => {
                b.classList.remove('bg-ember', 'text-cream', 'font-bold');
                b.classList.add('text-cream/75', 'font-semibold');
            });
            btn.classList.add('bg-ember', 'text-cream', 'font-bold');
            btn.classList.remove('text-cream/75', 'font-semibold');

            tripCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// 3. Modul Akordeon FAQ
function initFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');
    if (!triggers.length) return;

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.faq-item');
            if (!item) return;
            const content = item.querySelector('.faq-content');
            const icon = item.querySelector('.faq-icon');
            if (!content || !icon) return;
            const isHidden = content.classList.contains('hidden');

            document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
            document.querySelectorAll('.faq-icon').forEach(i => i.textContent = '+');

            if (isHidden) {
                content.classList.remove('hidden');
                icon.textContent = '−';
            }
        });
    });
}

// 4. Modul Modal Booking & Waiting List WhatsApp
function initBookingModalHandlers() {
    const modal = document.getElementById('quickBookingModal');
    const closeBtn = document.getElementById('closeQuickModalBtn');
    const quickForm = document.getElementById('quickModalForm');
    if (!modal || !closeBtn || !quickForm) return;

    const closeModal = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    quickForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const destinasi = document.getElementById('qmDestinasi')?.value.trim() || '';
        const nama = document.getElementById('qmNama')?.value.trim() || '';
        const wa = document.getElementById('qmWa')?.value.trim() || '';
        const mepo = document.getElementById('qmMepo')?.value || '';
        const pax = document.getElementById('qmPax')?.value || '1';
        const tanggal = document.getElementById('qmTanggal')?.value.trim() || 'Jadwal terdekat';

        if (!nama || !wa) {
            showToast('Data Belum Lengkap', 'Harap isi nama lengkap dan nomor WhatsApp aktif.');
            return;
        }

        const text = currentModalMode === 'waitlist'
            ? `*PRIORITY WAITING LIST — COMING SOON EXPEDITION*\n*${DPO_CONFIG.brandName} (${DPO_CONFIG.igHandle})*\n----------------------------------------\n• Wilayah Tujuan: *${destinasi}*\n• Nama Lengkap: ${nama}\n• No. WhatsApp: ${wa}\n• Estimasi Bulan: ${tanggal}\n\nHalo Admin Dark Phoenix Adventure, mohon kabari saya terlebih dahulu saat jadwal & harga trip wilayah ini resmi dibuka ya!`
            : `*RESERVASI OPEN TRIP — ${DPO_CONFIG.brandName}*\n----------------------------------------\n• Destinasi: *${destinasi}*\n• Nama Lengkap: ${nama}\n• No. WhatsApp: ${wa}\n• Titik Kumpul: ${mepo}\n• Jumlah Peserta: ${pax} Orang\n• Rencana Jadwal: ${tanggal}\n\n_${DPO_CONFIG.tagline}_\nHalo Admin Dark Phoenix Adventure, saya ingin mendaftar trip di atas. Mohon info ketersediaan kuota & instruksi DP ya!`;

        window.open(`https://wa.me/${DPO_CONFIG.adminWa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
        closeModal();
        showToast('Mengarahkan ke WhatsApp', 'Pesan reservasi sudah disiapkan untuk Admin Dark Phoenix Adventure.');
    });
}

// 5. Modul Konsultasi Private Trip
function initPrivateTripForm() {
    const sendBtn = document.getElementById('sendPrivateWaBtn');
    if (!sendBtn) return;

    sendBtn.addEventListener('click', () => {
        const dest = document.getElementById('privDestinasi')?.value.trim() || 'Custom Gunung';
        const pax = document.getElementById('privPax')?.value || '10';
        const date = document.getElementById('privDate')?.value || 'Fleksibel';

        const text =
            `*PENAWARAN PRIVATE TRIP — ${DPO_CONFIG.brandName}*
----------------------------------------
• Tujuan Gunung: *${dest}*
• Estimasi Peserta: *${pax} Orang*
• Rencana Tanggal: ${date}

Halo Admin Dark Phoenix Adventure, mohon dikirimkan estimasi paket & itinerary Private Trip untuk rombongan kami ya. Terima kasih!`;

        window.open(`https://wa.me/${DPO_CONFIG.adminWa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
}