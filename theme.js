/* Tema antes da primeira pintura (evita piscar claro/escuro). */
(function(){var t=null;try{t=localStorage.getItem("ep-theme");}catch(e){}if(t!=="light"&&t!=="dark")t=(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light";document.documentElement.dataset.theme=t;})();
