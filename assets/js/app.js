const translations = {
    tr: {
        'nav.book': 'Randevu Al',
        'hero.title': 'Vet. Hek. Fatih Güvenç & Kazım Öztürk',
        'hero.subtitle': 'İzmir Bornova\'da küçük dostlarınız için muayene, aşı, cerrahi, laboratuvar ve hospitalizasyon hizmetleri.',
        'hero.bookBtn': 'Online Randevu',
        'hero.whatsappBtn': 'WhatsApp İletişim',

        'services.title': 'Klinik Hizmetlerimiz',
        'services.subtitle': 'İzmir Bornova kliniğimizde sunduğumuz 5 temel veteriner hekimlik hizmeti',
        'services.exam': 'Muayene',
        'services.examDesc': 'Küçük dostlarınız için genel sağlık taraması ve teşhis hizmetleri.',
        'services.vac': 'Aşı',
        'services.vacDesc': 'Düzenli koruyucu aşı takvimi ve parazit uygulamaları.',
        'services.surg': 'Cerrahi',
        'services.surgDesc': 'Steril ortamda veteriner cerrahi operasyonları.',
        'services.lab': 'Laboratuvar',
        'services.labDesc': 'Biyokimya ve tahlil tetkik hizmetleri.',
        'services.hosp': 'Hospitalizasyon',
        'services.hospDesc': 'Gözlem ve yatarak tedavi hizmeti.',

        'team.title': 'Veteriner Hekimlerimiz',
        'team.doc1': 'Vet. Hek. Fatih Güvenç',
        'team.doc2': 'Vet. Hek. Kazım Öztürk',

        'booking.title': 'Online Randevu',
        'booking.desc': 'Formu doldurarak randevu talebinizi kliniğimize iletebilirsiniz.',
        'booking.owner': 'Sahip Adı Soyadı',
        'booking.petName': 'Evcil Hayvan Bilgisi',
        'booking.service': 'Hizmet Türü',
        'booking.date': 'Tarih',
        'booking.timeSlot': 'Saat Dilimi',
        'booking.submit': 'Randevu Talebi Gönder',
        'booking.alreadyBooked': 'Seçtiğiniz saat dilimi dolu! Lütfen başka bir saat seçin.',

        'contact.title': 'İletişim & Konum',
        'contact.addressTitle': 'Adres',
        'contact.addressVal': 'Kazımdirik Mahallesi 186. sokak No: 11/A Bornova, İzmir, Turkey 35100',
        'contact.phoneTitle': 'Telefon / WhatsApp',
        'contact.getDirections': 'Yol Tarifi Al',

        'footer.copy': 'Tüm Hakları Saklıdır.'
    },
    en: {
        'nav.book': 'Book Appointment',
        'hero.title': 'Vet. Surgeon Fatih Güvenç & Kazım Öztürk',
        'hero.subtitle': 'Examination, vaccination, surgery, laboratory, and hospitalization services for your pets in Bornova, Izmir.',
        'hero.bookBtn': 'Online Booking',
        'hero.whatsappBtn': 'WhatsApp Contact',

        'services.title': 'Clinical Services',
        'services.subtitle': 'The 5 core veterinary healthcare services offered in our Bornova, Izmir clinic',
        'services.exam': 'Examination',
        'services.examDesc': 'General health screening and diagnostic services for your pets.',
        'services.vac': 'Vaccination',
        'services.vacDesc': 'Regular preventive vaccination schedules and parasite treatments.',
        'services.surg': 'Surgery',
        'services.surgDesc': 'Veterinary surgical operations in a sterile environment.',
        'services.lab': 'Laboratory',
        'services.labDesc': 'Biochemistry and lab analysis services.',
        'services.hosp': 'Hospitalization',
        'services.hospDesc': 'Observation and inpatient treatment facility.',

        'team.title': 'Our Veterinarians',
        'team.doc1': 'Vet. Surgeon Fatih Güvenç',
        'team.doc2': 'Vet. Surgeon Kazım Öztürk',

        'booking.title': 'Online Appointment',
        'booking.desc': 'Fill out the form below to send an appointment request directly to our clinic.',
        'booking.owner': 'Owner Full Name',
        'booking.petName': 'Pet Information',
        'booking.service': 'Service Type',
        'booking.date': 'Date',
        'booking.timeSlot': 'Time Slot',
        'booking.submit': 'Send Appointment Request',
        'booking.alreadyBooked': 'The selected time slot is already booked! Please select another time.',

        'contact.title': 'Contact & Location',
        'contact.addressTitle': 'Address',
        'contact.addressVal': 'Kazımdirik Mahallesi 186. sokak No: 11/A Bornova, İzmir, Turkey 35100',
        'contact.phoneTitle': 'Phone / WhatsApp',
        'contact.getDirections': 'Get Directions',

        'footer.copy': 'All Rights Reserved.'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const langToggleBtn = document.getElementById('langToggle');
    let currentLang = 'tr';

    function setLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        if (langToggleBtn) {
            langToggleBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
        }
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
    }

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            setLanguage(currentLang === 'tr' ? 'en' : 'tr');
        });
    }

    // Scroll Reveal Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        scrollObserver.observe(el);
    });
});
