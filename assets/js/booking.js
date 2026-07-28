/**
 * Booking Handler with Slot Conflict Prevention & Telegram API Integration
 */

document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    const bookingDateInput = document.getElementById('bookingDate');
    const timePills = document.querySelectorAll('.time-pill-btn');
    
    let currentLang = document.documentElement.lang || 'tr';
    let selectedTimeSlot = '10:00';

    // Store booked slots in localStorage key: vet_clinic_booked_slots
    function getStoredBookings() {
        try {
            const data = localStorage.getItem('vet_clinic_booked_slots');
            return data ? JSON.parse(data) : {};
        } catch (e) {
            console.error('Error reading localStorage bookings:', e);
            return {};
        }
    }

    function isSlotBooked(date, time) {
        const bookings = getStoredBookings();
        return bookings[date] && bookings[date].includes(time);
    }

    function saveBookedSlot(date, time) {
        const bookings = getStoredBookings();
        if (!bookings[date]) {
            bookings[date] = [];
        }
        if (!bookings[date].includes(time)) {
            bookings[date].push(time);
        }
        localStorage.setItem('vet_clinic_booked_slots', JSON.stringify(bookings));
    }

    // Refresh time pill availability depending on selected date
    function updateSlotAvailability() {
        const selectedDate = bookingDateInput ? bookingDateInput.value : '';
        if (!selectedDate) return;

        const bookings = getStoredBookings();
        const bookedTimes = bookings[selectedDate] || [];

        let currentSelectedStillValid = false;

        timePills.forEach(pill => {
            const pillTime = pill.getAttribute('data-time');
            const isBooked = bookedTimes.includes(pillTime);

            if (isBooked) {
                pill.classList.add('booked');
                pill.classList.remove('active');
                pill.disabled = true;
                pill.innerHTML = `${pillTime} <span class="text-[10px] font-bold text-red-400">(${currentLang === 'tr' ? 'Dolu' : 'Booked'})</span>`;
            } else {
                pill.classList.remove('booked');
                pill.disabled = false;
                pill.innerHTML = pillTime;

                if (pillTime === selectedTimeSlot) {
                    pill.classList.add('active');
                    currentSelectedStillValid = true;
                }
            }
        });

        // If currently selected slot is now booked, switch selection to first available unbooked slot
        if (!currentSelectedStillValid) {
            const firstAvailable = Array.from(timePills).find(p => !p.disabled);
            timePills.forEach(p => p.classList.remove('active'));
            if (firstAvailable) {
                firstAvailable.classList.add('active');
                selectedTimeSlot = firstAvailable.getAttribute('data-time');
            } else {
                selectedTimeSlot = '';
            }
        }
    }

    // Set min date to today and update availability
    if (bookingDateInput) {
        const todayIso = new Date().toISOString().split('T')[0];
        bookingDateInput.setAttribute('min', todayIso);
        bookingDateInput.value = todayIso;

        bookingDateInput.addEventListener('change', () => {
            updateSlotAvailability();
        });
    }

    // Time slot pill click handlers
    timePills.forEach(pill => {
        pill.addEventListener('click', () => {
            if (pill.disabled || pill.classList.contains('booked')) return;

            timePills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            selectedTimeSlot = pill.getAttribute('data-time');
        });
    });

    window.addEventListener('languageChanged', (e) => {
        currentLang = e.detail.lang;
        updateSlotAvailability();
    });

    const messages = {
        tr: {
            success: 'Randevu talebiniz başarıyla alındı! Seçtiğiniz saat sizin için ayrıldı.',
            error: 'Bir hata oluştu. Lütfen WhatsApp veya telefon ile ulaşın.',
            alreadyBooked: 'Seçtiğiniz saat dilimi daha önce rezerve edilmiş! Lütfen başka bir saat seçin.'
        },
        en: {
            success: 'Appointment request received! Your selected time slot has been reserved.',
            error: 'An error occurred. Please contact us via WhatsApp or phone.',
            alreadyBooked: 'The selected time slot is already reserved! Please select another time.'
        }
    };

    function showToast(message, type = 'success') {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = message;
        
        const icon = toast.querySelector('i');
        if (type === 'success') {
            if (icon) icon.className = 'fa-solid fa-circle-check text-emerald-400 text-xl';
            toast.classList.replace('bg-red-900', 'bg-slate-900');
        } else {
            if (icon) icon.className = 'fa-solid fa-circle-exclamation text-red-400 text-xl';
            toast.classList.replace('bg-slate-900', 'bg-red-900');
        }

        toast.classList.add('toast-visible');
        setTimeout(() => {
            toast.classList.remove('toast-visible');
        }, 5000);
    }

    // Initial check on load
    updateSlotAvailability();

    if (bookingForm) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const ownerName = document.getElementById('ownerName').value.trim();
            const petName = document.getElementById('petName').value.trim();
            const serviceType = document.getElementById('serviceType').value;
            const bookingDate = document.getElementById('bookingDate').value;

            if (!selectedTimeSlot) {
                showToast(messages[currentLang].alreadyBooked, 'error');
                return;
            }

            // Conflict Check: Prevent booking if already reserved for date & time
            if (isSlotBooked(bookingDate, selectedTimeSlot)) {
                showToast(messages[currentLang].alreadyBooked, 'error');
                updateSlotAvailability();
                return;
            }

            // CONFIGURATION: Replace these values to activate live Telegram notifications
            const TELEGRAM_BOT_TOKEN = 'YOUR_TELEGRAM_BOT_TOKEN_HERE';
            const TELEGRAM_CHAT_ID = 'YOUR_TELEGRAM_CHAT_ID_HERE';

            const textMessage = 
`🏥 *YENİ KLİNİK RANDEVU TALEBİ* 🏥
----------------------------------
👤 *Hasta Sahip Adı:* ${ownerName}
🐾 *Evcil Hayvan:* ${petName}
💉 *Hizmet:* ${serviceType}
📅 *Tarih:* ${bookingDate}
⏰ *Saat:* ${selectedTimeSlot}
----------------------------------
📍 Vet. Hek. Fatih Güvenç & Kazım Öztürk
📞 Tel: +90 552 830 83 51`;

            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            try {
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> ' + (currentLang === 'tr' ? 'Gönderiliyor...' : 'Sending...');
                submitBtn.disabled = true;

                // Check if real token is provided, otherwise perform simulated dispatch
                if (TELEGRAM_BOT_TOKEN !== 'YOUR_TELEGRAM_BOT_TOKEN_HERE' && TELEGRAM_CHAT_ID !== 'YOUR_TELEGRAM_CHAT_ID_HERE') {
                    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
                    const response = await fetch(telegramUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            chat_id: TELEGRAM_CHAT_ID,
                            text: textMessage,
                            parse_mode: 'Markdown'
                        })
                    });
                    if (!response.ok) throw new Error('Telegram API call failed');
                } else {
                    // Demonstration delay when tokens are placeholders
                    await new Promise(resolve => setTimeout(resolve, 800));
                }

                // Reserve the slot immediately
                saveBookedSlot(bookingDate, selectedTimeSlot);
                updateSlotAvailability();

                showToast(messages[currentLang].success, 'success');
                bookingForm.reset();

                // Re-set min date to today after form reset
                const todayIso = new Date().toISOString().split('T')[0];
                bookingDateInput.value = todayIso;
                updateSlotAvailability();

            } catch (err) {
                console.error('Booking submission error:', err);
                showToast(messages[currentLang].error, 'error');
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});
