/* =========================================================
   Grupo Defensa Central — comportamiento de la landing
   ---------------------------------------------------------
   👉 EDITA SOLO ESTE BLOQUE para poner tus datos reales.
   ========================================================= */

const CONTACTO = {
  // Correo al que llegarán las solicitudes de reunión.
  email: 'grupodefensacentral@gmail.com',

  // WhatsApp en formato internacional, SOLO números:
  // código de país + número, sin +, sin espacios ni guiones.
  // Ejemplo Chile: '56912345678' · México: '5215512345678'
  whatsapp: '56936596676',

  // Cómo se muestra el teléfono en pantalla (formato libre).
  telefonoVisible: '+56 9 3659 6676',

  // Dirección de la oficina.
  direccion: 'Bombero Salas 1369, oficina 406, Santiago (metro Moneda)',

  // Mensaje con el que se abre WhatsApp desde los botones directos.
  saludoWhatsApp: 'Hola Grupo Defensa Central, necesito asesoría legal. ¿Podemos agendar una reunión?',

  // Asunto del correo en los botones directos.
  asuntoCorreo: 'Solicitud de reunión — Grupo Defensa Central'
};

/* =========================================================
   De aquí hacia abajo normalmente no hace falta tocar nada.
   ========================================================= */

(function () {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const soloDigitos = (valor) => String(valor || '').replace(/\D/g, '');

  const enlaceWhatsApp = (texto) =>
    'https://wa.me/' + soloDigitos(CONTACTO.whatsapp) + '?text=' + encodeURIComponent(texto);

  const enlaceCorreo = (asunto, cuerpo) => {
    const params = ['subject=' + encodeURIComponent(asunto)];
    if (cuerpo) params.push('body=' + encodeURIComponent(cuerpo));
    return 'mailto:' + CONTACTO.email + '?' + params.join('&');
  };

  /* ---------- 1. Inyectar los datos de contacto en el HTML ---------- */
  function pintarDatosDeContacto() {
    // Sin JavaScript, estos enlaces apuntan a #agendar (el formulario).
    // Con JavaScript, se convierten en enlaces directos de WhatsApp / correo.
    $$('[data-wa-link]').forEach((el) => {
      el.href = enlaceWhatsApp(CONTACTO.saludoWhatsApp);
      el.target = '_blank';
      el.rel = 'noopener';
    });

    $$('[data-mail-link]').forEach((el) => {
      el.href = enlaceCorreo(CONTACTO.asuntoCorreo, '');
    });

    $$('[data-telefono]').forEach((el) => { el.textContent = CONTACTO.telefonoVisible; });
    $$('[data-email]').forEach((el) => { el.textContent = CONTACTO.email; });
    $$('[data-direccion]').forEach((el) => { el.textContent = CONTACTO.direccion; });
  }

  /* ---------- 2. Menú móvil ---------- */
  function menuMovil() {
    const boton = $('#navToggle');
    const menu  = $('#navMenu');
    if (!boton || !menu) return;

    const cerrar = () => {
      menu.classList.remove('is-open');
      boton.setAttribute('aria-expanded', 'false');
    };

    boton.addEventListener('click', () => {
      const abierto = menu.classList.toggle('is-open');
      boton.setAttribute('aria-expanded', String(abierto));
    });

    $$('a', menu).forEach((a) => a.addEventListener('click', cerrar));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') cerrar();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) cerrar();
    });
  }

  /* ---------- 3. Sombra del header al hacer scroll ---------- */
  function headerScroll() {
    const header = $('.site-header');
    if (!header) return;
    const actualizar = () => header.classList.toggle('is-stuck', window.scrollY > 8);
    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
  }

  /* ---------- 4. Aparición progresiva de secciones ---------- */
  function revelarAlHacerScroll() {
    const elementos = $$('.reveal');
    const sinAnimacion =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window);

    if (sinAnimacion) {
      elementos.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('is-visible');
        observador.unobserve(entrada.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });

    elementos.forEach((el) => observador.observe(el));
  }

  /* ---------- 5. Formulario: validación y envío ---------- */
  function formularioDeContacto() {
    const form = $('#contactForm');
    if (!form) return;

    const estado = $('#formStatus');
    const mensajeInicial = estado ? estado.textContent : '';

    const mostrarError = (campo, visible) => {
      const aviso = $('[data-error-for="' + campo.id + '"]', form);
      if (aviso) aviso.hidden = !visible;
      if (visible) campo.setAttribute('aria-invalid', 'true');
      else campo.removeAttribute('aria-invalid');
    };

    const validar = () => {
      const campos = [$('#nombre'), $('#telefono'), $('#email'), $('#mensaje'), $('#consent')];
      let primerFallo = null;

      campos.forEach((campo) => {
        if (!campo) return;
        let ok = true;

        if (campo.id === 'consent') {
          ok = campo.checked;
        } else if (campo.id === 'email') {
          // El correo es opcional; si viene, debe tener formato válido.
          ok = campo.value.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(campo.value.trim());
        } else if (campo.required) {
          ok = campo.value.trim().length > 1;
        }

        mostrarError(campo, !ok);
        if (!ok && !primerFallo) primerFallo = campo;
      });

      if (primerFallo) {
        primerFallo.focus();
        if (estado) {
          estado.textContent = 'Revisa los campos marcados para poder enviar tu consulta.';
          estado.className = 'form-note is-error';
        }
        return false;
      }
      return true;
    };

    const datos = () => ({
      nombre:      $('#nombre').value.trim(),
      telefono:    $('#telefono').value.trim(),
      email:       $('#email').value.trim() || 'No indicado',
      materia:     $('#materia').value,
      preferencia: $('#preferencia').value,
      mensaje:     $('#mensaje').value.trim()
    });

    const cuerpoDelMensaje = (d) => [
      'Solicitud de reunión desde el sitio web',
      '',
      'Nombre: ' + d.nombre,
      'Teléfono / WhatsApp: ' + d.telefono,
      'Correo: ' + d.email,
      'Materia: ' + d.materia,
      'Prefiere contacto: ' + d.preferencia,
      '',
      'Descripción del caso:',
      d.mensaje
    ].join('\n');

    const confirmar = (canal) => {
      if (!estado) return;
      estado.textContent = 'Abrimos ' + canal + ' con tu mensaje listo. Solo falta que presiones enviar.';
      estado.className = 'form-note is-ok';
      window.setTimeout(() => {
        estado.textContent = mensajeInicial;
        estado.className = 'form-note';
      }, 9000);
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validar()) return;
      const d = datos();
      window.location.href = enlaceCorreo(
        'Solicitud de reunión — ' + d.materia + ' — ' + d.nombre,
        cuerpoDelMensaje(d)
      );
      confirmar('tu correo');
    });

    const botonWa = $('#sendWhatsApp');
    if (botonWa) {
      botonWa.addEventListener('click', () => {
        if (!validar()) return;
        window.open(enlaceWhatsApp(cuerpoDelMensaje(datos())), '_blank', 'noopener');
        confirmar('WhatsApp');
      });
    }

    // Al corregir un campo, se oculta su mensaje de error.
    $$('input, select, textarea', form).forEach((campo) => {
      campo.addEventListener('input', () => mostrarError(campo, false));
      campo.addEventListener('change', () => mostrarError(campo, false));
    });
  }

  /* ---------- 6. Año del footer ---------- */
  function anioActual() {
    const el = $('#year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------- Arranque ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    pintarDatosDeContacto();
    menuMovil();
    headerScroll();
    revelarAlHacerScroll();
    formularioDeContacto();
    anioActual();
  });
})();
