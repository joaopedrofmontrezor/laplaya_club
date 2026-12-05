/* ==========================================================================
   LOCATION & CONTACT COMPONENT
   ========================================================================== */
import { CONFIG } from '../config.js';
import { icon } from '../utils/html.js';

export function renderLocation() {
  return `
    <section class="section location-section" id="localizacao">
      <div class="container">
        <div class="section-header text-center">
          <span class="section-tag">${icon('fa-solid fa-map-location-dot')} VENHA NOS VISITAR</span>
          <h2 class="section-title">Localização & Horários de Funcionamento</h2>
          <p class="section-subtitle">
            Estamos situados em uma localização privilegiada e de fácil acesso em ${CONFIG.ADDRESS_CITY}.
          </p>
        </div>

        <div class="location-grid">
          <div class="location-info-card">
            <div class="info-block">
              <div class="info-icon">${icon('fa-solid fa-location-dot')}</div>
              <div class="info-text">
                <h3>Endereço Completo</h3>
                <address>${CONFIG.ADDRESS_STREET}<br>${CONFIG.ADDRESS_CITY} | CEP ${CONFIG.ADDRESS_CEP}</address>
                <a href="${CONFIG.GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer" class="maps-link">
                  ${icon('fa-solid fa-diamond-turn-right')} Abrir no Google Maps
                </a>
              </div>
            </div>

            <div class="info-block">
              <div class="info-icon">${icon('fa-solid fa-clock')}</div>
              <div class="info-text">
                <h3>Horários de Funcionamento</h3>
                <div class="hours-subgrid">
                  <div class="hour-item">
                    <strong>🎾 Arena / Aulas / Quadras:</strong>
                    ${CONFIG.HOURS.arena.map(h => `<span>${h}</span>`).join('')}
                  </div>
                  <div class="hour-item">
                    <strong>🍹 Na Areia Bar:</strong>
                    ${CONFIG.HOURS.bar.map(h => `<span>${h}</span>`).join('')}
                  </div>
                </div>
              </div>
            </div>

            <div class="info-block">
              <div class="info-icon">${icon('fa-solid fa-hashtag')}</div>
              <div class="info-text">
                <h3>Nossas Redes Sociais</h3>
                <div class="social-links-btns">
                  <a href="${CONFIG.INSTAGRAM_CLUB}" target="_blank" rel="noopener noreferrer" class="social-btn">
                    ${icon('fa-brands fa-instagram')} ${CONFIG.INSTAGRAM_CLUB_HANDLE} <small>(Esportes)</small>
                  </a>
                  <a href="${CONFIG.INSTAGRAM_BAR}" target="_blank" rel="noopener noreferrer" class="social-btn social-btn-bar">
                    ${icon('fa-brands fa-instagram')} ${CONFIG.INSTAGRAM_BAR_HANDLE} <small>(Bar & Gastronomia)</small>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="location-map-card">
            <div class="map-wrapper">
              <iframe
                title="Mapa de localização do La Playa Club"
                src="${CONFIG.GOOGLE_MAPS_EMBED}"
                width="100%"
                height="100%"
                style="border:0;"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
