"use client";

/** Toast minimalista, com limpeza segura (funciona bem no React StrictMode) */
export function toast(message: string, ms = 2200) {
  if (typeof window === "undefined") return;

  // garante um root único para os toasts
  const id = "toast-root";
  let root = document.getElementById(id);
  if (!root) {
    root = document.createElement("div");
    root.id = id;
    root.style.position = "fixed";
    root.style.right = "16px";
    root.style.bottom = "16px";
    root.style.display = "flex";
    root.style.flexDirection = "column";
    root.style.gap = "8px";
    root.style.zIndex = "9999";
    document.body.appendChild(root);
  }

  // cria o toast
  const el = document.createElement("div");
  el.textContent = message;
  el.style.padding = "10px 12px";
  el.style.borderRadius = "10px";
  el.style.border = "1px solid var(--line)";
  el.style.background = "var(--surface-2)";
  el.style.color = "var(--ink)";
  el.style.boxShadow = "0 6px 20px rgba(0,0,0,.15)";
  el.style.fontWeight = "600";

  root.appendChild(el);

  // remove com checagem (evita 'removeChild' error)
  const removeSafely = () => {
    if (el.isConnected && el.parentElement) {
      el.parentElement.removeChild(el);
    }
  };

  // animação simples de saída
  const endAt = ms - 180;
  const fade = setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(4px)";
    el.style.transition = "opacity .16s ease, transform .16s ease";
  }, endAt > 0 ? endAt : 0);

  const kill = setTimeout(() => {
    removeSafely();
    clearTimeout(fade);
  }, ms);

  // fallback extra na navegação
  window.addEventListener("beforeunload", removeSafely, { once: true });
}
