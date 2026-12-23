// NAVIGATEUR TROP ANCIEN (audit ANSSI, 19/12) : écrit en JavaScript ancien pour s'exécuter partout.
// DragTak demande Chrome 105+ (Android), Safari 15.4+ (iPhone), Edge 105+, Firefox 121+ : en dessous, l'appli refuse
// de démarrer avec un message clair, plutôt que de mal fonctionner (et un navigateur non mis à jour a des failles connues).
(function () {
  var ok = true
  // (pas de test par new Function : la politique de sécurité du contenu l'interdit, à raison) : fonctions récentes à la place
  if (!Array.prototype.at || !Object.hasOwn || !String.prototype.replaceAll) ok = false
  try { if (!window.CSS || !CSS.supports || !CSS.supports('selector(:has(a))')) ok = false } catch (e) { ok = false }
  if (!('fetch' in window) || !('Promise' in window) || !('structuredClone' in window)) ok = false
  if (ok) return
  window.__DT_NAVIGATEUR_ANCIEN__ = true
  function afficher() {
    var d = document.createElement('div')
    d.setAttribute('style', 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:#111;color:#fff;font:16px/1.4 sans-serif;padding:24px;display:flex;flex-direction:column;justify-content:center;text-align:center')
    d.innerHTML = '<b style="font-size:20px;color:#F97316">NAVIGATEUR TROP ANCIEN</b><p>DragTak ne peut pas fonctionner en sécurité sur ce navigateur.</p>' +
      '<p>Mettez à jour <b>Chrome</b> (Android) ou <b>iOS</b> (iPhone), puis rouvrez cette page.</p><p style="opacity:.7;font-size:13px">Minimum : Chrome 105, Safari 15.4, Edge 105, Firefox 121.</p>'
    document.body.appendChild(d)
  }
  if (document.body) afficher(); else document.addEventListener('DOMContentLoaded', afficher)
})()
