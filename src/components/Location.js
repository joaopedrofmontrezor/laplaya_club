/* ==========================================================================
   LOCATION & CONTACT COMPONENT
   ========================================================================== */
import { CONFIG } from '../config.js';
import { icon } from '../utils/html.js';
import { formatSchedule } from '../utils/hours.js';

export function renderLocation() {
  return `
    <section class="section location-section" id="localizacao">
      <div class="container">
        <div class="section-header text-center">
          <span class="section-tag">${icon('map-location-dot')} VENHA NOS VISITAR</span>
          <h2 class="section-title">Localização & Horários de Funcionamento</h2>
          <p class="section-subtitle">
            Estamos situados em uma localização privilegiada e de fácil acesso em ${CONFIG.ADDRESS_CITY}.
          </p>
        </div>

        <div class="location-grid">
          <div class="location-info-card">
            <div class="info-block">
              <div class="info-icon">${icon('location-dot')}</div>
              <div class="info-text">
                <h3>Endereço Completo</h3>
                <address>${CONFIG.ADDRESS_STREET}<br>${CONFIG.ADDRESS_CITY} | CEP ${CONFIG.ADDRESS_CEP}</address>
                <a href="${CONFIG.GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer" class="maps-link">
                  ${icon('diamond-turn-right')} Abrir no Google Maps
                </a>
              </div>
            </div>

            <div class="info-block">
              <div class="info-icon">${icon('clock')}</div>
              <div class="info-text">
                <h3>Horários de Funcionamento</h3>
                <div class="hours-subgrid">
                  <div class="hour-item">
                    <strong>🎾 Arena / Aulas / Quadras:</strong>
                    <span class="hours-badge" data-hours-status="arena"></span>
                    ${formatSchedule(CONFIG.SCHEDULE.arena)
                      .map(h => `<span>${h}</span>`)
                      .join('')}
                  </div>
                  <div class="hour-item">
                    <strong>🍹 Na Areia Bar:</strong>
                    <span class="hours-badge" data-hours-status="bar"></span>
                    ${formatSchedule(CONFIG.SCHEDULE.bar)
                      .map(h => `<span>${h}</span>`)
                      .join('')}
                  </div>
                </div>
              </div>
            </div>

            <div class="info-block">
              <div class="info-icon">${icon('hashtag')}</div>
              <div class="info-text">
                <h3>Nossas Redes Sociais</h3>
                <div class="social-links-btns">
                  <a href="${CONFIG.INSTAGRAM_CLUB}" target="_blank" rel="noopener noreferrer" class="social-btn">
                    ${icon('instagram')} ${CONFIG.INSTAGRAM_CLUB_HANDLE} <small>(Esportes)</small>
                  </a>
                  <a href="${CONFIG.INSTAGRAM_BAR}" target="_blank" rel="noopener noreferrer" class="social-btn social-btn-bar">
                    ${icon('instagram')} ${CONFIG.INSTAGRAM_BAR_HANDLE} <small>(Bar & Gastronomia)</small>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="location-map-card">
            <div class="map-wrapper" id="map-wrapper" data-map-src="${CONFIG.GOOGLE_MAPS_EMBED}">
              <div class="map-placeholder">
                ${icon('map')}
                <p>O mapa é carregado do Google Maps, que pode gravar cookies próprios.</p>
                <button type="button" class="btn btn-primary" data-action="load-map">
                  ${icon('location-dot')} Mostrar mapa
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/** Carrega o mapa do Google só quando o visitante pede ou aceita cookies. */
export function initLocationMap({ autoload = false } = {}) {
  const wrapper = document.getElementById('map-wrapper');
  if (!wrapper) return;

  const load = () => {
    if (wrapper.querySelector('iframe')) return;
    const iframe = document.createElement('iframe');
    iframe.title = 'Mapa de localização do La Playa Club';
    iframe.src = wrapper.dataset.mapSrc;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    wrapper.replaceChildren(iframe);
  };

  wrapper.addEventListener('click', e => {
    if (e.target.closest('[data-action="load-map"]')) load();
  });
  if (autoload) load();
  return load;
}
