// Système de traduction automatique ultra-rapide
let currentLang = 'fr';
let contentData = null;

// Initialiser la langue et charger le contenu
async function initLanguage() {
  try {
    // Charger le contenu dynamique
    const res = await fetch('content/content.json', { cache: 'no-store' });
    contentData = await res.json();
    
    // Initialiser la langue
    const savedLang = localStorage.getItem('site-language');
    if (savedLang && translations[savedLang]) {
      currentLang = savedLang;
      updateLanguageButtons();
      applyTranslations();
    }
  } catch (e) {
    console.warn('Chargement du contenu échoué:', e);
  }
}

// Changer la langue
function changeLanguage(lang) {
  if (translations[lang]) {
    currentLang = lang;
    localStorage.setItem('site-language', lang);
    updateLanguageButtons();
    
    // Direction du texte pour l'arabe
    if (lang === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = lang;
    }
    
    // Appliquer immédiatement les traductions
    applyTranslations();
  }
}

// Mettre à jour les boutons de langue
function updateLanguageButtons() {
  document.querySelectorAll('.language-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.lang === currentLang) {
      btn.classList.add('active');
    }
  });
}

// Traduire tout le site en une seule fois (ultra-rapide)
function applyTranslations() {
  const lang = translations[currentLang];
  
  // Navigation - ultra-rapide avec querySelector
  const navLinks = document.querySelectorAll('.site-nav a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === 'index.html') link.textContent = lang.nav.home;
    else if (href === 'about.html') link.textContent = lang.nav.about;
    else if (href === 'services.html') link.textContent = lang.nav.services;
    else if (href === 'booking.html' || link.classList.contains('js-whatsapp-link')) link.textContent = lang.nav.book;
    else if (href === 'contact.html') link.textContent = lang.nav.contact;
  });

  // Titres et textes principaux
  const elements = {
    // Accueil
    '[data-content="home.heroTitle"]': lang.home.heroTitle,
    '[data-content="home.heroSubtitle"]': lang.home.heroSubtitle,
    '[data-content="home.introTitle"]': lang.home.introTitle,
    '[data-content="home.introText"]': lang.home.introText,
    
    // À propos
    '[data-content="about.title"]': lang.about.title,
    '[data-content="about.bio"]': lang.about.bio,
    '[data-content="about.values"]': lang.about.values,
    '[data-content="about.approach"]': lang.about.approach,
    
    // Contact
    '[data-content="contact.address"]': lang.contact.addressValue,
    '[data-content="contact.phone"]': lang.contact.phoneValue,
    '[data-content="contact.email"]': lang.contact.emailValue
  };

  // Appliquer toutes les traductions en une fois
  Object.entries(elements).forEach(([selector, text]) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
  });

  // Titres des sections (plus rapide)
  document.querySelectorAll('h2').forEach(h2 => {
    const text = h2.textContent;
    if (text.includes('Service populaire') || text.includes('Popular Service') || text.includes('خدمة شائعة')) {
      h2.textContent = lang.home.popularServices;
    }
  });

  // Liens et boutons (plus rapide)
  document.querySelectorAll('a').forEach(link => {
    const text = link.textContent;
    if (text.includes('En savoir plus') || text.includes('Learn more') || text.includes('اعرف المزيد')) {
      link.textContent = lang.home.aboutLink;
    } else if (text.includes('Voir tous les services') || text.includes('View all services') || text.includes('عرض جميع الخدمات')) {
      link.textContent = lang.home.allServices;
    } else if (text.includes('Prendre rendez-vous') || text.includes('Book appointment') || text.includes('حجز موعد')) {
      link.textContent = lang.home.bookNow;
    } else if (text.includes('Découvrir nos services') || text.includes('Discover our services') || text.includes('اكتشف خدماتنا')) {
      link.textContent = lang.home.discoverServices;
    }
  });

  // Cartes des fonctionnalités (plus rapide)
  document.querySelectorAll('.card h3').forEach(h3 => {
    const text = h3.textContent;
    if (text.includes('Écoute') || text.includes('Listening') || text.includes('الاستماع')) {
      h3.textContent = lang.home.features.listening;
      const desc = h3.nextElementSibling;
      if (desc) desc.textContent = lang.home.features.listeningDesc;
    } else if (text.includes('Matériel') || text.includes('Equipment') || text.includes('معدات')) {
      h3.textContent = lang.home.features.equipment;
      const desc = h3.nextElementSibling;
      if (desc) desc.textContent = lang.home.features.equipmentDesc;
    } else if (text.includes('Accès') || text.includes('Access') || text.includes('الوصول')) {
      h3.textContent = lang.home.features.access;
      const desc = h3.nextElementSibling;
      if (desc) desc.textContent = lang.home.features.accessDesc;
    }
  });

  // Titres des pages (plus rapide)
  document.querySelectorAll('h1').forEach(h1 => {
    const text = h1.textContent;
    if (text.includes('Nos prestations') || text.includes('Our Services') || text.includes('خدماتنا')) {
      h1.textContent = lang.services.title;
    } else if (text.includes('Contact') || text.includes('اتصل بنا')) {
      h1.textContent = lang.contact.title;
    } else if (text.includes('Prendre rendez-vous') || text.includes('Book appointment') || text.includes('حجز موعد')) {
      h1.textContent = lang.booking.title;
    }
  });

  // Sous-titres et descriptions
  document.querySelectorAll('.lead').forEach(lead => {
    const text = lead.textContent;
    if (text.includes('Liste modifiable') || text.includes('Modifiable list') || text.includes('قائمة قابلة')) {
      lead.textContent = lang.services.subtitle;
    } else if (text.includes('La réservation se fait') || text.includes('Booking is now done') || text.includes('يتم الحجز الآن')) {
      lead.textContent = lang.booking.subtitle;
    } 
  });

  // TRADUCTION AUTOMATIQUE DES SERVICES DYNAMIQUES
  translateDynamicServices(lang);

  // Footer et éléments généraux
  const footerElements = {
    '.footer-grid .btn': lang.footer.bookNow,
    '#whatsapp': lang.general.whatsappFloat,
    '.skip-link': lang.general.skipLink
  };

  // Appliquer les traductions du footer
  Object.entries(footerElements).forEach(([selector, text]) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
  });

  // Mettre à jour l'attribut title du bouton WhatsApp
  const whatsappBtn = document.getElementById('whatsapp');
  if (whatsappBtn) {
    whatsappBtn.title = lang.general.whatsappLabel;
  }
}

  // NOUVELLE FONCTION : Traduction automatique des services dynamiques
  function translateDynamicServices(lang) {
    if (!contentData || !contentData.services) return;

    // Traduire les services sur la page d'accueil
    const homeServices = document.getElementById('home-services');
    if (homeServices) {
      const serviceCards = homeServices.querySelectorAll('.service-item');
      serviceCards.forEach((card) => {
        const title = card.querySelector('h3');
        const meta = card.querySelector('.meta');
        const excerpt = card.querySelector('p:not(.meta)');
        const bookLink = card.querySelector('.text-link');
        
        if (title) {
          // Chercher la traduction correspondante dans le contenu dynamique
          const serviceKey = findServiceKeyByTitle(title.textContent);
          if (serviceKey && lang.services.items[serviceKey]) {
            title.textContent = lang.services.items[serviceKey].title;
            if (meta) meta.innerHTML = `<span class="price">${lang.services.items[serviceKey].price}</span>`;
            if (excerpt) excerpt.textContent = lang.services.items[serviceKey].excerpt;
            if (bookLink) bookLink.textContent = lang.services.book + ' →';
          }
        }
      });
    }

    // Traduire les services sur la page services
    const servicesList = document.getElementById('services-list');
    if (servicesList) {
      // Traduire les titres des catégories
      const categoryTitles = servicesList.querySelectorAll('.category-title');
      categoryTitles.forEach((title) => {
        const text = title.textContent;
        if (text.includes('THÉRAPIE') || text.includes('THERAPY') || text.includes('المعالجة')) {
          title.textContent = currentLang === 'ar' ? lang.services.categories.therapie.titleAr : lang.services.categories.therapie.title;
        } else if (text.includes('BIEN-ÊTRE') || text.includes('WELL-BEING') || text.includes('الراحة الجسدية')) {
          title.textContent = currentLang === 'ar' ? lang.services.categories.bienEtre.titleAr : lang.services.categories.bienEtre.title;
        }
      });

      // Traduire les descriptions des catégories
      const categoryDescriptions = servicesList.querySelectorAll('.category-description');
      categoryDescriptions.forEach((desc) => {
        const text = desc.textContent;
        if (text.includes('Soins spécialisés') || text.includes('Specialized care') || text.includes('رعاية متخصصة')) {
          desc.textContent = currentLang === 'fr' ? 
            'Soins spécialisés et rééducation pour traiter les pathologies et restaurer la fonction' :
            currentLang === 'en' ? 
            'Specialized care and rehabilitation to treat pathologies and restore function' :
            'رعاية متخصصة وإعادة تأهيل لعلاج الأمراض واستعادة الوظيفة';
        } else if (text.includes('Services de détente') || text.includes('Relaxation services') || text.includes('خدمات الاسترخاء')) {
          desc.textContent = currentLang === 'fr' ? 
            'Services de détente et bien-être pour améliorer votre qualité de vie' :
            currentLang === 'en' ? 
            'Relaxation and wellness services to improve your quality of life' :
            'خدمات الاسترخاء والراحة لتحسين جودة حياتك';
        }
      });

      // Traduire tous les services dans les carousels
      const serviceItems = servicesList.querySelectorAll('.service-item');
      serviceItems.forEach((item) => {
        const title = item.querySelector('h3');
        const price = item.querySelector('.price');
        const excerpt = item.querySelector('.service-excerpt');
        const description = item.querySelector('.service-description');
        const bookBtn = item.querySelector('.btn');
        
        if (title) {
          const serviceKey = findServiceKeyByTitle(title.textContent);
          if (serviceKey && lang.services.items[serviceKey]) {
            title.textContent = currentLang === 'ar' ? lang.services.items[serviceKey].titleAr : lang.services.items[serviceKey].title;
            if (price) price.textContent = lang.services.items[serviceKey].price;
            if (excerpt) excerpt.textContent = lang.services.items[serviceKey].excerpt;
            if (description) description.textContent = lang.services.items[serviceKey].description;
            if (bookBtn) bookBtn.textContent = lang.services.book;
          }
        }
      });
    }

    // Traduire le formulaire de réservation
    const select = document.getElementById('booking-service');
    if (select && contentData.services?.categories) {
      let options = `<option value="" disabled selected>${currentLang === 'fr' ? 'Choisir un service' : currentLang === 'en' ? 'Choose a service' : 'اختر خدمة'}</option>`;
      
      contentData.services.categories.forEach(category => {
        const categoryTitle = currentLang === 'ar' ? 
          (category.id === 'therapie' ? lang.services.categories.therapie.titleAr : lang.services.categories.bienEtre.titleAr) :
          (category.id === 'therapie' ? lang.services.categories.therapie.title : lang.services.categories.bienEtre.title);
        
        options += `<optgroup label="${categoryTitle}">`;
        category.services.forEach(s => {
          const serviceKey = findServiceKeyByTitle(s.title);
          const translatedTitle = serviceKey && lang.services.items[serviceKey] ? 
            (currentLang === 'ar' ? lang.services.items[serviceKey].titleAr : lang.services.items[serviceKey].title) : s.title;
          const translatedPrice = serviceKey && lang.services.items[serviceKey] ? lang.services.items[serviceKey].price : s.price;
          options += `<option value="${translatedTitle}">${translatedTitle} (${translatedPrice})</option>`;
        });
        options += '</optgroup>';
      });
      
      select.innerHTML = options;
    }
  }

// Fonction pour trouver la clé du service par titre
function findServiceKeyByTitle(title) {
  if (!contentData || !contentData.services?.categories) return null;
  
  // Mapping des titres français vers les clés
  const titleMapping = {
    'Rééducation Et Réhabilitation': 'reeducationRehabilitation',
    'Rééducation en Rhumatologie': 'reeducationRhumatologie',
    'Rééducation en Traumatologie': 'reeducationTraumatologie',
    'Rééducation en Neuro/Neurochirurgie': 'reeducationNeuro',
    'Kiné Respiratoire (Adultes)': 'kineRespiratoire',
    'Rééducation en Cardio-vasculaire': 'reeducationCardio',
    'Ultrasons/Électro-stimulation': 'ultrasonsElectro',
    'Rééducation Et Préparation Des Sportifs': 'reeducationSportifs',
    'Thérapie Manuelle': 'therapieManuelle',
    'Pressothérapie': 'pressotherapie',
    'Gymnastique Médicale': 'gymnastiqueMedicale',
    'Massage Thérapeutique': 'massageTherapeutique',
    'Chiropractie': 'chiropractie',
    'Massage Décontracturant Et Relaxant': 'massageRelaxant',
    'Entraînement Personnalisé': 'entrainementPersonnalise',
    'Hijama Médical': 'hijamaMedical',
    'Acupuncture': 'acupuncture'
  };
  
  // Chercher dans le mapping français
  for (const [frenchTitle, key] of Object.entries(titleMapping)) {
    if (title.includes(frenchTitle) || frenchTitle.includes(title)) {
      return key;
    }
  }
  
  // Chercher dans le contenu dynamique par catégories
  for (const category of contentData.services.categories) {
    for (const service of category.services) {
      if (service.title === title) {
        return titleMapping[service.title] || null;
      }
    }
  }
  
  return null;
}

// Initialiser quand le DOM est prêt
document.addEventListener('DOMContentLoaded', function() {
  // Ajouter les événements aux boutons de langue AVANT l'initialisation
  document.querySelectorAll('.language-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const lang = this.dataset.lang;
      changeLanguage(lang);
    });
  });
  
  // Initialiser la langue après avoir ajouté les événements
  initLanguage();
});
