# Grupo Defensa Central — Landing Page

Landing page de un solo archivo para un estudio jurídico especializado en **defensa penal,
accidentes de tránsito y asesoría ante fraudes y estafas**.

El objetivo del sitio es uno solo: que la persona agende una reunión, por **correo** o por
**WhatsApp**.

---

## ⚠️ Antes de publicar: cambia los datos de contacto

Los datos de contacto que vienen en el sitio son **de ejemplo**. Ábrelos en
[`script.js`](script.js) — están todos juntos al inicio del archivo, en el bloque `CONTACTO`:

```js
const CONTACTO = {
  email: 'contacto@grupodefensacentral.cl',   // ← tu correo real
  whatsapp: '56900000000',                    // ← tu WhatsApp, solo números
  telefonoVisible: '+56 9 0000 0000',         // ← cómo se ve en pantalla
  direccion: 'Av. Principal 1234, oficina 501',
  saludoWhatsApp: '...',                      // mensaje inicial de WhatsApp
  asuntoCorreo: '...'                         // asunto del correo
};
```

### Cómo se escribe el número de WhatsApp

Va **solo con números**: código de país + número, sin `+`, sin espacios ni guiones.

| País | Número local | Se escribe |
|------|--------------|------------|
| Chile | 9 1234 5678 | `56912345678` |
| Colombia | 300 123 4567 | `573001234567` |
| Perú | 987 654 321 | `51987654321` |
| México | 55 1234 5678 | `525512345678` |

Cambiando ese bloque se actualizan **todos** los botones, enlaces y textos del sitio a la vez:
el botón flotante, los del hero, el panel de contacto, el pie de página y el formulario.

### Otros datos que conviene revisar

- **Cifras de la barra de confianza** (`+15 años`, `+900 casos`, etc.) en `index.html`,
  sección `<!-- BARRA DE CONFIANZA -->`. Ajústalas a la realidad del estudio.
- **Horario de atención** y **dirección**, en la sección `<!-- AGENDAR -->` y en el pie.
- **Textos de "El estudio"**, para que reflejen la historia real del equipo.

---

## Cómo verlo

Basta con abrir `index.html` en el navegador. Para verlo como se verá publicado:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## Cómo publicarlo (GitHub Pages)

Se publica directamente desde la rama, sin compilar ni instalar nada.

1. Entra a **Settings → Pages** del repositorio.
2. En *Source*, elige **Deploy from a branch**.
3. En *Branch*, selecciona `claude/grupo-defensa-central-landing-2d9m8t` y la carpeta
   **`/ (root)`**. Presiona **Save**.
4. Espera un par de minutos. El sitio queda en:

   **https://fabiotrujillou-maker.github.io/Mi-primera-landing-page/**

Desde ahí, cada vez que se suba un cambio a esa rama, el sitio se actualiza solo.

> El archivo `.nojekyll` está para que GitHub publique los archivos tal cual, sin pasarlos
> por su procesador de plantillas.

---

## Cómo funciona el agendamiento

No hay servidor ni base de datos, así que **nada se guarda en el sitio**. El formulario arma
el mensaje y lo entrega al canal que la persona elija:

- **Enviar por correo** → abre la aplicación de correo del visitante con el asunto y el
  cuerpo ya redactados, dirigido a `CONTACTO.email`.
- **Enviar por WhatsApp** → abre WhatsApp (web o app) con el mismo mensaje ya escrito,
  dirigido a `CONTACTO.whatsapp`.

En ambos casos la persona solo tiene que presionar "enviar". Antes de abrir el canal se
validan los campos obligatorios (nombre, teléfono, descripción y autorización de contacto).

> Si más adelante quieres que las solicitudes lleguen solas a tu correo sin depender de la
> app del visitante, se puede conectar un servicio de formularios (Formspree, Getform,
> Basin) cambiando solo el `submit` del formulario.

---

## Estructura

```
.
├── index.html          Todo el contenido de la página
├── styles.css          Estilos (paleta, tipografía, responsive, impresión)
├── script.js           Datos de contacto + menú, validación y envío
└── assets/img/
    ├── logo.svg               Balanza del logotipo / favicon
    ├── hero-justicia.svg      Ilustración principal
    ├── accidente-transito.svg Accidentes de tránsito
    ├── fraude.svg             Fraudes y estafas
    └── defensa-penal.svg      Defensa penal general
```

Las ilustraciones son **SVG propios**, hechos a medida para este sitio: no dependen de bancos
de imágenes, no tienen problemas de licencia, pesan muy poco y se ven nítidos en cualquier
pantalla. Para cambiarles el color, edita los valores `#12233a` (azul) y `#b8935a` (dorado)
dentro de cada archivo.

## Detalles incluidos

- Diseño responsive (escritorio, tablet y móvil) con menú desplegable.
- Navegación por anclas, botón flotante de WhatsApp y aparición progresiva de secciones.
- Accesibilidad: enlace para saltar al contenido, foco visible, etiquetas en los campos,
  textos alternativos en las imágenes y respeto por `prefers-reduced-motion`.
- Etiquetas para buscadores y para compartir en redes (title, description, Open Graph).
- Hoja de estilos de impresión.

## Paleta

| Uso | Color |
|-----|-------|
| Azul jurídico | `#12233a` |
| Azul profundo (fondos oscuros) | `#0b1626` |
| Dorado (acento) | `#b8935a` |
| Verde WhatsApp | `#1f9d5a` |
| Texto secundario | `#5d6b7d` |

---

## Aviso

Los textos de la página son informativos y no constituyen asesoría legal. Antes de publicar,
revisa que las afirmaciones sobre el estudio (años de experiencia, cantidad de casos,
disponibilidad, gratuidad de la primera reunión) correspondan a lo que efectivamente ofreces,
y verifica las exigencias de publicidad profesional del colegio de abogados de tu país.
