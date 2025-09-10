(async function loadContent(){
  try{
    const res=await fetch('content/content.json',{cache:'no-store'});
    const data=await res.json();
    
    // Charger le contenu dynamique dans les éléments avec data-content
    document.querySelectorAll('[data-content]').forEach(node=>{
      const path=node.getAttribute('data-content');
      const val=path.split('.').reduce((o,k)=>o?.[k],data);
      if(!val)return;
      if(node.getAttribute('data-attr')==='href'){node.setAttribute('href',val);}else{node.textContent=val;}
    });
    
    // Configuration WhatsApp
    const whatsappNumber=data.contact?.whatsapp;
    const whatsappText=encodeURIComponent(data.whatsappPreset||'Bonjour, je souhaite prendre rendez-vous.');
    const whatsappUrl=whatsappNumber?`https://wa.me/${whatsappNumber}?text=${whatsappText}`:null;
    const wa=document.getElementById('whatsapp');
    if(wa && whatsappUrl){wa.href=whatsappUrl;wa.title='Discuter sur WhatsApp';}
    if(whatsappUrl){
      const applyWhatsAppLinks=()=>{
        document.querySelectorAll('.js-whatsapp-link').forEach(a=>{
          a.setAttribute('href',whatsappUrl);
          a.setAttribute('target','_blank');
          a.setAttribute('rel','noopener');
        });
      };
      applyWhatsAppLinks();
      if(location.pathname.endsWith('booking.html')){location.href=whatsappUrl;}
    }
    
    // Générer le contenu des services sur la page d'accueil (sera traduite automatiquement)
    if(document.getElementById('home-services') && data.services?.categories){
      const wrapper=document.getElementById('home-services');
      
      // Sélectionner 1 service de bien-être et 2 services de thérapie
      const therapieCategory = data.services.categories.find(cat => cat.id === 'therapie');
      const bienEtreCategory = data.services.categories.find(cat => cat.id === 'bien-etre');
      
      let popularServices = [];
      
      // Ajouter 2 services de thérapie
      if (therapieCategory && therapieCategory.services.length > 0) {
        popularServices.push(therapieCategory.services[0]);
        if (therapieCategory.services.length > 1) {
          popularServices.push(therapieCategory.services[1]);
        }
      }
      
      // Ajouter 1 service de bien-être
      if (bienEtreCategory && bienEtreCategory.services.length > 0) {
        popularServices.push(bienEtreCategory.services[0]);
      }
      
      // Générer le HTML pour les 3 services
      const servicesHTML = popularServices.map(service => `
        <article class="card service-item">
          <h3>${service.title}</h3>
          <p class="meta"><span class="price">${service.price}</span></p>
          <p>${service.excerpt}</p>
          <a class="text-link js-whatsapp-link" href="#">Réserver →</a>
        </article>
      `).join('');
      
      wrapper.innerHTML = servicesHTML;
      
      // Réappliquer les liens WhatsApp sur les nouveaux éléments
      if (whatsappUrl) {
        document.querySelectorAll('.js-whatsapp-link').forEach(a=>{
          a.setAttribute('href',whatsappUrl);
          a.setAttribute('target','_blank');
          a.setAttribute('rel','noopener');
        });
      }
    }
    
    // Générer la liste complète des services par catégories avec carousels (sera traduite automatiquement)
    if(document.getElementById('services-list') && data.services?.categories){
      const list=document.getElementById('services-list');
      let html = '';
      
      data.services.categories.forEach((category, categoryIndex) => {
        const categoryId = `category-${categoryIndex}`;
        const servicesPerSlide = 3; // Nombre de services par slide
        const totalSlides = Math.ceil(category.services.length / servicesPerSlide);
        
        html += `
          <section class="service-category-section">
            <div class="category-header">
              <h2 class="category-title">${category.title}</h2>
              <div class="category-description">
                ${category.id === 'therapie' ? 
                  'Soins spécialisés et rééducation pour traiter les pathologies et restaurer la fonction' : 
                  'Services de détente et bien-être pour améliorer votre qualité de vie'
                }
              </div>
            </div>
            
            <div class="carousel-container">
              <button class="carousel-arrow carousel-prev" data-category="${categoryId}" data-direction="-1">
                <span>&lt;</span>
              </button>
              
              <div class="carousel-wrapper">
                <div class="carousel-track" id="${categoryId}-track">
                  ${Array.from({length: totalSlides}, (_, slideIndex) => {
                    const startIndex = slideIndex * servicesPerSlide;
                    const endIndex = Math.min(startIndex + servicesPerSlide, category.services.length);
                    const slideServices = category.services.slice(startIndex, endIndex);
                    
                    return `
                      <div class="carousel-slide ${slideIndex === 0 ? 'active' : ''}" data-slide="${slideIndex}">
                        <div class="services-grid">
                          ${slideServices.map(s => `
                            <article class="service-item">
                              <div class="service-header">
                                <h3>${s.title}</h3>
                                <span class="price">${s.price}</span>
                              </div>
                              <p class="service-excerpt">${s.excerpt}</p>
                              <p class="service-description">${s.description}</p>
                              <a class="btn btn-outline js-whatsapp-link" href="#">Réserver</a>
                            </article>
                          `).join('')}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
              
              <button class="carousel-arrow carousel-next" data-category="${categoryId}" data-direction="1">
                <span>&gt;</span>
              </button>
            </div>
            
            <div class="carousel-pagination">
              ${Array.from({length: totalSlides}, (_, i) => `
                <button class="pagination-dot ${i === 0 ? 'active' : ''}" data-category="${categoryId}" data-slide="${i}"></button>
              `).join('')}
            </div>
          </section>
        `;
      });
      
      list.innerHTML = html;
      
      // Réappliquer les liens WhatsApp sur les nouveaux éléments
      if (whatsappUrl) {
        document.querySelectorAll('.js-whatsapp-link').forEach(a=>{
          a.setAttribute('href',whatsappUrl);
          a.setAttribute('target','_blank');
          a.setAttribute('rel','noopener');
        });
      }
      
      // Ajouter les événements pour le carousel après avoir généré le HTML
      initializeCarousel();
    }
    
    // Générer les options du formulaire de réservation (sera traduite automatiquement)
    const select=document.getElementById('booking-service');
    if(select && data.services?.categories){
      let options = '<option value="" disabled selected>Choisir un service</option>';
      
      data.services.categories.forEach(category => {
        options += `<optgroup label="${category.title}">`;
        category.services.forEach(s => {
          options += `<option value="${s.title}">${s.title} (${s.price})</option>`;
        });
        options += '</optgroup>';
      });
      
      select.innerHTML = options;
    }

    // Rafraîchissement automatique des avis (si l'élément est présent et que les clés existent)
    const reviewsListEl = document.getElementById('reviews-list');
    const canLoadReviews = reviewsListEl && !reviewsListEl.hasAttribute('data-static') && data.google?.apiKey && data.google?.placeId;
    if (canLoadReviews) {
      loadGoogleReviews(data.google.apiKey, data.google.placeId);
      if (!window.__reviewsRefreshTimer) {
        window.__reviewsRefreshTimer = setInterval(() => {
          // Recharger uniquement si la page est visible
          if (document.visibilityState === 'visible') {
            loadGoogleReviews(data.google.apiKey, data.google.placeId);
          }
        }, 5 * 60 * 1000); // toutes les 5 minutes
      }
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          loadGoogleReviews(data.google.apiKey, data.google.placeId);
        }
      });
    }
    
    // Le contenu est maintenant prêt pour la traduction automatique
    // La traduction se déclenchera via les boutons de langue
    
  }catch(e){console.warn('Chargement du contenu échoué:',e)}
})();

// Fonction pour initialiser le carousel
function initializeCarousel() {
  // Ajouter les événements pour les flèches
  document.querySelectorAll('.carousel-arrow').forEach(arrow => {
    arrow.addEventListener('click', function() {
      const categoryId = this.dataset.category;
      const direction = parseInt(this.dataset.direction);
      moveCarousel(categoryId, direction);
    });
  });
  
  // Ajouter les événements pour les points de pagination
  document.querySelectorAll('.pagination-dot').forEach(dot => {
    dot.addEventListener('click', function() {
      const categoryId = this.dataset.category;
      const slideIndex = parseInt(this.dataset.slide);
      goToSlide(categoryId, slideIndex);
    });
  });
}

// Fonctions pour le carousel
function moveCarousel(categoryId, direction) {
  const track = document.getElementById(`${categoryId}-track`);
  if (!track) return;
  
  const slides = track.querySelectorAll('.carousel-slide');
  const activeSlide = track.querySelector('.carousel-slide.active');
  const currentIndex = parseInt(activeSlide.dataset.slide);
  
  let newIndex = currentIndex + direction;
  
  if (newIndex < 0) {
    newIndex = slides.length - 1;
  } else if (newIndex >= slides.length) {
    newIndex = 0;
  }
  
  // Transition plus douce
  activeSlide.style.opacity = '0';
  activeSlide.style.transform = direction > 0 ? 'translateX(-100%)' : 'translateX(100%)';
  
  setTimeout(() => {
    activeSlide.classList.remove('active');
    slides[newIndex].classList.add('active');
    slides[newIndex].style.opacity = '1';
    slides[newIndex].style.transform = 'translateX(0)';
    
    // Mettre à jour les points de pagination
    const dots = document.querySelectorAll(`[data-category="${categoryId}"].pagination-dot`);
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === newIndex);
    });
  }, 200);
}

function goToSlide(categoryId, slideIndex) {
  const track = document.getElementById(`${categoryId}-track`);
  if (!track) return;
  
  const slides = track.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll(`[data-category="${categoryId}"].pagination-dot`);
  const activeSlide = track.querySelector('.carousel-slide.active');
  const currentIndex = parseInt(activeSlide.dataset.slide);
  
  if (currentIndex === slideIndex) return; // Déjà sur ce slide
  
  // Transition plus douce
  activeSlide.style.opacity = '0';
  activeSlide.style.transform = slideIndex > currentIndex ? 'translateX(-100%)' : 'translateX(100%)';
  
  setTimeout(() => {
    // Mettre à jour les slides
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === slideIndex);
      if (i === slideIndex) {
        slide.style.opacity = '1';
        slide.style.transform = 'translateX(0)';
      }
    });
    
    // Mettre à jour les points de pagination
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === slideIndex);
    });
  }, 200);
}

// Chargement et rendu des avis Google (Places SDK Web)
function loadGoogleReviews(apiKey, placeId) {
  if (!document.getElementById('reviews-list')) return;
  const existingScript = document.querySelector('script[data-google-maps-sdk]');
  if (existingScript) {
    if (window.google && window.google.maps && window.google.maps.places) {
      renderGoogleReviews(placeId);
    }
    return;
  }
  const script = document.createElement('script');
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&loading=async`;
  script.async = true;
  script.defer = true;
  script.setAttribute('data-google-maps-sdk','');
  script.onload = () => renderGoogleReviews(placeId);
  document.head.appendChild(script);
}

function renderGoogleReviews(placeId) {
  try{
    const service = new google.maps.places.PlacesService(document.createElement('div'));
    service.getDetails({ placeId, fields: ['name','rating','user_ratings_total','reviews','url'] }, (place, status) => {
      if (status !== google.maps.places.PlacesServiceStatus.OK || !place?.reviews) return;
      const list = document.getElementById('reviews-list');
      if (!list || list.hasAttribute('data-static')) return;
      // Ne garder que les avis qui ont un lien individuel (author_url)
      const withLinks = (place.reviews || []).filter(r => !!r.author_url);
      if (withLinks.length === 0) {
        list.innerHTML = `<p class="muted">Aucun avis individuel disponible pour le moment.</p>`;
        return;
      }
      const top = withLinks.slice(0,9);
      list.innerHTML = top.map(r => {
        const initials = (r.author_name||'?').split(' ').map(p=>p[0]).join('').slice(0,2).toUpperCase();
        const avatar = r.profile_photo_url ? `<img src="${r.profile_photo_url}" alt="${r.author_name}" class="reviews-avatar"/>` : `<span class="reviews-avatar">${initials}</span>`;
        const stars = '★★★★★'.slice(0, Math.round(r.rating||0));
        const reviewLink = r.author_url; // garanti présent
        return `
          <article class="reviews-card">
            <div class="reviews-header">
              ${avatar}
              <div>
                <div class="reviews-name">${r.author_name||''}</div>
                <div class="reviews-rating" aria-label="${r.rating} étoiles">${stars}</div>
                <div class="reviews-date">${r.relative_time_description||''}</div>
              </div>
            </div>
            <div class="reviews-text">${r.text||''}</div>
            <div class="reviews-cta" style="margin-top:0.75rem">
              <a class="btn" href="${reviewLink}" target="_blank" rel="noopener">Lire l’avis</a>
            </div>
          </article>`;
      }).join('');
    });
  }catch(e){console.warn('Avis Google non disponibles:', e)}
}

