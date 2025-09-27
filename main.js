
// Página principal estática, sin autenticación
document.getElementById('welcome-title').textContent = `Academia de Ruleta`;

// Menú principal: navegación entre secciones
const submenuPanel = document.getElementById('submenu-panel');
const btnAcademia = document.getElementById('btn-academia');
const btnLibre = document.getElementById('btn-libre');
const btnPuntuable = document.getElementById('btn-puntuable');

function showMainMenu() {
  submenuPanel.classList.remove('fade-in');
  submenuPanel.classList.add('fade-out');
  setTimeout(() => {
    submenuPanel.innerHTML = '';
    submenuPanel.style.display = 'none';
    menuPanel.style.display = '';
    submenuPanel.classList.remove('fade-out');
  }, 200);
}

const menuPanel = document.getElementById('menu-panel');
if (btnAcademia) {
  btnAcademia.onclick = () => {
    menuPanel.style.display = 'none';
    submenuPanel.style.display = '';
    submenuPanel.classList.remove('fade-out');
    submenuPanel.innerHTML = `
      <h4>Academia</h4>
      <ul>
        <li><button class="menu-btn" id="btn-teoria">Teoría</button></li>
        <li><button class="menu-btn" id="btn-patentes">Juego de las patentes</button></li>
      </ul>
      <button class="menu-btn" id="btn-volver">Volver</button>
    `;
    submenuPanel.classList.add('fade-in');
    document.getElementById('btn-volver').onclick = showMainMenu;
    document.getElementById('btn-patentes').onclick = () => {
      window.location.href = 'patentes.html';
    };
  };
}
if (btnLibre) {
  btnLibre.onclick = () => {
    menuPanel.style.display = 'none';
    submenuPanel.style.display = '';
    submenuPanel.classList.remove('fade-out');
    submenuPanel.innerHTML = `
      <h4>Práctica Libre</h4>
      <ul>
        <li>Nivel 1: 1 ficha</li>
        <li>Nivel 2: 2 fichas</li>
        <li>Nivel 3: 3 fichas</li>
        <li>Nivel 4: 4 fichas</li>
        <li>Nivel 5: 5 fichas</li>
      </ul>
      <p>Selecciona un nivel para comenzar (próximamente).</p>
      <button class="menu-btn" id="btn-volver">Volver</button>
    `;
    submenuPanel.classList.add('fade-in');
    document.getElementById('btn-volver').onclick = showMainMenu;
  };
}
if (btnPuntuable) {
  btnPuntuable.onclick = () => {
    menuPanel.style.display = 'none';
    submenuPanel.style.display = '';
    submenuPanel.classList.remove('fade-out');
    submenuPanel.innerHTML = `
      <h4>Práctica Puntuable</h4>
      <div style="display:flex; flex-direction:column; align-items:center; gap:1rem;">
        <button class="menu-btn" id="btn-generar-num">Generar número random</button>
        <div id="random-num" style="font-size:2rem; color:#ffd700; min-height:2.5rem;"></div>
        <button class="menu-btn" id="btn-enviar-num" disabled>Enviar resultado</button>
      </div>
      <button class="menu-btn" id="btn-volver">Volver</button>
    `;
    submenuPanel.classList.add('fade-in');
    document.getElementById('btn-volver').onclick = showMainMenu;
    let currentNum = null;
    document.getElementById('btn-generar-num').onclick = () => {
      currentNum = Math.floor(Math.random() * 900) + 100; // 3 cifras
      document.getElementById('random-num').textContent = currentNum;
      document.getElementById('btn-enviar-num').disabled = false;
    };
    document.getElementById('btn-enviar-num').onclick = () => {
      if (currentNum) {
        enviarPuntaje(currentNum);
      }
    };
    // Asegura que enviarPuntaje esté disponible
    if (typeof enviarPuntaje !== 'function') {
      const script = document.createElement('script');
      script.src = 'frontend/src/services/formsubmit.js';
      document.body.appendChild(script);
    }
  };
}
