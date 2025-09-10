const translations = {
  fr: {
    // Navigation
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      book: "Réserver",
      contact: "Contact"
    },
    // Accueil
    home: {
      heroTitle: "Votre mieux-être, notre priorité",
      heroSubtitle: "Soins personnalisés, rééducation fondée sur la science, résultats durables.",
      introTitle: "Des soins adaptés à chaque patient",
      introText: "Remplacez par votre texte de présentation: public, approches, valeurs.",
      aboutLink: "En savoir plus sur le cabinet →",
      popularServices: "Service populaire",
      allServices: "Voir tous les services",
      bookNow: "Prendre rendez-vous",
      discoverServices: "Découvrir nos services",
      features: {
        listening: "Écoute et expertise",
        listeningDesc: "Approche humaine, protocole individualisé, suivi attentif.",
        equipment: "Matériel professionnel",
        equipmentDesc: "Plateau technique moderne adapté à votre rééducation.",
        access: "Accès facile",
        accessDesc: "Cabinet accessible, prise de rendez-vous en ligne 24/7."
      }
    },
    // À propos
    about: {
      title: "Votre kinésithérapeute",
      bio: "Ali El Mahdi Siraj, kinésithérapeute experimenté et fondateur du Centre Siraj de Kinésithérapie",
      values: "À l'écoute, rigueur, transparence.",
      approach: "Évaluation précise, objectifs partagés, progression mesurable.",
      valuesTitle: "Valeurs",
      approachTitle: "Approche",
      reviews: {
        title: "Avis des patients",
        subtitle: "Découvrez les avis laissés sur Google Maps.",
        cta: "Voir tous les avis sur Google"
      }
    },
    // Services
    services: {
      title: "Nos prestations",
      subtitle: "Liste modifiable dans content/content.json.",
      book: "Réserver",
      popularServices: "Service populaire",
      allServices: "Voir tous les services",
      categories: {
        therapie: {
          title: "THÉRAPIE",
          titleAr: "المعالجة"
        },
        bienEtre: {
          title: "BIEN-ÊTRE",
          titleAr: "الراحة الجسدية"
        }
      },
      items: {
        reeducationRehabilitation: {
          title: "Rééducation Et Réhabilitation",
          titleAr: "الترويض الوظيفي وإعادة التأهيل",
          price: "prix/séance",
          excerpt: "Rééducation fonctionnelle et réhabilitation complète",
          description: "Programmes de rééducation personnalisés pour restaurer la fonction et améliorer la qualité de vie."
        },
        reeducationRhumatologie: {
          title: "Rééducation en Rhumatologie",
          titleAr: "أمراض الروماتزم",
          price: "prix/séance",
          excerpt: "Traitement des affections rhumatismales",
          description: "Soins spécialisés pour les pathologies rhumatismales et articulaires."
        },
        reeducationTraumatologie: {
          title: "Rééducation en Traumatologie",
          titleAr: "العظام والمفاصل",
          price: "prix/séance",
          excerpt: "Rééducation post-traumatique",
          description: "Rééducation spécialisée après traumatismes et chirurgies orthopédiques."
        },
        reeducationNeuro: {
          title: "Rééducation en Neuro/Neurochirurgie",
          titleAr: "الجهاز العصبي وجراحة الأعصاب",
          price: "prix/séance",
          excerpt: "Rééducation neurologique",
          description: "Rééducation spécialisée pour les pathologies neurologiques et post-chirurgicales."
        },
        kineRespiratoire: {
          title: "Kiné Respiratoire (Adultes)",
          titleAr: "أمراض الجهاز التنفسي (الكبار)",
          price: "prix/séance",
          excerpt: "Rééducation respiratoire",
          description: "Techniques de rééducation respiratoire pour adultes."
        },
        reeducationCardio: {
          title: "Rééducation en Cardio-vasculaire",
          titleAr: "إعادة تأهيل القلب والأوعية الدموية",
          price: "prix/séance",
          excerpt: "Rééducation cardiovasculaire",
          description: "Programmes de rééducation pour pathologies cardiovasculaires."
        },
        ultrasonsElectro: {
          title: "Ultrasons/Électro-stimulation",
          titleAr: "الموجات فوق الصوتية / التحفيز الكهربائي",
          price: "prix/séance",
          excerpt: "Techniques de physiothérapie",
          description: "Utilisation des ultrasons et de l'électrostimulation pour le traitement."
        },
        reeducationSportifs: {
          title: "Rééducation Et Préparation Des Sportifs",
          titleAr: "الترويض والإعداد البدني للرياضيين",
          price: "prix/séance",
          excerpt: "Préparation physique sportive",
          description: "Rééducation et préparation physique spécialisée pour sportifs."
        },
        therapieManuelle: {
          title: "Thérapie Manuelle",
          titleAr: "تقويم الأعضاء",
          price: "prix/séance",
          excerpt: "Techniques manuelles",
          description: "Techniques de thérapie manuelle pour le traitement des dysfonctions."
        },
        pressotherapie: {
          title: "Pressothérapie",
          titleAr: "العلاج بالضغط",
          price: "prix/séance",
          excerpt: "Thérapie par pression",
          description: "Traitement par pressothérapie pour améliorer la circulation."
        },
        gymnastiqueMedicale: {
          title: "Gymnastique Médicale",
          titleAr: "الترويض الحركي",
          price: "prix/séance",
          excerpt: "Exercices thérapeutiques",
          description: "Programmes d'exercices thérapeutiques personnalisés."
        },
        massageTherapeutique: {
          title: "Massage Thérapeutique",
          titleAr: "التدليك الطبي",
          price: "prix/séance",
          excerpt: "Massage à visée thérapeutique",
          description: "Massage thérapeutique pour le traitement des douleurs et tensions."
        },
        chiropractie: {
          title: "Chiropractie",
          titleAr: "كيروبراكتك",
          price: "prix/séance",
          excerpt: "Traitement chiropratique",
          description: "Soins chiropratiques pour l'alignement vertébral et articulaire."
        },
        massageRelaxant: {
          title: "Massage Décontracturant Et Relaxant",
          titleAr: "تدليك الاسترخاء",
          price: "prix/séance",
          excerpt: "Détente et relaxation",
          description: "Massage relaxant pour la détente musculaire et le bien-être général."
        },
        entrainementPersonnalise: {
          title: "Entraînement Personnalisé",
          titleAr: "تدريب شخصي",
          price: "prix/séance",
          excerpt: "Programme d'entraînement sur mesure",
          description: "Programmes d'entraînement personnalisés adaptés à vos objectifs."
        },
        hijamaMedical: {
          title: "Hijama Médical",
          titleAr: "الحجامة الطبية",
          price: "prix/séance",
          excerpt: "Thérapie traditionnelle",
          description: "Traitement par hijama (ventouses) selon les principes de la médecine traditionnelle."
        },
        acupuncture: {
          title: "Acupuncture",
          titleAr: "الوخز بالإبر",
          price: "prix/séance",
          excerpt: "Médecine traditionnelle chinoise",
          description: "Traitement par acupuncture pour l'équilibre énergétique et le bien-être."
        }
      }
    },
    // Contact
    contact: {
      title: "Contact",
      address: "Adresse:",
      phone: "Téléphone:",
      email: "Email:",
      addressValue: "Centre Siraj de kinésithérapie, Rue Arfoud, Temara",
      phoneValue: "0664006977",
      emailValue: "Ali.elmahdi@gmail.com"
    },
    // Réservation
    booking: {
      title: "Prendre rendez-vous",
      subtitle: "La réservation se fait désormais via WhatsApp. Vous allez être redirigé automatiquement.",
      manualRedirect: "Si la redirection ne démarre pas, cliquez ici :",
      whatsappLink: "Ouvrir WhatsApp"
    },
    // Footer
    footer: {
      copyright: "© Centre Siraj — Tous droits réservés.",
      address: "Rue Arfoud, ouled mtaa, Temara",
      phone: "0664006977",
      email: "Ali.elmahdi@gmail.com",
      bookNow: "Prendre rendez-vous"
    },
    // Général
    general: {
      skipLink: "Aller au contenu",
      whatsappLabel: "Discuter sur WhatsApp",
      whatsappFloat: "WA"
    }
  },
  en: {
    // Navigation
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      book: "Book",
      contact: "Contact"
    },
    // Home
    home: {
      heroTitle: "Your well-being, our priority",
      heroSubtitle: "Personalized care, science-based rehabilitation, lasting results.",
      introTitle: "Care adapted to each patient",
      introText: "Replace with your presentation text: audience, approaches, values.",
      aboutLink: "Learn more about the practice →",
      popularServices: "Popular Service",
      allServices: "View all services",
      bookNow: "Book appointment",
      discoverServices: "Discover our services",
      features: {
        listening: "Listening and expertise",
        listeningDesc: "Human approach, individualized protocol, attentive follow-up.",
        equipment: "Professional equipment",
        equipmentDesc: "Modern technical platform adapted to your rehabilitation.",
        access: "Easy access",
        accessDesc: "Accessible practice, online booking 24/7."
      }
    },
    // About
    about: {
      title: "Your physiotherapist",
      bio: "Ali El Mahdi Siraj, experienced physiotherapist and founder of the Centre Siraj Physiotherapy",
      values: "Listening, rigor, transparency.",
      approach: "Precise evaluation, shared objectives, measurable progress.",
      valuesTitle: "Values",
      approachTitle: "Approach",
      reviews: {
        title: "Patient reviews",
        subtitle: "Discover reviews left on Google Maps.",
        cta: "See all reviews on Google"
      }
    },
    // Services
    services: {
      title: "Our Services",
      subtitle: "Modifiable list in content/content.json.",
      book: "Book",
      popularServices: "Popular Service",
      allServices: "View all services",
      categories: {
        therapie: {
          title: "THERAPY",
          titleAr: "المعالجة"
        },
        bienEtre: {
          title: "WELL-BEING",
          titleAr: "الراحة الجسدية"
        }
      },
      items: {
        reeducationRehabilitation: {
          title: "Rehabilitation and Rehabilitation",
          titleAr: "الترويض الوظيفي وإعادة التأهيل",
          price: "price/session",
          excerpt: "Functional rehabilitation and complete rehabilitation",
          description: "Personalized rehabilitation programs to restore function and improve quality of life."
        },
        reeducationRhumatologie: {
          title: "Rehabilitation in Rheumatology",
          titleAr: "أمراض الروماتزم",
          price: "price/session",
          excerpt: "Treatment of rheumatic conditions",
          description: "Specialized care for rheumatic and joint pathologies."
        },
        reeducationTraumatologie: {
          title: "Rehabilitation in Traumatology",
          titleAr: "العظام والمفاصل",
          price: "price/session",
          excerpt: "Post-traumatic rehabilitation",
          description: "Specialized rehabilitation after trauma and orthopedic surgeries."
        },
        reeducationNeuro: {
          title: "Rehabilitation in Neuro/Neurosurgery",
          titleAr: "الجهاز العصبي وجراحة الأعصاب",
          price: "price/session",
          excerpt: "Neurological rehabilitation",
          description: "Specialized rehabilitation for neurological pathologies and post-surgical care."
        },
        kineRespiratoire: {
          title: "Respiratory Physiotherapy (Adults)",
          titleAr: "أمراض الجهاز التنفسي (الكبار)",
          price: "price/session",
          excerpt: "Respiratory rehabilitation",
          description: "Respiratory rehabilitation techniques for adults."
        },
        reeducationCardio: {
          title: "Cardiovascular Rehabilitation",
          titleAr: "إعادة تأهيل القلب والأوعية الدموية",
          price: "price/session",
          excerpt: "Cardiovascular rehabilitation",
          description: "Rehabilitation programs for cardiovascular pathologies."
        },
        ultrasonsElectro: {
          title: "Ultrasound/Electro-stimulation",
          titleAr: "الموجات فوق الصوتية / التحفيز الكهربائي",
          price: "price/session",
          excerpt: "Physiotherapy techniques",
          description: "Use of ultrasound and electrostimulation for treatment."
        },
        reeducationSportifs: {
          title: "Rehabilitation and Sports Preparation",
          titleAr: "الترويض والإعداد البدني للرياضيين",
          price: "price/session",
          excerpt: "Sports physical preparation",
          description: "Specialized rehabilitation and physical preparation for athletes."
        },
        therapieManuelle: {
          title: "Manual Therapy",
          titleAr: "تقويم الأعضاء",
          price: "price/session",
          excerpt: "Manual techniques",
          description: "Manual therapy techniques for treating dysfunctions."
        },
        pressotherapie: {
          title: "Pressotherapy",
          titleAr: "العلاج بالضغط",
          price: "price/session",
          excerpt: "Pressure therapy",
          description: "Pressotherapy treatment to improve circulation."
        },
        gymnastiqueMedicale: {
          title: "Medical Gymnastics",
          titleAr: "الترويض الحركي",
          price: "price/session",
          excerpt: "Therapeutic exercises",
          description: "Personalized therapeutic exercise programs."
        },
        massageTherapeutique: {
          title: "Therapeutic Massage",
          titleAr: "التدليك الطبي",
          price: "price/session",
          excerpt: "Therapeutic massage",
          description: "Therapeutic massage for pain and tension treatment."
        },
        chiropractie: {
          title: "Chiropractic",
          titleAr: "كيروبراكتك",
          price: "price/session",
          excerpt: "Chiropractic treatment",
          description: "Chiropractic care for spinal and joint alignment."
        },
        massageRelaxant: {
          title: "Relaxing and Decontracting Massage",
          titleAr: "تدليك الاسترخاء",
          price: "price/session",
          excerpt: "Relaxation and relaxation",
          description: "Relaxing massage for muscle relaxation and general well-being."
        },
        entrainementPersonnalise: {
          title: "Personalized Training",
          titleAr: "تدريب شخصي",
          price: "price/session",
          excerpt: "Customized training program",
          description: "Personalized training programs adapted to your goals."
        },
        hijamaMedical: {
          title: "Medical Hijama",
          titleAr: "الحجامة الطبية",
          price: "price/session",
          excerpt: "Traditional therapy",
          description: "Hijama treatment (cupping) according to traditional medicine principles."
        },
        acupuncture: {
          title: "Acupuncture",
          titleAr: "الوخز بالإبر",
          price: "price/session",
          excerpt: "Traditional Chinese medicine",
          description: "Acupuncture treatment for energy balance and well-being."
        }
      }
    },
    // Contact
    contact: {
      title: "Contact",
      address: "Address:",
      phone: "Phone:",
      email: "Email:",
      addressValue: "Centre Siraj Physiotherapy, Rue Arfoud, Temara",
      phoneValue: "0664006977",
      emailValue: "Ali.elmahdi@gmail.com"
    },
    // Booking
    booking: {
      title: "Book appointment",
      subtitle: "Booking is now done via WhatsApp. You will be automatically redirected.",
      manualRedirect: "If the redirect doesn't start, click here:",
      whatsappLink: "Open WhatsApp"
    },
    // Footer
    footer: {
      copyright: "© Centre Siraj — All rights reserved.",
      address: "Rue Arfoud, ouled mtaa, Temara",
      phone: "0664006977",
      email: "Ali.elmahdi@gmail.com",
      bookNow: "Book appointment"
    },
    // General
    general: {
      skipLink: "Skip to content",
      whatsappLabel: "Chat on WhatsApp",
      whatsappFloat: "WA"
    }
  },
  ar: {
    // Navigation
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "الخدمات",
      book: "حجز موعد",
      contact: "اتصل بنا"
    },
    // Home
    home: {
      heroTitle: "صحتك أولويتنا",
      heroSubtitle: "رعاية مخصصة، إعادة تأهيل مبنية على العلم، نتائج دائمة.",
      introTitle: "رعاية مخصصة لكل مريض",
      introText: "استبدل بنص العرض الخاص بك: الجمهور، النهج، القيم.",
      aboutLink: "اعرف المزيد عن العيادة →",
      popularServices: "خدمة شائعة",
      allServices: "عرض جميع الخدمات",
      bookNow: "حجز موعد",
      discoverServices: "اكتشف خدماتنا",
      features: {
        listening: "الاستماع والخبرة",
        listeningDesc: "نهج إنساني، بروتوكول فردي، متابعة دقيقة.",
        equipment: "معدات مهنية",
        equipmentDesc: "منصة تقنية حديثة مخصصة لإعادة التأهيل.",
        access: "سهولة الوصول",
        accessDesc: "عيادة سهلة الوصول، حجز مواعيد عبر الإنترنت 24/7."
      }
    },
    // About
    about: {
      title: "أخصائي العلاج الطبيعي الخاص بك",
      bio: "علي المهدي سراج، أخصائي علاج طبيعي ذو خبرة ومؤسس مركز سراج للعلاج الطبيعي",
      values: "الاستماع، الدقة، الشفافية.",
      approach: "تقييم دقيق، أهداف مشتركة، تقدم قابل للقياس.",
      valuesTitle: "القيم",
      approachTitle: "النهج",
      reviews: {
        title: "آراء المرضى",
        subtitle: "اكتشف الآراء المنشورة على خرائط جوجل.",
        cta: "عرض جميع الآراء على جوجل"
      }
    },
    // Services
    services: {
      title: "خدماتنا",
      subtitle: "قائمة قابلة للتعديل في content/content.json.",
      book: "حجز",
      popularServices: "خدمة شائعة",
      allServices: "عرض جميع الخدمات",
      categories: {
        therapie: {
          title: "المعالجة",
          titleAr: "المعالجة"
        },
        bienEtre: {
          title: "الراحة الجسدية",
          titleAr: "الراحة الجسدية"
        }
      },
      items: {
        reeducationRehabilitation: {
          title: "الترويض الوظيفي وإعادة التأهيل",
          titleAr: "الترويض الوظيفي وإعادة التأهيل",
          price: "سعر/جلسة",
          excerpt: "إعادة تأهيل وظيفية وإعادة تأهيل كاملة",
          description: "برامج إعادة تأهيل مخصصة لاستعادة الوظيفة وتحسين جودة الحياة."
        },
        reeducationRhumatologie: {
          title: "إعادة تأهيل في أمراض الروماتزم",
          titleAr: "أمراض الروماتزم",
          price: "سعر/جلسة",
          excerpt: "علاج الحالات الروماتيزمية",
          description: "رعاية متخصصة للأمراض الروماتيزمية والمفصلية."
        },
        reeducationTraumatologie: {
          title: "إعادة تأهيل في جراحة العظام",
          titleAr: "العظام والمفاصل",
          price: "سعر/جلسة",
          excerpt: "إعادة تأهيل ما بعد الصدمة",
          description: "إعادة تأهيل متخصصة بعد الصدمات والجراحات العظمية."
        },
        reeducationNeuro: {
          title: "إعادة تأهيل في الأعصاب/جراحة الأعصاب",
          titleAr: "الجهاز العصبي وجراحة الأعصاب",
          price: "سعر/جلسة",
          excerpt: "إعادة تأهيل عصبية",
          description: "إعادة تأهيل متخصصة للأمراض العصبية والرعاية ما بعد الجراحة."
        },
        kineRespiratoire: {
          title: "العلاج الطبيعي التنفسي (الكبار)",
          titleAr: "أمراض الجهاز التنفسي (الكبار)",
          price: "سعر/جلسة",
          excerpt: "إعادة تأهيل تنفسية",
          description: "تقنيات إعادة التأهيل التنفسي للكبار."
        },
        reeducationCardio: {
          title: "إعادة تأهيل القلب والأوعية الدموية",
          titleAr: "إعادة تأهيل القلب والأوعية الدموية",
          price: "سعر/جلسة",
          excerpt: "إعادة تأهيل قلبية وعائية",
          description: "برامج إعادة التأهيل لأمراض القلب والأوعية الدموية."
        },
        ultrasonsElectro: {
          title: "الموجات فوق الصوتية/التحفيز الكهربائي",
          titleAr: "الموجات فوق الصوتية / التحفيز الكهربائي",
          price: "سعر/جلسة",
          excerpt: "تقنيات العلاج الطبيعي",
          description: "استخدام الموجات فوق الصوتية والتحفيز الكهربائي للعلاج."
        },
        reeducationSportifs: {
          title: "إعادة تأهيل وإعداد الرياضيين",
          titleAr: "الترويض والإعداد البدني للرياضيين",
          price: "سعر/جلسة",
          excerpt: "إعداد بدني رياضي",
          description: "إعادة تأهيل وإعداد بدني متخصص للرياضيين."
        },
        therapieManuelle: {
          title: "العلاج اليدوي",
          titleAr: "تقويم الأعضاء",
          price: "سعر/جلسة",
          excerpt: "تقنيات يدوية",
          description: "تقنيات العلاج اليدوي لعلاج الاختلالات الوظيفية."
        },
        pressotherapie: {
          title: "العلاج بالضغط",
          titleAr: "العلاج بالضغط",
          price: "سعر/جلسة",
          excerpt: "علاج بالضغط",
          description: "علاج بالضغط لتحسين الدورة الدموية."
        },
        gymnastiqueMedicale: {
          title: "الترويض الحركي",
          titleAr: "الترويض الحركي",
          price: "سعر/جلسة",
          excerpt: "تمارين علاجية",
          description: "برامج تمارين علاجية مخصصة."
        },
        massageTherapeutique: {
          title: "التدليك الطبي",
          titleAr: "التدليك الطبي",
          price: "سعر/جلسة",
          excerpt: "تدليك علاجي",
          description: "تدليك علاجي لعلاج الألم والتوتر."
        },
        chiropractie: {
          title: "كيروبراكتك",
          titleAr: "كيروبراكتك",
          price: "سعر/جلسة",
          excerpt: "علاج كيروبراكتك",
          description: "رعاية كيروبراكتك لمحاذاة العمود الفقري والمفاصل."
        },
        massageRelaxant: {
          title: "تدليك الاسترخاء",
          titleAr: "تدليك الاسترخاء",
          price: "سعر/جلسة",
          excerpt: "استرخاء وهدوء",
          description: "تدليك مريح لاسترخاء العضلات والراحة العامة."
        },
        entrainementPersonnalise: {
          title: "تدريب شخصي",
          titleAr: "تدريب شخصي",
          price: "سعر/جلسة",
          excerpt: "برنامج تدريب مخصص",
          description: "برامج تدريب مخصصة مكيفة لأهدافك."
        },
        hijamaMedical: {
          title: "الحجامة الطبية",
          titleAr: "الحجامة الطبية",
          price: "سعر/جلسة",
          excerpt: "علاج تقليدي",
          description: "علاج بالحجامة (كؤوس) حسب مبادئ الطب التقليدي."
        },
        acupuncture: {
          title: "الوخز بالإبر",
          titleAr: "الوخز بالإبر",
          price: "سعر/جلسة",
          excerpt: "الطب الصيني التقليدي",
          description: "علاج بالوخز بالإبر لتوازن الطاقة والراحة."
        }
      }
    },
    // Contact
    contact: {
      title: "اتصل بنا",
      address: "العنوان:",
      phone: "الهاتف:",
      email: "البريد الإلكتروني:",
      addressValue: "مركز سراج للعلاج الطبيعي، شارع أرفود، تمارة",
      phoneValue: "0664006977",
      emailValue: "Ali.elmahdi@gmail.com"
    },
    // Booking
    booking: {
      title: "حجز موعد",
      subtitle: "يتم الحجز الآن عبر واتساب. سيتم توجيهك تلقائياً.",
      manualRedirect: "إذا لم يبدأ التوجيه، انقر هنا:",
      whatsappLink: "فتح واتساب"
    },
    // Footer
    footer: {
      copyright: "© مركز سراج — جميع الحقوق محفوظة.",
      address: "شارع أرفود، أولاد متاع، تمارة",
      phone: "0664006977",
      email: "Ali.elmahdi@gmail.com",
      bookNow: "حجز موعد"
    },
    // General
    general: {
      skipLink: "انتقل إلى المحتوى",
      whatsappLabel: "الدردشة على واتساب",
      whatsappFloat: "وا"
    }
  }
};
