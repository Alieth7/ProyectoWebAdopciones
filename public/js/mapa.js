document.addEventListener('DOMContentLoaded', function () {
  if (!document.getElementById('map')) return;

  // BASE_ASSET: viene definido en el layout Blade (window.LEAFLET_ASSET)
  var BASE_ASSET = (window.LEAFLET_ASSET !== undefined) ? window.LEAFLET_ASSET : '/admintemplate/leaflet';

  // Aseguramos que los iconos por defecto apunten a la carpeta correcta
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: BASE_ASSET + '/images/marker-icon-2x.png',
    iconUrl: BASE_ASSET + '/images/marker-icon.png',
    shadowUrl: BASE_ASSET + '/images/marker-shadow.png'
  });

  // Inicializa mapa (centro por defecto Bolivia - luego centramos en zona si existe)
  var map = L.map('map').setView([-16.5, -68.15], 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  // Dibujar zonas (círculos)
  if (typeof zonas !== 'undefined' && zonas.length > 0) {
    zonas.forEach(function(z) {
      var lat = parseFloat(z.latitud_centro);
      var lng = parseFloat(z.longitud_centro);
      var radius = parseFloat(z.radio);

      L.circle([lat, lng], {
        radius: radius,
        color: 'blue',
        fillOpacity: 0.18
      }).addTo(map).bindPopup('<b>' + z.nombre_zona + '</b><br>Radio: ' + radius + ' m');
    });

    // Centrar en la primera zona
    map.setView([zonas[0].latitud_centro, zonas[0].longitud_centro], 13);
  }

  // Marker para pechera (se actualiza con fetch)
  var pecheraMarkers = {}; // por id_pechera -> marker

  function fetchPosiciones() {
    fetch('/api/posiciones/latest')
      .then(r => r.json())
      .then(data => {
        if (!data || data.length === 0) return;

        data.forEach(function(p) {
          var lat = parseFloat(p.latitud);
          var lng = parseFloat(p.longitud);
          var id = p.id_pechera;
          var etiqueta = (p.codigo) ? p.codigo : ('Pechera ' + id);

          if (!pecheraMarkers[id]) {
            pecheraMarkers[id] = L.marker([lat, lng]).addTo(map).bindPopup(etiqueta);
          } else {
            pecheraMarkers[id].setLatLng([lat, lng]).bindPopup(etiqueta);
          }

          // Comprobar si está dentro de una zona
          var insideAny = false;
          if (typeof zonas !== 'undefined' && zonas.length > 0) {
            zonas.forEach(function(z) {
              var dist = map.distance([z.latitud_centro, z.longitud_centro], [lat, lng]);
              if (dist <= z.radio) insideAny = true;
            });
          }

          // Si está fuera de todas las zonas, abrir popup como alerta visual
          if (!insideAny) {
            pecheraMarkers[id].openPopup();
            // FUTURO: aquí podrías llamar al backend para registrar notificación
          }
        });
      })
      .catch(err => console.error('Error al obtener posiciones:', err));
  }

  // Primera carga + polling
  fetchPosiciones();
  setInterval(fetchPosiciones, 7000); // cada 7 segundos (ajusta si quieres)







var mapEl = document.getElementById('map');
  if (!mapEl) return;

  // Obtener zonas desde data-attribute (evita problemas de linter)
  var zonas = [];
  try {
    zonas = JSON.parse(mapEl.dataset.zonas || '[]');
  } catch (e) {
    console.error('Error parseando zonas desde data-attribute', e);
    zonas = [];
  }
  var mode = mapEl.dataset.mode || 'usuario';

  // Base asset (definido en layout)
  var BASE_ASSET = (window.LEAFLET_ASSET !== undefined) ? window.LEAFLET_ASSET : '/admintemplate/leaflet';

  L.Icon.Default.mergeOptions({
    iconRetinaUrl: BASE_ASSET + '/images/marker-icon-2x.png',
    iconUrl: BASE_ASSET + '/images/marker-icon.png',
    shadowUrl: BASE_ASSET + '/images/marker-shadow.png'
  });

  var map = L.map('map').setView([-16.5, -68.15], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  // Dibujar zonas existentes
  var zonaLayers = []; // para borrar/administrar
  function dibujarZonas() {
    // limpiar anteriores
    zonaLayers.forEach(l => map.removeLayer(l));
    zonaLayers = [];

    if (zonas && zonas.length) {
      zonas.forEach(function (z) {
        var lat = parseFloat(z.latitud_centro);
        var lng = parseFloat(z.longitud_centro);
        var radius = parseFloat(z.radio);

        var circle = L.circle([lat, lng], {
          radius: radius,
          color: 'blue',
          fillOpacity: 0.18
        }).addTo(map).bindPopup('<b>' + z.nombre_zona + '</b><br>Radio: ' + radius + ' m');

        zonaLayers.push(circle);
      });

      // centrar en la primera zona (útil)
      map.setView([zonas[0].latitud_centro, zonas[0].longitud_centro], 13);
    }
  }
  dibujarZonas();

  // marcador(s) de pechera
  var pecheraMarkers = {};

  function fetchPosiciones() {
    fetch('/api/posiciones/latest')
      .then(r => r.json())
      .then(data => {
        if (!data || data.length === 0) return;
        data.forEach(function (p) {
          var lat = parseFloat(p.latitud);
          var lng = parseFloat(p.longitud);
          var id = p.id_pechera;
          var etiqueta = (p.codigo) ? p.codigo : ('Pechera ' + id);

          if (!pecheraMarkers[id]) {
            pecheraMarkers[id] = L.marker([lat, lng]).addTo(map).bindPopup(etiqueta);
          } else {
            pecheraMarkers[id].setLatLng([lat, lng]).bindPopup(etiqueta);
          }

          // comprobación sencilla 'dentro/fuera' de cualquier zona
          var insideAny = false;
          if (zonas && zonas.length) {
            zonas.forEach(function (z) {
              var dist = map.distance([z.latitud_centro, z.longitud_centro], [lat, lng]);
              if (dist <= z.radio) insideAny = true;
            });
          }
          if (!insideAny) {
            pecheraMarkers[id].openPopup(); // visual
            // FUTURO: aqui llamar a API para notificación
          }
        });
      })
      .catch(err => console.error('Error al obtener posiciones:', err));
  }
  fetchPosiciones();
  setInterval(fetchPosiciones, 7000);

  // ===========================
  // CREAR ZONA (solo admin)
  // ===========================
  if (mode === 'admin') {
    var crearActivo = false;
    var tempCircle = null;
    var tempMarker = null;

    // Botón activar creación
    var btnNuevaZona = document.getElementById('btn-nueva-zona');
    var modalCrearZonaEl = document.getElementById('modalCrearZona');
    var formCrearZona = document.getElementById('formCrearZona');

    // Inicializar Bootstrap modal (si usas bootstrap 5)
    var bsModal = null;
    if (typeof bootstrap !== 'undefined') {
      bsModal = new bootstrap.Modal(modalCrearZonaEl, { backdrop: 'static' });
    }

    btnNuevaZona && btnNuevaZona.addEventListener('click', function () {
      crearActivo = true;
      btnNuevaZona.classList.add('btn-warning');
      btnNuevaZona.innerText = 'Modo creación: clic en el mapa';
      // opcional: mostrar aviso
    });

    // click en mapa -> crear punto temporal y abrir modal
    map.on('click', function (e) {
      if (!crearActivo) return;

      var lat = e.latlng.lat;
      var lng = e.latlng.lng;

      // eliminar previos
      if (tempCircle) { map.removeLayer(tempCircle); tempCircle = null; }
      if (tempMarker) { map.removeLayer(tempMarker); tempMarker = null; }

      // radius por defecto (puede cambiar el usuario)
      var defaultRadius = 500;

      // crear marcador y circle temporales
      tempMarker = L.marker([lat, lng]).addTo(map);
      tempCircle = L.circle([lat, lng], { radius: defaultRadius, color: 'orange', fillOpacity: 0.12 }).addTo(map);

      // llenar campos ocultos del formulario
      document.getElementById('zona_lat').value = lat;
      document.getElementById('zona_lng').value = lng;
      document.getElementById('zona_radio').value = defaultRadius;
      document.getElementById('zona_nombre').value = '';

      // actualizar preview info del modal
      var preview = document.getElementById('previewInfo');
      if (preview) preview.innerHTML = 'Centro seleccionado: ' + lat.toFixed(6) + ', ' + lng.toFixed(6);

      // abrir modal para que el admin ponga nombre y ajuste radio
      if (bsModal) bsModal.show();
      else {
        // fallback rápido sin Bootstrap
        var nombre = prompt('Nombre de la zona:');
        var radio = prompt('Radio en metros (ej: 500)', '500');
        if (nombre && radio) {
          enviarCrearZona({ nombre_zona: nombre, latitud_centro: lat, longitud_centro: lng, radio: parseInt(radio) });
        }
      }
    });

    // cuando el admin cambia el radio en el form, actualizar el circle temporal
    var inputRadio = document.getElementById('zona_radio');
    inputRadio && inputRadio.addEventListener('input', function () {
      var r = parseInt(this.value) || 0;
      if (tempCircle) tempCircle.setRadius(r);
    });

    // Submit del form (AJAX)
    formCrearZona && formCrearZona.addEventListener('submit', function (ev) {
      ev.preventDefault();

      var nombre = document.getElementById('zona_nombre').value.trim();
      var lat = parseFloat(document.getElementById('zona_lat').value);
      var lng = parseFloat(document.getElementById('zona_lng').value);
      var radio = parseInt(document.getElementById('zona_radio').value);

      if (!nombre) {
        alert('Ingresa un nombre para la zona.');
        return;
      }
      if (isNaN(lat) || isNaN(lng)) {
        alert('Centro inválido. Selecciona el centro haciendo clic en el mapa.');
        return;
      }
      if (isNaN(radio) || radio < 10) {
        alert('Radio inválido (mínimo 10 m).');
        return;
      }

      var payload = {
        nombre_zona: nombre,
        latitud_centro: lat,
        longitud_centro: lng,
        radio: radio
      };

      // enviar
      fetch('/zonas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
        },
        body: JSON.stringify(payload)
      })
      .then(r => r.json())
      .then(data => {
        if (data && data.success) {
          // añadir zona recibida al array local y redibujar
          zonas.push(data.zona);
          dibujarZonas();

          // limpiar temporales y cerrar modal
          if (tempCircle) { map.removeLayer(tempCircle); tempCircle = null; }
          if (tempMarker) { map.removeLayer(tempMarker); tempMarker = null; }

          if (bsModal) bsModal.hide();

          // reset boton
          crearActivo = false;
          btnNuevaZona.classList.remove('btn-warning');
          btnNuevaZona.innerText = 'Crear nueva zona (clic en el mapa)';

          alert('Zona guardada con éxito.');
        } else {
          console.error('Error guardando zona', data);
          alert('Ocurrió un error al guardar la zona.');
        }
      })
      .catch(err => {
        console.error('Fetch error crear zona', err);
        alert('Ocurrió un error (ver consola).');
      });
    });

    // Si el admin cierra modal con cancelar, no guardar y limpiar temporales
    if (bsModal && modalCrearZonaEl) {
      modalCrearZonaEl.addEventListener('hidden.bs.modal', function () {
        if (tempCircle) { map.removeLayer(tempCircle); tempCircle = null; }
        if (tempMarker) { map.removeLayer(tempMarker); tempMarker = null; }
        crearActivo = false;
        if (btnNuevaZona) {
          btnNuevaZona.classList.remove('btn-warning');
          btnNuevaZona.innerText = 'Crear nueva zona (clic en el mapa)';
        }
      });
    }
  } // fin if mode admin


});
