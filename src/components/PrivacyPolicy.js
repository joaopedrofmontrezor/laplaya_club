/* ==========================================================================
   POLÍTICA DE PRIVACIDADE (modal)
   Texto descreve exatamente o que o site faz. Revise com o jurídico/contador
   da empresa e atualize POLICY_UPDATED ao mudar.
   ========================================================================== */
import { CONFIG } from '../config.js';
import { modalShell } from './Modals.js';
import { buildWhatsAppUrl } from '../utils/whatsapp.js';

const POLICY_UPDATED = 'dezembro de 2026';

export function renderPrivacyModal() {
  return modalShell({
    id: 'modal-privacy',
    titleId: 'modal-privacy-title',
    large: true,
    content: `
      <div class="modal-header">
        <h3 id="modal-privacy-title">Política de Privacidade</h3>
        <p>Última atualização: ${POLICY_UPDATED}</p>
      </div>
      <div class="privacy-content">
        <h4>Quem somos</h4>
        <p>${CONFIG.COMPANY_NAME}, CNPJ ${CONFIG.CNPJ}, ${CONFIG.ADDRESS_STREET}, ${CONFIG.ADDRESS_CITY}. Somos os responsáveis pelos dados tratados neste site.</p>

        <h4>Formulários de agendamento e orçamento</h4>
        <p>O que você preenche (modalidade, data, nome) <strong>não é gravado pelo site</strong>: apenas monta uma mensagem que é aberta no seu WhatsApp. Só enviamos se você mandar a mensagem. A conversa segue as regras de privacidade do WhatsApp.</p>

        <h4>Estatísticas sem cookies (sempre ativas)</h4>
        <p>Usamos o Vercel Web Analytics para contar visitas e cliques de forma agregada e anônima, sem cookies e sem identificar você. Nenhum nome ou telefone é enviado.</p>

        <h4>Google Analytics (só com seu consentimento)</h4>
        <p>Se você clicar em <strong>Aceitar</strong>, o Google Analytics 4 é carregado e grava cookies (<code>_ga</code>, <code>_ga_*</code>) para medir páginas vistas, cliques, tipo de aparelho e região aproximada. Não usamos esses dados para publicidade. Se você recusar, o Google Analytics não é carregado.</p>

        <h4>Mapa</h4>
        <p>O mapa do Google Maps só é carregado quando você clica em "Mostrar mapa" ou aceita os cookies, porque o Google pode gravar cookies próprios.</p>

        <h4>Seus direitos</h4>
        <p>Você pode mudar sua escolha a qualquer momento em <button type="button" class="cookie-link" data-action="cookie-preferences">Preferências de cookies</button>, também no rodapé do site. Para pedir informações, correção ou exclusão de dados (LGPD, Lei 13.709/2018), fale conosco pelo <a href="${buildWhatsAppUrl('Olá! Tenho uma solicitação sobre meus dados pessoais (LGPD).')}" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
      </div>`
  });
}
