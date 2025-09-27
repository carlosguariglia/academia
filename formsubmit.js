async function enviarPuntaje(puntaje) {
  if (!navigator.onLine) {
    alert("No hay conexión. El puntaje se guardará para enviar más tarde.");
    localStorage.setItem('puntajePendiente', JSON.stringify({puntaje, fecha: new Date().toISOString()}));
    return;
  }
  try {
    const formData = new FormData();
    formData.append('puntaje', puntaje);
    formData.append('fecha', new Date().toISOString());
    formData.append('userAgent', navigator.userAgent);
    const respuesta = await fetch("https://formsubmit.co/carlosguariglia@gmail.com", {
      method: "POST",
      body: formData
    });
    if (respuesta.ok) {
      alert("¡Puntaje enviado con éxito!");
      localStorage.removeItem('puntajePendiente');
    } else {
      throw new Error("Error en el envío");
    }
  } catch (error) {
    alert("Hubo un problema. Se guardará para reintentar.");
    localStorage.setItem('puntajePendiente', JSON.stringify({puntaje, fecha: new Date().toISOString()}));
  }
}

window.addEventListener('load', async () => {
  if (navigator.onLine) {
    const pendiente = localStorage.getItem('puntajePendiente');
    if (pendiente) {
      const data = JSON.parse(pendiente);
      await enviarPuntaje(data.puntaje);
    }
  }
});
