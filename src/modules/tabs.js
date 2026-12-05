/**
 * Abas acessíveis (padrão WAI-ARIA tabs) reutilizadas na Arena e no Cardápio.
 * Suporta clique e navegação por setas/Home/End.
 */
export function initTabs(root, { buttonSelector, paneAttr, onChange }) {
  if (!root) return;
  const buttons = [...root.querySelectorAll(buttonSelector)];
  if (!buttons.length) return;

  const activate = (btn, focus = false) => {
    buttons.forEach(b => {
      const active = b === btn;
      const pane = document.getElementById(b.getAttribute(paneAttr));
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
      b.tabIndex = active ? 0 : -1;
      if (pane) {
        pane.classList.toggle('active', active);
        pane.hidden = !active;
      }
    });
    if (focus) btn.focus();
    onChange?.(btn);
  };

  buttons.forEach((btn, i) => {
    btn.addEventListener('click', () => activate(btn));
    btn.addEventListener('keydown', e => {
      const keys = {
        ArrowRight: i + 1,
        ArrowDown: i + 1,
        ArrowLeft: i - 1,
        ArrowUp: i - 1,
        Home: 0,
        End: buttons.length - 1
      };
      if (!(e.key in keys)) return;
      e.preventDefault();
      const next = (keys[e.key] + buttons.length) % buttons.length;
      activate(buttons[next], true);
    });
  });
}
