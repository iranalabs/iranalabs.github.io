import ar from "./messages/ar.mjs";
import id from "./messages/id.mjs";
import tr from "./messages/tr.mjs";
import { translations } from "./translations/index.mjs";
import { gamesMessages } from "./translations/games.mjs";

export const messages = {
  en: {
    meta: {
      home: {
        title: "iRana Labs - Thoughtful apps for everyday life",
        description:
          "Apps by iRana Labs: watch IP cameras with iRana Cams, turn a spare iPhone into a camera with Lens, control a Mac with Desk and take passport photos with ID Photo.",
      },
      apps: {
        title: "Apps | iRana Labs",
        description: "Explore apps from iRana Labs, including iRana Cams for watching ONVIF and RTSP cameras on iPhone, iPad, Mac and Apple TV.",
      },
      about: {
        title: "About iRana Labs",
        description:
          "Learn about iRana Labs, the independent app studio behind iRana Cams, what we care about when building apps, and how to contact us.",
      },
      cams: {
        title: "iRana Cams - IP Camera Viewer | iRana Labs",
        description:
          "View ONVIF and RTSP cameras on iPhone, iPad, Mac, and Apple TV. Use PTZ and dashboards, save captures, create password-protected backups, and add widgets.",
      },
      privacy: {
        title: "Privacy Policy - iRana Cams | iRana Labs",
        description: "How iRana Cams by iRana Labs handles your data: camera details, passwords, snapshots, recordings, iCloud sync and your choices.",
      },
      support: {
        title: "Support - iRana Cams | iRana Labs",
        description: "Get help with iRana Cams: fix camera connection, ONVIF and RTSP playback and settings problems, and find out how to contact support.",
      },
      lens: {
        title: "iRana Lens - A local camera for iRana Cams | iRana Labs",
        description:
          "Turn a spare iPhone or iPad into a local-network camera with iRana Lens. Add it to iRana Cams with a 6-digit code and start watching.",
      },
      sitePrivacy: {
        title: "Website Privacy Policy | iRana Labs",
        description:
          "How the iranalabs.com website handles visitor data, including optional Google Analytics cookies and how to change your choice.",
      },
      lensPrivacy: {
        title: "Privacy Policy - iRana Lens | iRana Labs",
        description: "How iRana Lens by iRana Labs handles your data: camera video, optional audio, the streaming password and your local network.",
      },
      lensSupport: {
        title: "Support - iRana Lens | iRana Labs",
        description: "Set up iRana Lens and fix common problems: pairing with iRana Cams, connecting other ONVIF or RTSP apps, and how to contact support.",
      },
      desk: {
        title: "iRana Desk - Remote Desktop | iRana Labs",
        description:
          "Control your Mac from iPhone or iPad with iRana Desk, at home or through Tailscale. Also works with Linux and Windows VNC servers. No account, no relay server.",
      },
      deskPrivacy: {
        title: "Privacy Policy - iRana Desk | iRana Labs",
        description: "How iRana Desk by iRana Labs handles your data: saved computers, passwords, screen pictures, the clipboard, your local network and optional usage analytics.",
      },
      deskSupport: {
        title: "Support - iRana Desk | iRana Labs",
        description: "Set up iRana Desk: turn on Screen Sharing on your Mac, connect from anywhere with Tailscale, use Linux, Windows and other VNC servers, and contact support.",
      },
      quotePrivacy: {
        title: "Privacy Policy - iRana Quote | iRana Labs",
        description: "How iRana Quote by iRana Labs handles your data: clients, invoices and estimates, contacts, photos, backups and optional usage analytics.",
      },
      idphoto: {
        title: "iRana ID Photo - Passport & Visa Photos | iRana Labs",
        description:
          "Make passport, visa and ID photos on iPhone or iPad. iRana ID Photo checks your photo, crops it to the right size and lays it out for printing. No account.",
      },
      idphotoSupport: {
        title: "Support - iRana ID Photo | iRana Labs",
        description: "Get help with iRana ID Photo: your first passport, visa or ID photo, what the checks mean, edited photos, printing at the right size and finding your photos.",
      },
      idphotoPrivacy: {
        title: "Privacy Policy - iRana ID Photo | iRana Labs",
        description: "How iRana ID Photo by iRana Labs handles your data: photos that stay on your device, camera, Google ML Kit and anonymous usage data.",
      },
      goodFirst: {
        title: "Good First - Earn Your Screen Time | iRana Labs",
        description: "Good First keeps the apps you choose locked until you earn time for them by walking, studying, reading or doing something of your own.",
      },
      goodFirstPrivacy: {
        title: "Privacy Policy - Good First | iRana Labs",
        description: "How Good First by iRana Labs handles your data: steps, workouts, minutes and locked apps stay on your device, and anonymous usage data can be turned off. No account.",
      },
      goodFirstSupport: {
        title: "Support - Good First | iRana Labs",
        description: "Get help with Good First: locking apps, earning minutes, the emergency unlock, missing steps, Apple Health and removing the app.",
      },
      humnest: {
        title: "Humnest - Baby White Noise and Sleep Sounds | iRana Labs",
        description: "White, pink and brown noise, fan, shush and heartbeat for babies and grown-ups on iPhone and iPad, with mixes and a sleep timer.",
      },
      humnestPrivacy: {
        title: "Privacy Policy - Humnest | iRana Labs",
        description: "How Humnest by iRana Labs handles your data: mixes and settings stay on your device, and anonymous usage data can be turned off. No account, no ads, no microphone.",
      },
      humnestSupport: {
        title: "Support - Humnest | iRana Labs",
        description: "Get help with Humnest: playing and mixing sounds, the sleep timer, saved mixes, favorites and playing with the screen locked.",
      },
      solarPeek: {
        title: "Solar Peek - Live Solar Inverter Monitor | iRana Labs",
        description: "See your solar, battery, grid and home power live on iPhone. Solar Peek reads your hybrid inverter over your own Wi-Fi, only reads, and needs no account.",
      },
      solarPeekPrivacy: {
        title: "Privacy Policy - Solar Peek | iRana Labs",
        description: "How Solar Peek by iRana Labs handles your data: your readings and inverter details stay on your iPhone, and anonymous usage data can be turned off. No account.",
      },
      solarPeekSupport: {
        title: "Support - Solar Peek | iRana Labs",
        description: "Get help with Solar Peek: finding your solar inverter on Wi-Fi, inverters that work, an inverter that is not answering and use away from home.",
      },
      guides: {
        title: "Guides | iRana Labs",
        description: "Step-by-step guides from iRana Labs: use an old iPhone as a security camera, and take a passport photo at home.",
      },
      guideOldIphoneCamera: {
        title: "How to Use an Old iPhone as a Security Camera | iRana Labs",
        description: "Turn an old iPhone into a home camera over Wi-Fi, free and without an account. Which models work, how to set it up, and what it can’t do.",
      },
      guidePassportPhoto: {
        title: "How to Take a Passport Photo at Home with iPhone | iRana Labs",
        description: "Take a passport photo at home with your iPhone: light, distance and background, the US, UK, Canada and Australia rules, and which edits to avoid.",
      },
      quoteSupport: {
        title: "Support - iRana Quote | iRana Labs",
        description: "Get help with iRana Quote: your first invoice, turning estimates into invoices, part payments, numbering, backups and moving to a new phone.",
      },
    },
    ui: {
      skipToContent: "Skip to content",
      navigationLabel: "Main navigation",
      home: "Home",
      apps: "Apps",
      about: "About",
      contact: "Contact",
      languagePickerLabel: "Choose website language",
      toggleDarkMode: "Toggle dark mode",
      socialImageAlt: "iRana Labs: Good ideas, made useful. The iRana Cams, iRana Lens and iRana Desk apps on iPhone.",
      allApps: "All apps",
      contactUs: "Contact",
      consentLabel: "Cookie consent",
      consentText:
        "We use Google Analytics cookies to learn how people use this site. They are set only if you accept.",
      consentAccept: "Accept",
      consentDecline: "Decline",
      privacy: "Privacy",
      cookieSettings: "Cookie settings",
    },
    home: {
      eyebrow: "An app studio",
      heroHeading: ["Good ideas,", "made useful."],
      lead:
        "iRana Labs is the home for focused apps built to make everyday tasks feel a little simpler.",
      exploreApps: "Explore our apps",
      sayHello: "Say hello",
      featureEyebrow: "Made at iRana Labs",
      featureHeading: "Useful tools, built with care.",
      featureDescription:
        "One studio, a growing collection of apps, and a focus on doing each job clearly.",
      appKicker: "iPhone, iPad, Mac and Apple TV",
      appDescription:
        "Bring compatible ONVIF and RTSP cameras into one place. Watch live video, arrange camera dashboards, and use PTZ controls when supported. Back up your setup, add widgets, choose from six app languages, or explore Demo Mode without a camera.",
      appFeatures: [
        "Live camera views",
        "Multi-camera dashboards",
        "PTZ on supported cameras",
        "Password-protected backups",
        "Camera and dashboard widgets",
        "Six app languages",
      ],
      exploreProduct: "Explore iRana Cams",
      studioEyebrow: "The studio",
      studioHeading: ["Small by design.", "Open to what comes next."],
      studioDescription:
        "iRana Labs brings our apps together under one roof. We start with practical problems, then shape each product around the people who use it.",
      aboutLink: "More about iRana Labs",
      questionTitle: "Have a question or an idea?",
      questionLead: "Reach us at {email}.",
    },
    apps: {
      eyebrow: "The iRana Labs collection",
      heading: "Apps for the things you do every day.",
      lead: "Focused products, each made to solve a clear problem.",
      cardKicker: "iPhone, iPad, Mac and Apple TV",
      cardTitle: "iRana Cams",
      cardDescription:
        "View compatible ONVIF and RTSP cameras, build dashboards, control supported PTZ cameras, create password-protected backups, and open saved cameras or dashboards from widgets.",
      cardMeta: "IP camera viewer",
    },
    about: {
      eyebrow: "About the studio",
      heading: "A home for useful apps.",
      lead: "iRana Labs is an app studio creating focused software for everyday life.",
      studioHeading: "One studio, many ideas",
      studioDescription:
        "iRana Labs is the umbrella for the products we make. Each app has its own purpose and identity, with a shared commitment to clear experiences and practical details.",
      firstAppHeading: "Starting with iRana Cams",
      firstAppDescription:
        "Our first app, iRana Cams, helps people view compatible ONVIF and RTSP cameras from iPhone, iPad, Mac, and Apple TV. It includes live views, multi-camera dashboards, and controls for cameras that support them.",
      productLink: "Explore iRana Cams",
      contactHeading: "Get in touch",
      contactDescription:
        "For questions about an app or iRana Labs, email {email}.",
    },
    cams: {
      socialImageAlt: "iRana Cams: Your cameras, in one place. The camera list and a dashboard on iPhone.",
      eyebrow: "iPhone, iPad, Mac and Apple TV camera viewer",
      title: ["Your cameras,", "in one place."],
      lead:
        "iRana Cams connects to compatible ONVIF cameras and RTSP streams. Watch live video, organize views into dashboards, and use PTZ controls when your camera supports them. On iPhone, iPad and Mac, capture snapshots, record video, and save captures in the app or Photos. Optional iCloud sync can share your setup across your devices; snapshot sync is a separate opt-in.",
      downloadBadgeAlt: "Download on the App Store",
      appIconAlt: "iRana Cams app icon",
      supportLink: "Get support",
      privacyLink: "Read the privacy policy",
      appDetailsLabel: "App details",
      platformTabsLabel: "Choose screenshot platform",
      pills: ["iOS/iPadOS 17+ · tvOS 18+ · macOS 14+", "iPhone, iPad, Mac and Apple TV", "Built-in Demo Mode", "Free to download"],
      platforms: {
        iphone: {
          eyebrow: "On iPhone",
          heading: "Your cameras on iPhone.",
          lead:
            "iRana Cams adapts to the device you’re using. These captures use built-in Demo Mode; camera names and sample feeds are simulated.",
          captions: [
            "Keep saved cameras together.",
            "Arrange views in a dashboard.",
            "Open a camera and use supported controls.",
            "Pause, save snapshots, record video, and mute audio.",
            "Pan, tilt, zoom, return home, and use presets.",
          ],
        },
        ipad: {
          eyebrow: "A larger canvas",
          heading: "More room for your cameras on iPad.",
          lead: "Browse cameras, dashboards, and live views in a larger layout.",
          captions: [
            "Camera list on iPad.",
            "Multi-camera dashboard on iPad.",
            "Live view on iPad.",
            "Pause, save snapshots, record video, and mute audio.",
            "Pan, tilt, zoom, return home, and use presets.",
          ],
        },
        mac: {
          eyebrow: "A familiar workspace on Mac",
          heading: "Your cameras, at home on Mac.",
          lead:
            "View live streams, arrange dashboards, and use supported camera controls from your Mac.",
          captions: [
            "See every camera and its status at a glance.",
            "Arrange multiple cameras in a dashboard.",
            "Open a camera in the Mac app.",
            "Pause, save snapshots, record video, and mute audio.",
            "Pan, tilt, zoom, return home, and use presets.",
          ],
        },
        tvos: {
          eyebrow: "On Apple TV",
          heading: "Your cameras, on the big screen.",
          lead:
            "Bring four camera feeds together, switch between views, and use compatible PTZ controls from Apple TV.",
          captions: [
            "See your cameras at a glance.",
            "Choose a saved dashboard.",
            "Watch four live camera feeds at once.",
            "Control playback and switch cameras.",
            "Pan, tilt, zoom, and use PTZ presets.",
          ],
        },
      },
      screenNames: [
        "camera list",
        "dashboard",
        "live view",
        "live-view controls",
        "PTZ controls",
      ],
      screenshotAltTemplate:
        "{device} screenshot of the {screen} in iRana Cams Demo Mode.",
      featuresEyebrow: "What it does",
      featuresHeading: "More than a live view.",
      features: [
        {
          title: "Quick live controls",
          text:
            "Play or pause a stream, mute audio, and open the view full screen. On iPhone, iPad and Mac, also save a snapshot and start or stop recording.",
        },
        {
          title: "Save what matters",
          text:
            "On iPhone, iPad and Mac, snapshots and MP4 recordings are kept in the app. Choose App & Photos for new captures, or save an individual capture to Photos later.",
        },
        {
          title: "Control supported cameras",
          text:
            "Use directional movement, zoom, saved presets, and the home position when an ONVIF camera reports a compatible PTZ profile.",
        },
        {
          title: "Organize your cameras",
          text:
            "Discover compatible ONVIF cameras or add an RTSP stream, then group saved cameras into dashboards with up to four streams on Apple TV or up to nine on other supported devices, depending on device and network capacity.",
        },
        {
          title: "Sync your setup across devices",
          text:
            "Sync with iCloud keeps camera configuration, dashboards, and supported settings in step across your devices, through your private iCloud database. The switch is on in the setup screen; you can turn it off there before anything syncs, or later in Settings.",
        },
        {
          title: "Choose whether snapshots sync",
          text:
            "To make in-app captures available on your other devices, keep Sync with iCloud on, then separately turn on Upload snapshots or Upload recordings. Both are off by default.",
        },
        {
          title: "Back up and transfer your setup",
          text:
            "Export selected cameras, dashboards, or both in a `.iranacams` file and import it on another device. Password protection is on by default; unencrypted export is available with a warning. Keep your passphrase safe because it cannot be recovered.",
        },
        {
          title: "Camera and dashboard widgets",
          text:
            "On iPhone, iPad and Mac, add camera widgets for cached frames and status, or dashboard widgets as shortcuts to saved layouts. Tap to open an item in iRana Cams. Widgets do not show live video, and system-managed refresh timing means previews can be stale.",
        },
        {
          title: "Use iRana Cams in your language",
          text:
            "iRana Cams and its widgets support English, Spanish (Latin America), Brazilian Portuguese, German, French, and Japanese. The app follows your device language by default; choose another supported language in Settings, and widgets use the same choice.",
        },
      ],
      setupEyebrow: "Setup guide",
      setupHeading: "Set up your camera in three steps.",
      setupLead:
        "Watch the English video or follow these steps to add an ONVIF/RTSP camera and open its live view.",
      setupSteps: [
        {
          title: "Enable ONVIF or RTSP",
          text:
            "In your camera manufacturer’s app, enable ONVIF or RTSP and set the camera’s username and password.",
        },
        {
          title: "Add the camera in iRana Cams",
          text:
            "Discover it on your local network or enter its address manually, then add the camera credentials.",
        },
        {
          title: "Open the live view",
          text: "Select the saved camera to start viewing its stream.",
        },
      ],
      setupVideoTitle: "iRana Cams camera setup guide (English video)",
      setupVideoLink: "Open on YouTube",
      setupIpTitle: "Optional: reserve the camera’s IP address",
      setupIpText:
        "A DHCP reservation helps keep the camera at the same local address so your saved setup continues to work. If the IP address changes, update the camera address in iRana Cams and test the connection again.",
      privacyHeading: "Your camera video stays between your device and camera.",
      privacyText:
        "iRana Cams does not use a developer-operated video relay. Camera passwords stay in Apple Keychain; syncing them requires iCloud Keychain on each device. Uploading in-app snapshots and recordings to your private iCloud storage is a separate opt-in for each.",
      privacyCalloutLink: "Read how iRana Cams handles data",
    },
    notFound: {
      eyebrow: "404 - Not found",
      heading: "This page isn’t here.",
      lead: "Try the apps page or return to iRana Labs.",
      homeLink: "Back to home",
    },
  },
  "es-419": {
    meta: {
      home: {
        title: "iRana Labs - Aplicaciones útiles para la vida diaria",
        description:
          "Apps de iRana Labs: mira cámaras IP con iRana Cams, usa un iPhone libre como cámara con Lens, controla tu Mac con Desk y toma fotos de pasaporte con ID Photo.",
      },
      apps: {
        title: "Aplicaciones | iRana Labs",
        description: "Explora las aplicaciones de iRana Labs, como iRana Cams, para ver cámaras ONVIF y RTSP en iPhone, iPad, Mac y Apple TV.",
      },
      about: {
        title: "Acerca de iRana Labs",
        description:
          "Conoce iRana Labs, el estudio detrás de iRana Cams: qué nos importa al crear aplicaciones y cómo ponerte en contacto con nosotros.",
      },
      cams: {
        title: "iRana Cams - Visor de cámaras IP | iRana Labs",
        description:
          "Ve cámaras ONVIF y RTSP en iPhone, iPad, Mac y Apple TV. Usa PTZ y paneles, guarda capturas, crea respaldos protegidos con contraseña y agrega widgets.",
      },
    },
    ui: {
      skipToContent: "Saltar al contenido",
      navigationLabel: "Navegación principal",
      home: "Inicio",
      apps: "Aplicaciones",
      about: "Acerca de",
      contact: "Contacto",
      languagePickerLabel: "Elegir el idioma del sitio web",
      toggleDarkMode: "Cambiar el modo oscuro",
      socialImageAlt: "iRana Labs: Good ideas, made useful. Las apps iRana Cams, iRana Lens e iRana Desk en iPhone.",
      allApps: "Todas las aplicaciones",
      contactUs: "Contacto",
      consentLabel: "Consentimiento de cookies",
      consentText:
        "Usamos cookies de Google Analytics para saber cómo se usa este sitio. Solo se activan si las aceptas.",
      consentAccept: "Aceptar",
      consentDecline: "Rechazar",
      privacy: "Privacidad",
      cookieSettings: "Configuración de cookies",
    },
    home: {
      eyebrow: "Un estudio de aplicaciones",
      heroHeading: ["Buenas ideas,", "hechas útiles."],
      lead:
        "iRana Labs es el hogar de aplicaciones enfocadas en hacer un poco más sencillas las tareas de todos los días.",
      exploreApps: "Explora nuestras aplicaciones",
      sayHello: "Saluda",
      featureEyebrow: "Hechas en iRana Labs",
      featureHeading: "Herramientas útiles, hechas con cuidado.",
      featureDescription:
        "Un estudio, una colección de aplicaciones en crecimiento y el compromiso de resolver cada tarea con claridad.",
      appKicker: "iPhone, iPad, Mac y Apple TV",
      appDescription:
        "Reúne cámaras ONVIF y RTSP compatibles en un solo lugar. Mira video en vivo, organiza cámaras en paneles y usa controles PTZ cuando sean compatibles. Respalda tu configuración, agrega widgets, elige entre seis idiomas o prueba el modo de demostración sin una cámara.",
      appFeatures: [
        "Vista en vivo de cámaras",
        "Paneles multicámara",
        "PTZ en cámaras compatibles",
        "Copias protegidas con contraseña",
        "Widgets de cámaras y paneles",
        "App en seis idiomas",
      ],
      exploreProduct: "Explora iRana Cams",
      studioEyebrow: "El estudio",
      studioHeading: ["Pequeño por diseño.", "Abierto a lo que sigue."],
      studioDescription:
        "iRana Labs reúne nuestras aplicaciones bajo un mismo techo. Partimos de problemas prácticos y damos forma a cada producto pensando en quienes lo usan.",
      aboutLink: "Más sobre iRana Labs",
      questionTitle: "¿Tienes una pregunta o una idea?",
      questionLead: "Escríbenos a {email}.",
    },
    apps: {
      eyebrow: "La colección de iRana Labs",
      heading: "Aplicaciones para lo que haces todos los días.",
      lead: "Productos enfocados, cada uno creado para resolver un problema claro.",
      cardKicker: "iPhone, iPad, Mac y Apple TV",
      cardTitle: "iRana Cams",
      cardDescription:
        "Ve cámaras ONVIF y RTSP compatibles, crea paneles, controla cámaras PTZ compatibles, exporta respaldos protegidos con contraseña y abre cámaras o paneles guardados desde widgets.",
      cardMeta: "Visor de cámaras IP",
    },
    about: {
      eyebrow: "Acerca del estudio",
      heading: "Un hogar para aplicaciones útiles.",
      lead:
        "iRana Labs es un estudio de aplicaciones que crea software enfocado para la vida diaria.",
      studioHeading: "Un estudio, muchas ideas",
      studioDescription:
        "iRana Labs es el espacio común de nuestros productos. Cada aplicación tiene su propio propósito e identidad, con el compromiso compartido de ofrecer experiencias claras y cuidar los detalles prácticos.",
      firstAppHeading: "Empezamos con iRana Cams",
      firstAppDescription:
        "Nuestra primera aplicación, iRana Cams, ayuda a ver cámaras ONVIF y RTSP compatibles desde iPhone, iPad, Mac y Apple TV. Incluye vistas en vivo, paneles multicámara y controles para las cámaras compatibles.",
      productLink: "Explora iRana Cams",
      contactHeading: "Ponte en contacto",
      contactDescription:
        "Si tienes preguntas sobre una aplicación o iRana Labs, escríbenos a {email}.",
    },
    cams: {
      socialImageAlt: "iRana Cams: Your cameras, in one place. La lista de cámaras y un panel en iPhone.",
      eyebrow: "Visor de cámaras para iPhone, iPad, Mac y Apple TV",
      title: ["Tus cámaras,", "en un solo lugar."],
      lead:
        "iRana Cams se conecta a cámaras ONVIF compatibles y a flujos RTSP. Mira video en vivo, organiza cámaras en paneles y usa controles PTZ cuando sean compatibles. En iPhone, iPad y Mac, captura imágenes, graba video y guarda las capturas en la app o en Fotos. La sincronización opcional con iCloud puede compartir tu configuración entre tus dispositivos; subir capturas requiere activarla por separado.",
      downloadBadgeAlt: "Descárgalo en el App Store",
      appIconAlt: "Ícono de la app iRana Cams",
      supportLink: "Obtener ayuda",
      privacyLink: "Leer la política de privacidad",
      appDetailsLabel: "Detalles de la aplicación",
      platformTabsLabel: "Elegir plataforma de capturas",
      pills: ["iOS/iPadOS 17+ · tvOS 18+ · macOS 14+", "iPhone, iPad, Mac y Apple TV", "Modo de demostración integrado", "Descarga gratuita"],
      platforms: {
        iphone: {
          eyebrow: "En iPhone",
          heading: "Tus cámaras en el iPhone.",
          lead:
            "iRana Cams se adapta al dispositivo que usas. Estas imágenes se capturaron en el modo de demostración integrado; los nombres de cámaras y las transmisiones de ejemplo son simulados.",
          captions: [
            "Mantén juntas tus cámaras guardadas.",
            "Organiza las vistas en un panel.",
            "Abre una cámara y usa los controles compatibles.",
            "Pausa, guarda capturas, graba video y silencia el audio.",
            "Gira, inclina, acerca, vuelve a la posición inicial y usa preajustes.",
          ],
        },
        ipad: {
          eyebrow: "Más espacio",
          heading: "Más espacio para tus cámaras en iPad.",
          lead: "Explora cámaras, paneles y vistas en vivo en una pantalla más amplia.",
          captions: [
            "Lista de cámaras en iPad.",
            "Panel multicámara en iPad.",
            "Vista en vivo en iPad.",
            "Pausa, guarda capturas, graba video y silencia el audio.",
            "Gira, inclina, acerca, vuelve a la posición inicial y usa preajustes.",
          ],
        },
        mac: {
          eyebrow: "Un espacio familiar en Mac",
          heading: "Tus cámaras, también en Mac.",
          lead:
            "Mira transmisiones en vivo, organiza paneles y usa los controles compatibles desde tu Mac.",
          captions: [
            "Consulta todas las cámaras y su estado de un vistazo.",
            "Organiza varias cámaras en un panel.",
            "Abre una cámara en la app para Mac.",
            "Pausa, guarda capturas, graba video y silencia el audio.",
            "Gira, inclina, acerca, vuelve a la posición inicial y usa preajustes.",
          ],
        },
        tvos: {
          eyebrow: "En Apple TV",
          heading: "Tus cámaras en pantalla grande.",
          lead:
            "Reúne hasta cuatro transmisiones en vivo, cambia de cámara y usa controles PTZ compatibles desde Apple TV.",
          captions: [
            "Consulta tus cámaras de un vistazo.",
            "Elige un panel guardado.",
            "Cuatro transmisiones en vivo a la vez.",
            "Controla la reproducción y cambia de cámara.",
            "Gira, inclina, acerca y usa preajustes PTZ.",
          ],
        },
      },
      screenNames: [
        "lista de cámaras",
        "panel",
        "vista en vivo",
        "controles de la vista en vivo",
        "controles PTZ",
      ],
      screenshotAltTemplate:
        "Captura de pantalla de iRana Cams en {device}, en modo de demostración: {screen}.",
      featuresEyebrow: "Funciones",
      featuresHeading: "Mucho más que una vista en vivo.",
      features: [
        {
          title: "Controles rápidos en vivo",
          text:
            "Reproduce o pausa una transmisión, silencia el audio y abre la vista en pantalla completa. En iPhone, iPad y Mac, también guarda una captura e inicia o detén una grabación.",
        },
        {
          title: "Guarda lo importante",
          text:
            "En iPhone, iPad y Mac, las capturas y grabaciones MP4 se guardan en la app. Elige App y Fotos para las nuevas capturas o guarda cada una en Fotos más adelante.",
        },
        {
          title: "Controla cámaras compatibles",
          text:
            "Usa los controles de dirección, zoom, preajustes guardados y posición inicial cuando una cámara ONVIF indique un perfil PTZ compatible.",
        },
        {
          title: "Organiza tus cámaras",
          text:
            "Busca cámaras ONVIF compatibles o añade un flujo RTSP y agrúpalas en paneles con hasta cuatro transmisiones en Apple TV o nueve en otros dispositivos compatibles, según la capacidad del dispositivo y la red.",
        },
        {
          title: "Sincroniza tu configuración",
          text:
            "Sincronizar con iCloud mantiene iguales la configuración de cámaras, los paneles y los ajustes compatibles en tus dispositivos, mediante tu base de datos privada de iCloud. La opción viene activada en la pantalla de configuración inicial; puedes desactivarla ahí, antes de que se sincronice algo, o más tarde en Configuración.",
        },
        {
          title: "Elige si sincronizar capturas",
          text:
            "Para ver en otros dispositivos las capturas guardadas en la app, deja activada la opción Sincronizar con iCloud y, por separado, activa Cargar capturas o Cargar grabaciones. Ambas están desactivadas de forma predeterminada.",
        },
        {
          title: "Exporta e importa tu configuración",
          text:
            "Exporta las cámaras, los paneles o ambos en un archivo `.iranacams` e impórtalo en otro dispositivo. La protección con contraseña está activada de forma predeterminada; puedes exportar sin cifrar después de ver una advertencia. Guarda bien la frase de contraseña, ya que no se puede recuperar.",
        },
        {
          title: "Widgets de cámaras y paneles",
          text:
            "En iPhone, iPad y Mac, agrega widgets de cámara con fotogramas y estados en caché, o widgets de paneles como accesos directos a tus diseños guardados. Tócalos para abrir el elemento en iRana Cams. No muestran video en vivo y, como el sistema controla cuándo se actualizan, la vista previa podría estar desactualizada.",
        },
        {
          title: "Usa iRana Cams en tu idioma",
          text:
            "iRana Cams y sus widgets están disponibles en inglés, español de Latinoamérica, portugués de Brasil, alemán, francés y japonés. De forma predeterminada, la app usa el idioma del dispositivo; puedes elegir otro en Configuración y los widgets usan la misma selección.",
        },
      ],
      setupEyebrow: "Guía de configuración",
      setupHeading: "Configura tu cámara en tres pasos.",
      setupLead:
        "Mira el video en inglés o sigue estos pasos para añadir una cámara ONVIF/RTSP y abrir su vista en vivo.",
      setupSteps: [
        {
          title: "Activa ONVIF o RTSP",
          text:
            "En la app del fabricante de la cámara, activa ONVIF o RTSP y configura el usuario y la contraseña de la cámara.",
        },
        {
          title: "Agrega la cámara en iRana Cams",
          text:
            "Encuéntrala en tu red local o ingresa su dirección manualmente y agrega las credenciales de la cámara.",
        },
        {
          title: "Abre la vista en vivo",
          text: "Selecciona la cámara guardada para empezar a ver su transmisión.",
        },
      ],
      setupVideoTitle: "Guía de configuración de iRana Cams (video en inglés)",
      setupVideoLink: "Abrir en YouTube",
      setupIpTitle: "Opcional: reserva la dirección IP de la cámara",
      setupIpText:
        "Una reserva DHCP ayuda a que la cámara conserve la misma dirección local y la configuración guardada siga funcionando. Si cambia la dirección IP, actualízala en iRana Cams y vuelve a probar la conexión.",
      privacyHeading: "El video de tu cámara se queda entre tu dispositivo y la cámara.",
      privacyText:
        "iRana Cams no usa un servidor del desarrollador para retransmitir video. Las contraseñas de las cámaras se guardan en el llavero de Apple; sincronizarlas requiere Llavero de iCloud en cada dispositivo. Subir capturas y subir grabaciones a tu iCloud privado son dos opciones independientes que tú activas.",
      privacyCalloutLink: "Leer la política de privacidad",
    },
    notFound: {
      eyebrow: "404 - No se encontró la página",
      heading: "Esta página no está disponible.",
      lead: "Prueba la página de aplicaciones o vuelve a iRana Labs.",
      homeLink: "Volver al inicio",
    },
  },
  "pt-BR": {
    meta: {
      home: {
        title: "iRana Labs - Aplicativos úteis para o dia a dia",
        description:
          "Apps da iRana Labs: veja câmeras IP com o iRana Cams, use um iPhone parado como câmera com o Lens, controle o Mac com o Desk e tire fotos de passaporte com o ID Photo.",
      },
      apps: {
        title: "Aplicativos | iRana Labs",
        description: "Conheça os aplicativos da iRana Labs, como o iRana Cams, para ver câmeras ONVIF e RTSP no iPhone, iPad, Mac e Apple TV.",
      },
      about: {
        title: "Sobre a iRana Labs",
        description:
          "Conheça a iRana Labs, o estúdio por trás do iRana Cams: o que valorizamos ao criar aplicativos e como entrar em contato conosco.",
      },
      cams: {
        title: "iRana Cams - Visualizador de câmeras IP | iRana Labs",
        description:
          "Veja câmeras ONVIF e RTSP no iPhone, iPad, Mac e Apple TV. Use PTZ e painéis, salve capturas, crie backups protegidos por senha e adicione widgets.",
      },
    },
    ui: {
      skipToContent: "Pular para o conteúdo",
      navigationLabel: "Navegação principal",
      home: "Início",
      apps: "Aplicativos",
      about: "Sobre",
      contact: "Contato",
      languagePickerLabel: "Escolher o idioma do site",
      toggleDarkMode: "Alternar modo escuro",
      socialImageAlt: "iRana Labs: Good ideas, made useful. Os apps iRana Cams, iRana Lens e iRana Desk no iPhone.",
      allApps: "Todos os aplicativos",
      contactUs: "Contato",
      consentLabel: "Consentimento de cookies",
      consentText:
        "Usamos cookies do Google Analytics para entender como o site é usado. Eles só são ativados se você aceitar.",
      consentAccept: "Aceitar",
      consentDecline: "Recusar",
      privacy: "Privacidade",
      cookieSettings: "Configurações de cookies",
    },
    home: {
      eyebrow: "Um estúdio de aplicativos",
      heroHeading: ["Boas ideias,", "feitas para ajudar."],
      lead:
        "A iRana Labs reúne aplicativos focados em deixar as tarefas do dia a dia um pouco mais simples.",
      exploreApps: "Conheça nossos aplicativos",
      sayHello: "Fale com a gente",
      featureEyebrow: "Feito na iRana Labs",
      featureHeading: "Ferramentas úteis, feitas com cuidado.",
      featureDescription:
        "Um estúdio, uma coleção de aplicativos em crescimento e o compromisso de resolver cada tarefa com clareza.",
      appKicker: "iPhone, iPad, Mac e Apple TV",
      appDescription:
        "Reúna câmeras ONVIF e RTSP compatíveis em um só lugar. Assista a vídeos ao vivo, organize câmeras em painéis e use controles PTZ quando compatíveis. Faça backup da configuração, use widgets, escolha entre seis idiomas ou explore o modo de demonstração sem uma câmera.",
      appFeatures: [
        "Visualização ao vivo das câmeras",
        "Painéis com várias câmeras",
        "PTZ em câmeras compatíveis",
        "Backups protegidos por senha",
        "Widgets de câmeras e painéis",
        "App em seis idiomas",
      ],
      exploreProduct: "Conheça o iRana Cams",
      studioEyebrow: "O estúdio",
      studioHeading: ["Pequeno por escolha.", "Aberto ao que vem depois."],
      studioDescription:
        "A iRana Labs reúne nossos aplicativos. Começamos com problemas práticos e desenvolvemos cada produto pensando em quem o utiliza.",
      aboutLink: "Saiba mais sobre a iRana Labs",
      questionTitle: "Tem uma pergunta ou uma ideia?",
      questionLead: "Fale com a gente pelo e-mail {email}.",
    },
    apps: {
      eyebrow: "A coleção da iRana Labs",
      heading: "Aplicativos para o que você faz todos os dias.",
      lead: "Produtos focados, cada um feito para resolver um problema específico.",
      cardKicker: "iPhone, iPad, Mac e Apple TV",
      cardTitle: "iRana Cams",
      cardDescription:
        "Veja câmeras ONVIF e RTSP compatíveis, crie painéis, controle câmeras PTZ compatíveis, faça backups protegidos por senha e abra câmeras ou painéis salvos pelos widgets.",
      cardMeta: "Visualizador de câmeras IP",
    },
    about: {
      eyebrow: "Sobre o estúdio",
      heading: "Um espaço para aplicativos úteis.",
      lead:
        "A iRana Labs é um estúdio de aplicativos que cria software focado para o dia a dia.",
      studioHeading: "Um estúdio, muitas ideias",
      studioDescription:
        "A iRana Labs reúne os produtos que criamos. Cada aplicativo tem seu próprio propósito e identidade, com o compromisso comum de oferecer experiências claras e cuidar dos detalhes práticos.",
      firstAppHeading: "Começando com o iRana Cams",
      firstAppDescription:
        "Nosso primeiro aplicativo, o iRana Cams, ajuda a visualizar câmeras ONVIF e RTSP compatíveis no iPhone, iPad, Mac e Apple TV. Ele oferece visualização ao vivo, painéis com várias câmeras e controles para os modelos compatíveis.",
      productLink: "Conheça o iRana Cams",
      contactHeading: "Entre em contato",
      contactDescription:
        "Para dúvidas sobre um aplicativo ou sobre a iRana Labs, envie um e-mail para {email}.",
    },
    cams: {
      socialImageAlt: "iRana Cams: Your cameras, in one place. A lista de câmeras e um painel no iPhone.",
      eyebrow: "Visualizador de câmeras para iPhone, iPad, Mac e Apple TV",
      title: ["Suas câmeras,", "em um só lugar."],
      lead:
        "O iRana Cams se conecta a câmeras ONVIF compatíveis e a fluxos RTSP. Assista a vídeos ao vivo, organize câmeras em painéis e use controles PTZ quando compatíveis. No iPhone, no iPad e no Mac, capture imagens, grave vídeos e salve as capturas no app ou no Fotos. A sincronização opcional com o iCloud pode compartilhar sua configuração entre seus dispositivos; o envio de capturas exige ativação separada.",
      downloadBadgeAlt: "Baixar na App Store",
      appIconAlt: "Ícone do aplicativo iRana Cams",
      supportLink: "Obter ajuda",
      privacyLink: "Ler a política de privacidade",
      appDetailsLabel: "Detalhes do aplicativo",
      platformTabsLabel: "Escolher plataforma das capturas",
      pills: ["iOS/iPadOS 17+ · tvOS 18+ · macOS 14+", "iPhone, iPad, Mac e Apple TV", "Modo de demonstração integrado", "Download grátis"],
      platforms: {
        iphone: {
          eyebrow: "No iPhone",
          heading: "Suas câmeras no iPhone.",
          lead:
            "O iRana Cams se adapta ao dispositivo que você usa. Estas imagens foram capturadas no Modo de demonstração integrado; os nomes das câmeras e os vídeos de exemplo são simulados.",
          captions: [
            "Mantenha suas câmeras salvas em um só lugar.",
            "Organize as visualizações em um painel.",
            "Abra uma câmera e use os controles compatíveis.",
            "Pause, salve capturas, grave vídeos e silencie o áudio.",
            "Movimente, incline, amplie, volte à posição inicial e use predefinições.",
          ],
        },
        ipad: {
          eyebrow: "Mais espaço",
          heading: "Mais espaço para suas câmeras no iPad.",
          lead: "Veja câmeras, painéis e transmissões ao vivo em uma tela maior.",
          captions: [
            "Lista de câmeras no iPad.",
            "Painel com várias câmeras no iPad.",
            "Visualização ao vivo no iPad.",
            "Pause, salve capturas, grave vídeos e silencie o áudio.",
            "Movimente, incline, amplie, volte à posição inicial e use predefinições.",
          ],
        },
        mac: {
          eyebrow: "Um espaço familiar no Mac",
          heading: "Suas câmeras também no Mac.",
          lead:
            "Assista a transmissões ao vivo, organize painéis e use os controles compatíveis no Mac.",
          captions: [
            "Veja todas as câmeras e o status delas de relance.",
            "Organize várias câmeras em um painel.",
            "Abra uma câmera no app para Mac.",
            "Pause, salve capturas, grave vídeos e silencie o áudio.",
            "Movimente, incline, amplie, volte à posição inicial e use predefinições.",
          ],
        },
        tvos: {
          eyebrow: "Na Apple TV",
          heading: "Suas câmeras na tela grande.",
          lead:
            "Reúna até quatro transmissões ao vivo, alterne entre câmeras e use os controles PTZ compatíveis na Apple TV.",
          captions: [
            "Veja suas câmeras de relance.",
            "Escolha um painel salvo.",
            "Quatro transmissões ao vivo ao mesmo tempo.",
            "Controle a reprodução e alterne entre câmeras.",
            "Use panorâmica, inclinação, zoom e predefinições PTZ.",
          ],
        },
      },
      screenNames: [
        "lista de câmeras",
        "painel",
        "visualização ao vivo",
        "controles da visualização ao vivo",
        "controles PTZ",
      ],
      screenshotAltTemplate:
        "Captura de tela do iRana Cams em {device}, no modo de demonstração: {screen}.",
      featuresEyebrow: "Recursos",
      featuresHeading: "Muito mais que uma visualização ao vivo.",
      features: [
        {
          title: "Controles rápidos ao vivo",
          text:
            "Reproduza ou pause uma transmissão, silencie o áudio e abra a visualização em tela cheia. No iPhone, no iPad e no Mac, também salve uma captura e inicie ou pare uma gravação.",
        },
        {
          title: "Salve o que importa",
          text:
            "No iPhone, no iPad e no Mac, capturas e gravações MP4 ficam no app. Escolha App e Fotos para novas capturas ou salve cada item no Fotos mais tarde.",
        },
        {
          title: "Controle câmeras compatíveis",
          text:
            "Use os controles direcionais, zoom, predefinições salvas e posição inicial quando uma câmera ONVIF informar um perfil PTZ compatível.",
        },
        {
          title: "Organize suas câmeras",
          text:
            "Descubra câmeras ONVIF compatíveis ou adicione um fluxo RTSP e agrupe câmeras em painéis com até quatro transmissões na Apple TV ou nove em outros dispositivos compatíveis, conforme a capacidade do dispositivo e da rede.",
        },
        {
          title: "Sincronize sua configuração",
          text:
            "Sincronizar com o iCloud mantém iguais a configuração das câmeras, os painéis e os ajustes compatíveis nos seus dispositivos, pelo seu banco de dados privado do iCloud. A opção vem ativada na tela de configuração; você pode desativá-la ali, antes que algo seja sincronizado, ou depois nos Ajustes.",
        },
        {
          title: "Escolha se quer sincronizar capturas",
          text:
            "Para acessar as capturas do app em outros dispositivos, deixe Sincronizar com o iCloud ativado e, separadamente, ative Enviar capturas ou Enviar gravações. As duas opções vêm desativadas por padrão.",
        },
        {
          title: "Faça backup e transfira sua configuração",
          text:
            "Exporte câmeras, painéis ou ambos em um arquivo `.iranacams` e importe-o em outro dispositivo. A proteção por senha vem ativada por padrão; a exportação sem criptografia fica disponível após um aviso. Guarde a frase secreta com segurança, pois ela não pode ser recuperada.",
        },
        {
          title: "Widgets de câmeras e painéis",
          text:
            "No iPhone, no iPad e no Mac, adicione widgets de câmera com quadros e status em cache ou widgets de painéis como atalhos para layouts salvos. Toque para abrir o item no iRana Cams. Eles não mostram vídeo ao vivo, e a atualização é controlada pelo sistema, então a prévia pode estar desatualizada.",
        },
        {
          title: "Use o iRana Cams no seu idioma",
          text:
            "O iRana Cams e seus widgets estão disponíveis em inglês, espanhol latino-americano, português do Brasil, alemão, francês e japonês. O idioma do dispositivo é usado por padrão; escolha outro nos Ajustes. Os widgets seguem a mesma escolha.",
        },
      ],
      setupEyebrow: "Guia de configuração",
      setupHeading: "Configure sua câmera em três etapas.",
      setupLead:
        "Assista ao vídeo em inglês ou siga estas etapas para adicionar uma câmera ONVIF/RTSP e abrir a visualização ao vivo.",
      setupSteps: [
        {
          title: "Ative o ONVIF ou RTSP",
          text:
            "No app do fabricante da câmera, ative o ONVIF ou RTSP e configure o usuário e a senha da câmera.",
        },
        {
          title: "Adicione a câmera no iRana Cams",
          text:
            "Encontre-a na rede local ou informe o endereço manualmente e adicione as credenciais da câmera.",
        },
        {
          title: "Abra a visualização ao vivo",
          text: "Selecione a câmera salva para começar a assistir à transmissão.",
        },
      ],
      setupVideoTitle: "Guia de configuração do iRana Cams (vídeo em inglês)",
      setupVideoLink: "Abrir no YouTube",
      setupIpTitle: "Opcional: reserve o endereço IP da câmera",
      setupIpText:
        "Uma reserva DHCP ajuda a manter o mesmo endereço local da câmera para que a configuração salva continue funcionando. Se o endereço IP mudar, atualize-o no iRana Cams e teste a conexão novamente.",
      privacyHeading: "O vídeo da câmera fica entre o seu dispositivo e a câmera.",
      privacyText:
        "O iRana Cams não usa um servidor do desenvolvedor para retransmitir vídeo. As senhas das câmeras ficam nas Chaves da Apple; sincronizá-las exige as Chaves do iCloud em cada dispositivo. O envio de capturas e o envio de gravações para o seu iCloud privado são duas opções separadas, que você ativa se quiser.",
      privacyCalloutLink: "Ler a política de privacidade",
    },
    notFound: {
      eyebrow: "404 - Página não encontrada",
      heading: "Esta página não está aqui.",
      lead: "Acesse a página de aplicativos ou volte para a iRana Labs.",
      homeLink: "Voltar ao início",
    },
  },
  de: {
    meta: {
      home: {
        title: "iRana Labs - Durchdachte Apps für den Alltag",
        description:
          "Apps von iRana Labs: IP-Kameras ansehen mit iRana Cams, ein altes iPhone als Kamera nutzen mit Lens, den Mac steuern mit Desk und Passfotos machen mit ID Photo.",
      },
      apps: {
        title: "Apps | iRana Labs",
        description: "Entdecke die Apps von iRana Labs, darunter iRana Cams für ONVIF- und RTSP-Kameras auf iPhone, iPad, Mac und Apple TV.",
      },
      about: {
        title: "Über iRana Labs",
        description:
          "Erfahre mehr über iRana Labs, das unabhängige Studio hinter iRana Cams: was uns bei der App-Entwicklung wichtig ist und wie du uns erreichst.",
      },
      cams: {
        title: "iRana Cams - IP-Kamera-Viewer | iRana Labs",
        description:
          "Sieh ONVIF- und RTSP-Kameras auf iPhone, iPad, Mac und Apple TV. Nutze PTZ und Dashboards, sichere Aufnahmen, erstelle passwortgeschützte Backups und füge Widgets hinzu.",
      },
    },
    ui: {
      skipToContent: "Zum Inhalt springen",
      navigationLabel: "Hauptnavigation",
      home: "Startseite",
      apps: "Apps",
      about: "Über uns",
      contact: "Kontakt",
      languagePickerLabel: "Sprache der Website auswählen",
      toggleDarkMode: "Dunkelmodus umschalten",
      socialImageAlt: "iRana Labs: Good ideas, made useful. Die Apps iRana Cams, iRana Lens und iRana Desk auf dem iPhone.",
      allApps: "Alle Apps",
      contactUs: "Kontakt",
      consentLabel: "Cookie-Einwilligung",
      consentText:
        "Wir verwenden Cookies von Google Analytics, um zu verstehen, wie diese Website genutzt wird. Sie werden nur gesetzt, wenn du zustimmst.",
      consentAccept: "Akzeptieren",
      consentDecline: "Ablehnen",
      privacy: "Datenschutz",
      cookieSettings: "Cookie-Einstellungen",
    },
    home: {
      eyebrow: "Ein App-Studio",
      heroHeading: ["Gute Ideen,", "sinnvoll umgesetzt."],
      lead:
        "iRana Labs entwickelt fokussierte Apps, die alltägliche Aufgaben ein wenig einfacher machen.",
      exploreApps: "Unsere Apps entdecken",
      sayHello: "Kontakt aufnehmen",
      featureEyebrow: "Entwickelt bei iRana Labs",
      featureHeading: "Nützliche Tools, sorgfältig entwickelt.",
      featureDescription:
        "Ein Studio, eine wachsende App-Auswahl und der Anspruch, jede Aufgabe klar zu lösen.",
      appKicker: "iPhone, iPad, Mac und Apple TV",
      appDescription:
        "Führe kompatible ONVIF- und RTSP-Kameras an einem Ort zusammen. Sieh dir Livevideos an, ordne Kameras in Dashboards und nutze unterstützte PTZ-Steuerungen. Sichere dein Setup, nutze Widgets, wähle aus sechs App-Sprachen oder probiere den Demo-Modus ohne Kamera aus.",
      appFeatures: [
        "Live-Ansichten deiner Kameras",
        "Dashboards mit mehreren Kameras",
        "PTZ für unterstützte Kameras",
        "Passwortgeschützte Backups",
        "Kamera- und Dashboard-Widgets",
        "App in sechs Sprachen",
      ],
      exploreProduct: "iRana Cams entdecken",
      studioEyebrow: "Das Studio",
      studioHeading: ["Bewusst klein.", "Offen für das, was kommt."],
      studioDescription:
        "iRana Labs vereint unsere Apps. Wir beginnen mit praktischen Problemen und gestalten jedes Produkt für die Menschen, die es nutzen.",
      aboutLink: "Mehr über iRana Labs",
      questionTitle: "Eine Frage oder eine Idee?",
      questionLead: "Schreib uns an {email}.",
    },
    apps: {
      eyebrow: "Die iRana-Labs-Sammlung",
      heading: "Apps für deinen Alltag.",
      lead: "Fokussierte Produkte, jedes für eine konkrete Aufgabe entwickelt.",
      cardKicker: "iPhone, iPad, Mac und Apple TV",
      cardTitle: "iRana Cams",
      cardDescription:
        "Sieh dir kompatible ONVIF- und RTSP-Kameras an, erstelle Dashboards, steuere unterstützte PTZ-Kameras, erstelle passwortgeschützte Backups und öffne Kameras oder Dashboards über Widgets.",
      cardMeta: "IP-Kamera-Viewer",
    },
    about: {
      eyebrow: "Über das Studio",
      heading: "Ein Zuhause für nützliche Apps.",
      lead: "iRana Labs entwickelt fokussierte Software für den Alltag.",
      studioHeading: "Ein Studio, viele Ideen",
      studioDescription:
        "iRana Labs ist das gemeinsame Dach unserer Produkte. Jede App hat ihren eigenen Zweck und Charakter. Alle verbindet der Anspruch an klare Erlebnisse und praktische Details.",
      firstAppHeading: "Der Anfang mit iRana Cams",
      firstAppDescription:
        "Unsere erste App, iRana Cams, zeigt kompatible ONVIF- und RTSP-Kameras auf iPhone, iPad, Mac und Apple TV. Sie bietet Live-Ansichten, Dashboards mit mehreren Kameras und Steuerungen für unterstützte Modelle.",
      productLink: "iRana Cams entdecken",
      contactHeading: "Kontakt",
      contactDescription:
        "Bei Fragen zu einer App oder zu iRana Labs schreib an {email}.",
    },
    cams: {
      socialImageAlt: "iRana Cams: Your cameras, in one place. Die Kameraliste und ein Dashboard auf dem iPhone.",
      eyebrow: "Kamera-Viewer für iPhone, iPad, Mac und Apple TV",
      title: ["Deine Kameras,", "an einem Ort."],
      lead:
        "iRana Cams verbindet sich mit kompatiblen ONVIF-Kameras und RTSP-Streams. Sieh dir Livevideos an, ordne Kameras in Dashboards und nutze unterstützte PTZ-Steuerungen. Erstelle auf iPhone, iPad und Mac Schnappschüsse, nimm Videos auf und speichere Aufnahmen in der App oder in Fotos. Der optionale iCloud-Sync kann deine Konfiguration auf deinen Geräten teilen; das Hochladen von Schnappschüssen muss separat aktiviert werden.",
      downloadBadgeAlt: "Im App Store laden",
      appIconAlt: "iRana-Cams-App-Symbol",
      supportLink: "Support erhalten",
      privacyLink: "Datenschutzerklärung lesen",
      appDetailsLabel: "App-Details",
      platformTabsLabel: "Screenshot-Plattform auswählen",
      pills: ["iOS/iPadOS 17+ · tvOS 18+ · macOS 14+", "iPhone, iPad, Mac und Apple TV", "Integrierter Demo-Modus", "Kostenloser Download"],
      platforms: {
        iphone: {
          eyebrow: "Auf dem iPhone",
          heading: "Deine Kameras auf dem iPhone.",
          lead:
            "iRana Cams passt sich deinem Gerät an. Diese Aufnahmen stammen aus dem integrierten Demo-Modus; Kameranamen und Beispielstreams sind simuliert.",
          captions: [
            "Alle gespeicherten Kameras im Blick.",
            "Ansichten in einem Dashboard anordnen.",
            "Eine Kamera öffnen und unterstützte Steuerungen nutzen.",
            "Pausieren, Schnappschüsse sichern, Videos aufnehmen und Audio stummschalten.",
            "Schwenken, neigen, zoomen, zur Ausgangsposition zurückkehren und Presets nutzen.",
          ],
        },
        ipad: {
          eyebrow: "Mehr Platz",
          heading: "Mehr Platz für deine Kameras auf dem iPad.",
          lead: "Kameras, Dashboards und Live-Ansichten übersichtlich auf einem größeren Display.",
          captions: [
            "Kameraliste auf dem iPad.",
            "Dashboard mit mehreren Kameras auf dem iPad.",
            "Live-Ansicht auf dem iPad.",
            "Pausieren, Schnappschüsse sichern, Videos aufnehmen und Audio stummschalten.",
            "Schwenken, neigen, zoomen, zur Ausgangsposition zurückkehren und Presets nutzen.",
          ],
        },
        mac: {
          eyebrow: "Ein vertrauter Arbeitsplatz auf dem Mac",
          heading: "Deine Kameras auch auf dem Mac.",
          lead:
            "Sieh Live-Streams, ordne Dashboards und nutze unterstützte Kamerasteuerungen auf deinem Mac.",
          captions: [
            "Alle Kameras und ihr Status auf einen Blick.",
            "Mehrere Kameras in einem Dashboard anordnen.",
            "Eine Kamera in der Mac-App öffnen.",
            "Pausieren, Schnappschüsse sichern, Videos aufnehmen und Audio stummschalten.",
            "Schwenken, neigen, zoomen, zur Ausgangsposition zurückkehren und Presets nutzen.",
          ],
        },
        tvos: {
          eyebrow: "Auf Apple TV",
          heading: "Deine Kameras auf dem großen Bildschirm.",
          lead:
            "Bündle bis zu vier Live-Streams, wechsle zwischen Kameras und nutze unterstützte PTZ-Steuerungen auf Apple TV.",
          captions: [
            "Alle Kameras auf einen Blick.",
            "Ein gespeichertes Dashboard auswählen.",
            "Vier Live-Streams gleichzeitig.",
            "Wiedergabe steuern und Kameras wechseln.",
            "Schwenken, neigen, zoomen und PTZ-Presets nutzen.",
          ],
        },
      },
      screenNames: [
        "Kameraliste",
        "Dashboard",
        "Live-Ansicht",
        "Steuerungen der Live-Ansicht",
        "PTZ-Steuerungen",
      ],
      screenshotAltTemplate:
        "Screenshot aus iRana Cams auf dem {device}: {screen}.",
      featuresEyebrow: "Funktionen",
      featuresHeading: "Mehr als nur Live-Ansicht.",
      features: [
        {
          title: "Schnelle Live-Steuerung",
          text:
            "Streams starten oder pausieren, Audio stummschalten und die Ansicht im Vollbild öffnen. Auf iPhone, iPad und Mac auch Schnappschüsse sichern und Aufnahmen starten oder stoppen.",
        },
        {
          title: "Wichtiges sichern",
          text:
            "Auf iPhone, iPad und Mac bleiben Schnappschüsse und MP4-Aufnahmen in der App. Wähle für neue Aufnahmen App & Fotos oder sichere einzelne Aufnahmen später in Fotos.",
        },
        {
          title: "Unterstützte Kameras steuern",
          text:
            "Nutze Richtungssteuerung, Zoom, gespeicherte Presets und die Ausgangsposition, wenn eine ONVIF-Kamera ein kompatibles PTZ-Profil meldet.",
        },
        {
          title: "Kameras organisieren",
          text:
            "Finde kompatible ONVIF-Kameras oder füge einen RTSP-Stream hinzu. Gruppiere gespeicherte Kameras in Dashboards mit bis zu vier Streams auf Apple TV oder neun auf anderen unterstützten Geräten, sofern Gerät und Netzwerk das erlauben.",
        },
        {
          title: "Konfiguration auf Geräten synchronisieren",
          text:
            "„Mit iCloud synchronisieren“ hält Kamerakonfiguration, Dashboards und unterstützte Einstellungen über deine private iCloud-Datenbank auf deinen Geräten gleich. Der Schalter ist bei der Einrichtung eingeschaltet; du kannst ihn dort ausschalten, bevor etwas synchronisiert wird, oder später in den Einstellungen.",
        },
        {
          title: "Schnappschuss-Sync selbst wählen",
          text:
            "Damit Aufnahmen aus der App auf anderen Geräten verfügbar sind, lass „Mit iCloud synchronisieren“ an und schalte zusätzlich „Schnappschüsse hochladen“ oder „Aufnahmen hochladen“ ein. Beide sind standardmäßig ausgeschaltet.",
        },
        {
          title: "Setup sichern und übertragen",
          text:
            "Exportiere ausgewählte Kameras, Dashboards oder beides als `.iranacams`-Datei und importiere sie auf einem anderen Gerät. Passwortschutz ist standardmäßig aktiviert; ein unverschlüsselter Export ist nach einem Warnhinweis möglich. Bewahre deine Passphrase gut auf – sie kann nicht wiederhergestellt werden.",
        },
        {
          title: "Kamera- und Dashboard-Widgets",
          text:
            "Füge auf iPhone, iPad und Mac Kamera-Widgets mit zwischengespeicherten Einzelbildern und Status hinzu, oder Dashboard-Widgets, die gespeicherte Layouts direkt öffnen. Ein Tippen öffnet den Eintrag in iRana Cams. Die Widgets zeigen kein Livevideo; das System bestimmt den Aktualisierungszeitpunkt, daher kann die Vorschau veraltet sein.",
        },
        {
          title: "iRana Cams in deiner Sprache",
          text:
            "iRana Cams und seine Widgets unterstützen Englisch, lateinamerikanisches Spanisch, brasilianisches Portugiesisch, Deutsch, Französisch und Japanisch. Standardmäßig gilt die Gerätesprache; in den Einstellungen kannst du eine andere Sprache wählen. Widgets übernehmen dieselbe Auswahl.",
        },
      ],
      setupEyebrow: "Einrichtungsanleitung",
      setupHeading: "Richte deine Kamera in drei Schritten ein.",
      setupLead:
        "Sieh dir das englische Video an oder folge diesen Schritten, um eine ONVIF-/RTSP-Kamera hinzuzufügen und die Live-Ansicht zu öffnen.",
      setupSteps: [
        {
          title: "ONVIF oder RTSP aktivieren",
          text:
            "Aktiviere ONVIF oder RTSP in der App des Kameraherstellers und richte den Benutzernamen und das Passwort der Kamera ein.",
        },
        {
          title: "Kamera in iRana Cams hinzufügen",
          text:
            "Finde sie im lokalen Netzwerk oder gib ihre Adresse manuell ein und trage die Zugangsdaten ein.",
        },
        {
          title: "Live-Ansicht öffnen",
          text: "Wähle die gespeicherte Kamera aus, um ihren Stream anzusehen.",
        },
      ],
      setupVideoTitle: "iRana-Cams-Einrichtungsanleitung (Video auf Englisch)",
      setupVideoLink: "Auf YouTube öffnen",
      setupIpTitle: "Optional: IP-Adresse der Kamera reservieren",
      setupIpText:
        "Eine DHCP-Reservierung hilft, die lokale Adresse der Kamera beizubehalten, damit deine gespeicherte Einrichtung weiter funktioniert. Ändert sich die IP-Adresse, aktualisiere sie in iRana Cams und teste die Verbindung erneut.",
      privacyHeading: "Dein Kameravideo bleibt zwischen deinem Gerät und der Kamera.",
      privacyText:
        "iRana Cams verwendet kein vom Entwickler betriebenes Video-Relay. Kamerapasswörter bleiben im Apple-Schlüsselbund; für die Synchronisierung muss der iCloud-Schlüsselbund auf jedem Gerät aktiviert sein. Das Hochladen von Schnappschüssen und das Hochladen von Aufnahmen in deinen privaten iCloud-Speicher sind zwei separate Optionen, die du selbst aktivierst.",
      privacyCalloutLink: "Datenschutzerklärung lesen",
    },
    notFound: {
      eyebrow: "404 - Nicht gefunden",
      heading: "Diese Seite gibt es hier nicht.",
      lead: "Öffne die Apps-Seite oder kehre zu iRana Labs zurück.",
      homeLink: "Zur Startseite",
    },
  },
  fr: {
    meta: {
      home: {
        title: "iRana Labs - Des applications utiles au quotidien",
        description:
          "Les apps d’iRana Labs : caméras IP avec iRana Cams, un iPhone inutilisé comme caméra avec Lens, contrôle du Mac avec Desk et photos d’identité avec ID Photo.",
      },
      apps: {
        title: "Applications | iRana Labs",
        description: "Découvrez les applications d’iRana Labs, dont iRana Cams pour regarder des caméras ONVIF et RTSP sur iPhone, iPad, Mac et Apple TV.",
      },
      about: {
        title: "À propos d’iRana Labs",
        description:
          "Découvrez iRana Labs, le studio indépendant à l’origine d’iRana Cams : ce qui compte pour nous dans nos applications et comment nous contacter.",
      },
      cams: {
        title: "iRana Cams - Visionneuse de caméras IP | iRana Labs",
        description:
          "Consultez vos caméras ONVIF et RTSP sur iPhone, iPad, Mac et Apple TV : PTZ, tableaux de bord, captures, sauvegardes protégées et widgets.",
      },
    },
    ui: {
      skipToContent: "Aller au contenu",
      navigationLabel: "Navigation principale",
      home: "Accueil",
      apps: "Applications",
      about: "À propos",
      contact: "Contact",
      languagePickerLabel: "Choisir la langue du site",
      toggleDarkMode: "Activer ou désactiver le mode sombre",
      socialImageAlt: "iRana Labs : Good ideas, made useful. Les apps iRana Cams, iRana Lens et iRana Desk sur iPhone.",
      allApps: "Toutes les applications",
      contactUs: "Contact",
      consentLabel: "Consentement aux cookies",
      consentText:
        "Nous utilisons des cookies Google Analytics pour comprendre comment ce site est utilisé. Ils ne sont déposés que si vous acceptez.",
      consentAccept: "Accepter",
      consentDecline: "Refuser",
      privacy: "Confidentialité",
      cookieSettings: "Paramètres des cookies",
    },
    home: {
      eyebrow: "Un studio d’applications",
      heroHeading: ["De bonnes idées,", "rendues utiles."],
      lead:
        "iRana Labs crée des applications ciblées pour simplifier un peu les tâches du quotidien.",
      exploreApps: "Découvrir nos applications",
      sayHello: "Nous écrire",
      featureEyebrow: "Créées chez iRana Labs",
      featureHeading: "Des outils utiles, conçus avec soin.",
      featureDescription:
        "Un studio, une collection d’applications qui grandit et le souci de répondre clairement à chaque besoin.",
      appKicker: "iPhone, iPad, Mac et Apple TV",
      appDescription:
        "Regroupez des caméras ONVIF et RTSP compatibles. Regardez la vidéo en direct, organisez les caméras en tableaux de bord et utilisez les commandes PTZ prises en charge. Sauvegardez votre configuration, utilisez des widgets, choisissez parmi six langues ou découvrez le mode démo sans caméra.",
      appFeatures: [
        "Vues en direct des caméras",
        "Tableaux de bord multicaméras",
        "PTZ sur les caméras compatibles",
        "Sauvegardes protégées par mot de passe",
        "Widgets de caméras et de tableaux de bord",
        "App en six langues",
      ],
      exploreProduct: "Découvrir iRana Cams",
      studioEyebrow: "Le studio",
      studioHeading: ["Petit par choix.", "Ouvert à la suite."],
      studioDescription:
        "iRana Labs réunit nos applications. Nous partons de problèmes concrets et façonnons chaque produit pour les personnes qui l’utilisent.",
      aboutLink: "En savoir plus sur iRana Labs",
      questionTitle: "Une question ou une idée ?",
      questionLead: "Écrivez-nous à {email}.",
    },
    apps: {
      eyebrow: "La collection iRana Labs",
      heading: "Des applications pour le quotidien.",
      lead: "Des produits ciblés, chacun conçu pour résoudre un problème précis.",
      cardKicker: "iPhone, iPad, Mac et Apple TV",
      cardTitle: "iRana Cams",
      cardDescription:
        "Consultez des caméras ONVIF et RTSP compatibles, créez des tableaux de bord, contrôlez les caméras PTZ prises en charge, protégez vos sauvegardes par mot de passe et ouvrez vos caméras ou tableaux de bord depuis des widgets.",
      cardMeta: "Visionneuse de caméras IP",
    },
    about: {
      eyebrow: "À propos du studio",
      heading: "Un studio pour des applications utiles.",
      lead:
        "iRana Labs est un studio qui crée des logiciels ciblés pour le quotidien.",
      studioHeading: "Un studio, de nombreuses idées",
      studioDescription:
        "iRana Labs réunit les produits que nous créons. Chaque application a son propre objectif et son identité, avec une même exigence de clarté et d’attention aux détails pratiques.",
      firstAppHeading: "D’abord iRana Cams",
      firstAppDescription:
        "Notre première application, iRana Cams, permet de consulter des caméras ONVIF et RTSP compatibles sur iPhone, iPad, Mac et Apple TV. Elle propose des vues en direct, des tableaux de bord multicaméras et des commandes pour les caméras compatibles.",
      productLink: "Découvrir iRana Cams",
      contactHeading: "Nous contacter",
      contactDescription:
        "Pour toute question sur une application ou iRana Labs, écrivez à {email}.",
    },
    cams: {
      socialImageAlt: "iRana Cams : Your cameras, in one place. La liste des caméras et un tableau de bord sur iPhone.",
      eyebrow: "Visionneuse de caméras pour iPhone, iPad, Mac et Apple TV",
      title: ["Vos caméras,", "au même endroit."],
      lead:
        "iRana Cams se connecte aux caméras ONVIF compatibles et aux flux RTSP. Regardez la vidéo en direct, organisez les caméras dans des tableaux de bord et utilisez les commandes PTZ prises en charge. Sur iPhone, iPad et Mac, prenez des instantanés, enregistrez des vidéos et sauvegardez les captures dans l’app ou Photos. La synchronisation iCloud facultative peut partager votre configuration entre vos appareils ; l’envoi des instantanés nécessite une activation distincte.",
      downloadBadgeAlt: "Télécharger dans l’App Store",
      appIconAlt: "Icône de l’application iRana Cams",
      supportLink: "Obtenir de l’aide",
      privacyLink: "Lire la politique de confidentialité",
      appDetailsLabel: "Détails de l’application",
      platformTabsLabel: "Choisir la plateforme des captures",
      pills: ["iOS/iPadOS 17+ · tvOS 18+ · macOS 14+", "iPhone, iPad, Mac et Apple TV", "Mode démo intégré", "Téléchargement gratuit"],
      platforms: {
        iphone: {
          eyebrow: "Sur iPhone",
          heading: "Vos caméras sur iPhone.",
          lead:
            "iRana Cams s’adapte à votre appareil. Ces captures utilisent le mode démo intégré ; les noms des caméras et les flux d’exemple sont simulés.",
          captions: [
            "Retrouvez toutes vos caméras enregistrées.",
            "Organisez les vues dans un tableau de bord.",
            "Ouvrez une caméra et utilisez les commandes prises en charge.",
            "Mettez en pause, enregistrez des instantanés ou des vidéos et coupez le son.",
            "Orientez, inclinez, zoomez, revenez à la position d’accueil et utilisez les préréglages.",
          ],
        },
        ipad: {
          eyebrow: "Un écran plus grand",
          heading: "Plus d’espace pour vos caméras sur iPad.",
          lead: "Parcourez caméras, tableaux de bord et vues en direct sur un écran plus grand.",
          captions: [
            "Liste des caméras sur iPad.",
            "Tableau de bord multicaméras sur iPad.",
            "Vue en direct sur iPad.",
            "Mettez en pause, enregistrez des instantanés ou des vidéos et coupez le son.",
            "Orientez, inclinez, zoomez, revenez à la position d’accueil et utilisez les préréglages.",
          ],
        },
        mac: {
          eyebrow: "Un espace de travail familier sur Mac",
          heading: "Vos caméras aussi sur Mac.",
          lead:
            "Regardez les flux en direct, organisez des tableaux de bord et utilisez les commandes prises en charge sur votre Mac.",
          captions: [
            "Toutes les caméras et leur état d’un coup d’œil.",
            "Organisez plusieurs caméras dans un tableau de bord.",
            "Ouvrez une caméra dans l’app Mac.",
            "Mettez en pause, enregistrez des instantanés ou des vidéos et coupez le son.",
            "Orientez, inclinez, zoomez, revenez à la position d’accueil et utilisez les préréglages.",
          ],
        },
        tvos: {
          eyebrow: "Sur Apple TV",
          heading: "Vos caméras sur grand écran.",
          lead:
            "Réunissez jusqu’à quatre flux en direct, passez d’une caméra à l’autre et utilisez les commandes PTZ compatibles sur Apple TV.",
          captions: [
            "Retrouvez vos caméras en un coup d’œil.",
            "Choisissez un tableau de bord enregistré.",
            "Quatre flux en direct simultanément.",
            "Contrôlez la lecture et changez de caméra.",
            "Orientez, inclinez, zoomez et utilisez les préréglages PTZ.",
          ],
        },
      },
      screenNames: [
        "liste des caméras",
        "tableau de bord",
        "vue en direct",
        "commandes de la vue en direct",
        "commandes PTZ",
      ],
      screenshotAltTemplate:
        "Capture d’écran d’iRana Cams en mode démo sur {device} : {screen}.",
      featuresEyebrow: "Fonctionnalités",
      featuresHeading: "Bien plus qu’une vue en direct.",
      features: [
        {
          title: "Commandes rapides en direct",
          text:
            "Lancez ou mettez en pause un flux, coupez le son et ouvrez la vue en plein écran. Sur iPhone, iPad et Mac, enregistrez aussi un instantané et démarrez ou arrêtez un enregistrement.",
        },
        {
          title: "Conservez l’essentiel",
          text:
            "Sur iPhone, iPad et Mac, les instantanés et les vidéos MP4 restent dans l’app. Choisissez App et Photos pour les nouvelles captures ou enregistrez chaque élément dans Photos plus tard.",
        },
        {
          title: "Contrôlez les caméras compatibles",
          text:
            "Utilisez les commandes directionnelles, le zoom, les préréglages enregistrés et la position d’accueil lorsqu’une caméra ONVIF signale un profil PTZ compatible.",
        },
        {
          title: "Organisez vos caméras",
          text:
            "Détectez des caméras ONVIF compatibles ou ajoutez un flux RTSP, puis regroupez-les dans des tableaux de bord pouvant afficher jusqu’à quatre flux sur Apple TV ou neuf sur les autres appareils compatibles, selon les capacités de l’appareil et du réseau.",
        },
        {
          title: "Synchronisez votre configuration",
          text:
            "« Synchroniser avec iCloud » garde la configuration des caméras, les tableaux de bord et les réglages pris en charge identiques sur vos appareils, grâce à votre base de données iCloud privée. L’option est activée dans l’écran de configuration ; vous pouvez la désactiver à cet endroit, avant toute synchronisation, ou plus tard dans Réglages.",
        },
        {
          title: "Choisissez de synchroniser les instantanés",
          text:
            "Pour retrouver les captures de l’app sur vos autres appareils, laissez « Synchroniser avec iCloud » activé, puis activez séparément « Envoyer les instantanés » ou « Envoyer les enregistrements ». Les deux sont désactivés par défaut.",
        },
        {
          title: "Sauvegardez et transférez votre configuration",
          text:
            "Exportez les caméras, les tableaux de bord ou les deux dans un fichier `.iranacams`, puis importez-le sur un autre appareil. La protection par mot de passe est activée par défaut ; l’export sans chiffrement reste possible après un avertissement. Conservez votre phrase secrète, car elle ne peut pas être récupérée.",
        },
        {
          title: "Widgets de caméras et de tableaux de bord",
          text:
            "Sur iPhone, iPad et Mac, ajoutez des widgets de caméra avec des images mises en cache et l’état, ou des widgets de tableau de bord comme raccourcis vers vos dispositions enregistrées. Touchez-les pour ouvrir un élément dans iRana Cams. Ils n’affichent pas de vidéo en direct et le système gère leur actualisation : l’aperçu peut donc être ancien.",
        },
        {
          title: "iRana Cams dans votre langue",
          text:
            "iRana Cams et ses widgets prennent en charge l’anglais, l’espagnol d’Amérique latine, le portugais du Brésil, l’allemand, le français et le japonais. L’app utilise la langue de l’appareil par défaut ; choisissez-en une autre dans Réglages. Les widgets suivent le même choix.",
        },
      ],
      setupEyebrow: "Guide de configuration",
      setupHeading: "Configurez votre caméra en trois étapes.",
      setupLead:
        "Regardez la vidéo en anglais ou suivez ces étapes pour ajouter une caméra ONVIF/RTSP et ouvrir la vue en direct.",
      setupSteps: [
        {
          title: "Activez ONVIF ou RTSP",
          text:
            "Dans l’app du fabricant de la caméra, activez ONVIF ou RTSP et définissez l’identifiant et le mot de passe de la caméra.",
        },
        {
          title: "Ajoutez la caméra dans iRana Cams",
          text:
            "Trouvez-la sur votre réseau local ou saisissez son adresse manuellement, puis renseignez ses identifiants.",
        },
        {
          title: "Ouvrez la vue en direct",
          text: "Sélectionnez la caméra enregistrée pour afficher son flux.",
        },
      ],
      setupVideoTitle: "Guide de configuration iRana Cams (vidéo en anglais)",
      setupVideoLink: "Ouvrir sur YouTube",
      setupIpTitle: "Facultatif : réservez l’adresse IP de la caméra",
      setupIpText:
        "Une réservation DHCP aide la caméra à conserver la même adresse locale et permet à votre configuration enregistrée de continuer à fonctionner. Si l’adresse IP change, mettez-la à jour dans iRana Cams et testez à nouveau la connexion.",
      privacyHeading: "La vidéo de vos caméras reste entre votre appareil et la caméra.",
      privacyText:
        "iRana Cams n’utilise pas de serveur exploité par le développeur pour relayer la vidéo. Les mots de passe des caméras restent dans le trousseau Apple ; leur synchronisation nécessite le trousseau iCloud sur chaque appareil. L’envoi des instantanés et celui des enregistrements vers votre iCloud privé sont deux options distinctes, à activer vous-même.",
      privacyCalloutLink: "Lire la politique de confidentialité",
    },
    notFound: {
      eyebrow: "404 - Page introuvable",
      heading: "Cette page n’existe pas ici.",
      lead: "Consultez la page des applications ou retournez sur iRana Labs.",
      homeLink: "Retour à l’accueil",
    },
  },
  ja: {
    meta: {
      home: {
        title: "iRana Labs - 毎日の暮らしに役立つアプリ",
        description:
          "iRana Labsのアプリ：IPカメラを見る「iRana Cams」、余ったiPhoneをカメラにする「iRana Lens」、Macを遠隔操作する「iRana Desk」、パスポート写真を撮る「ID Photo」。",
      },
      apps: {
        title: "アプリ | iRana Labs",
        description: "iRana Labsのアプリ一覧です。iPhone、iPad、Mac、Apple TVでONVIF・RTSPカメラを見られる「iRana Cams」などをご紹介します。",
      },
      about: {
        title: "iRana Labsについて",
        description:
          "iRana Camsを開発するアプリスタジオ、iRana Labsについて。アプリづくりで大切にしていることと、お問い合わせ方法をご紹介します。",
      },
      cams: {
        title: "iRana Cams - IPカメラビューア | iRana Labs",
        description:
          "iPhone、iPad、Mac、Apple TVでONVIFおよびRTSPカメラを表示。PTZ操作やダッシュボード、撮影データの保存、パスワード保護されたバックアップ、ウィジェットに対応。",
      },
    },
    ui: {
      skipToContent: "本文へスキップ",
      navigationLabel: "メインナビゲーション",
      home: "ホーム",
      apps: "アプリ",
      about: "概要",
      contact: "お問い合わせ",
      languagePickerLabel: "ウェブサイトの言語を選択",
      toggleDarkMode: "ダークモードを切り替え",
      socialImageAlt: "iRana Labs: Good ideas, made useful. iPhoneで表示したiRana Cams、iRana Lens、iRana Deskアプリ。",
      allApps: "すべてのアプリ",
      contactUs: "お問い合わせ",
      consentLabel: "Cookieの同意",
      consentText:
        "サイトの利用状況を把握するために、Google AnalyticsのCookieを使用します。同意いただいた場合にのみ設定されます。",
      consentAccept: "同意する",
      consentDecline: "拒否する",
      privacy: "プライバシー",
      cookieSettings: "Cookie設定",
    },
    home: {
      eyebrow: "アプリスタジオ",
      heroHeading: ["アイデアを、", "毎日に役立つ形へ。"],
      lead:
        "iRana Labsは、毎日の作業を少しシンプルにする、目的を絞ったアプリを開発しています。",
      exploreApps: "アプリを見る",
      sayHello: "お問い合わせ",
      featureEyebrow: "iRana Labsのアプリ",
      featureHeading: "丁寧につくる、役立つツール。",
      featureDescription:
        "ひとつのスタジオから広がるアプリのコレクション。ひとつひとつの課題に、わかりやすく向き合います。",
      appKicker: "iPhone、iPad、Mac、Apple TV",
      appDescription:
        "互換性のあるONVIFおよびRTSPカメラをひとつにまとめて表示。ライブ映像、ダッシュボード、対応カメラのPTZ操作を利用できます。設定のバックアップ、ウィジェット、6言語からの選択に対応し、カメラがなくてもデモモードを試せます。",
      appFeatures: [
        "カメラのライブ映像",
        "複数カメラのダッシュボード",
        "対応カメラのPTZ操作",
        "パスワード保護付きバックアップ",
        "カメラとダッシュボードのウィジェット",
        "6言語に対応",
      ],
      exploreProduct: "iRana Camsを見る",
      studioEyebrow: "スタジオについて",
      studioHeading: ["小さなスタジオから。", "次の可能性へ。"],
      studioDescription:
        "iRana Labsは、私たちが開発するアプリをひとつにまとめる場です。日常の課題から出発し、使う人の視点で製品を形にします。",
      aboutLink: "iRana Labsについて",
      questionTitle: "ご質問やアイデアがありますか？",
      questionLead: "{email} までご連絡ください。",
    },
    apps: {
      eyebrow: "iRana Labsのアプリ",
      heading: "毎日の作業に役立つアプリ。",
      lead: "ひとつの課題に丁寧に向き合う、目的を絞った製品です。",
      cardKicker: "iPhone、iPad、Mac、Apple TV",
      cardTitle: "iRana Cams",
      cardDescription:
        "互換性のあるONVIF／RTSPカメラを表示し、ダッシュボードを作成。対応PTZカメラを操作し、パスワード保護付きのバックアップを作成して、ウィジェットからカメラやダッシュボードを開けます。",
      cardMeta: "IPカメラビューア",
    },
    about: {
      eyebrow: "スタジオについて",
      heading: "役立つアプリをつくる場所。",
      lead:
        "iRana Labsは、日々の暮らしに役立つソフトウェアを開発するアプリスタジオです。",
      studioHeading: "ひとつのスタジオ、たくさんのアイデア",
      studioDescription:
        "iRana Labsは、私たちが開発する製品をひとつにまとめます。アプリごとに目的や個性は異なりますが、わかりやすさと実用的な細部を大切にしています。",
      firstAppHeading: "最初のアプリ、iRana Cams",
      firstAppDescription:
        "最初のアプリiRana Camsでは、iPhone、iPad、Mac、Apple TVから互換性のあるONVIFおよびRTSPカメラを表示できます。ライブ映像、複数カメラのダッシュボード、対応カメラの操作機能を備えています。",
      productLink: "iRana Camsを見る",
      contactHeading: "お問い合わせ",
      contactDescription:
        "アプリやiRana Labsについてのご質問は、{email} までメールでお寄せください。",
    },
    cams: {
      socialImageAlt: "iRana Cams: Your cameras, in one place. iPhoneのカメラ一覧とダッシュボード。",
      eyebrow: "iPhone、iPad、Mac、Apple TV用カメラビューア",
      title: ["カメラを、", "ひとつの場所で。"],
      lead:
        "iRana Camsは、互換性のあるONVIFカメラやRTSPストリームに接続するアプリです。ライブ映像を見たり、カメラをダッシュボードに整理したり、対応するPTZ操作を使ったりできます。iPhone、iPad、Macでは、スナップショットの撮影や動画の録画ができ、撮影データはアプリまたは写真に保存できます。任意のiCloud同期で設定をデバイス間で共有できますが、スナップショットのアップロードには別途有効化が必要です。",
      downloadBadgeAlt: "App Storeからダウンロード",
      appIconAlt: "iRana Camsアプリのアイコン",
      supportLink: "ヘルプを見る",
      privacyLink: "プライバシーポリシーを読む",
      appDetailsLabel: "アプリの詳細",
      platformTabsLabel: "スクリーンショットのプラットフォームを選択",
      pills: ["iOS/iPadOS 17+ · tvOS 18+ · macOS 14+", "iPhone、iPad、Mac、Apple TV", "デモモードを内蔵", "無料ダウンロード"],
      platforms: {
        iphone: {
          eyebrow: "iPhoneで",
          heading: "iPhoneでカメラを確認。",
          lead:
            "iRana Camsは使用中のデバイスに合わせて表示します。画像は内蔵デモモードで撮影したもので、カメラ名や映像はシミュレーションです。",
          captions: [
            "登録したカメラをひとまとめに。",
            "ビューをダッシュボードに配置。",
            "カメラを開いて対応する操作を使用。",
            "一時停止、撮影、録画、音声のミュート。",
            "パン、チルト、ズーム、ホームへの移動、プリセットに対応。",
          ],
        },
        ipad: {
          eyebrow: "広い画面で",
          heading: "iPadでカメラをもっと見やすく。",
          lead: "広い画面でカメラ、ダッシュボード、ライブ映像を確認できます。",
          captions: [
            "iPadのカメラ一覧。",
            "iPadのマルチカメラダッシュボード。",
            "iPadのライブビュー。",
            "一時停止、撮影、録画、音声のミュート。",
            "パン、チルト、ズーム、ホームへの移動、プリセットに対応。",
          ],
        },
        mac: {
          eyebrow: "Macでも使い慣れた操作感",
          heading: "Macでもカメラを確認。",
          lead:
            "Macからライブ映像を見たり、ダッシュボードを整理したり、対応カメラを操作したりできます。",
          captions: [
            "すべてのカメラと状態をひと目で確認。",
            "複数のカメラをダッシュボードに配置。",
            "Macアプリでカメラを開く。",
            "一時停止、撮影、録画、音声のミュート。",
            "パン、チルト、ズーム、ホームへの移動、プリセットに対応。",
          ],
        },
        tvos: {
          eyebrow: "Apple TVで",
          heading: "カメラ映像を大画面で。",
          lead:
            "最大4台のライブ映像をまとめて表示し、カメラを切り替え。対応するPTZ操作もApple TVから行えます。",
          captions: [
            "カメラをひと目で確認。",
            "保存したダッシュボードを選択。",
            "4台のライブ映像を同時に表示。",
            "再生を操作してカメラを切り替え。",
            "パン、チルト、ズーム、PTZプリセットに対応。",
          ],
        },
      },
      screenNames: [
        "カメラ一覧",
        "ダッシュボード",
        "ライブビュー",
        "ライブビューの操作画面",
        "PTZ操作画面",
      ],
      screenshotAltTemplate:
        "{device}版iRana Camsのデモモードにおける{screen}のスクリーンショット。",
      featuresEyebrow: "機能",
      featuresHeading: "ライブ映像だけではありません。",
      features: [
        {
          title: "ライブビューをすばやく操作",
          text:
            "ストリームの再生や一時停止、音声のミュート、全画面表示ができます。iPhone、iPad、Macでは、スナップショットの保存や録画の開始・停止もできます。",
        },
        {
          title: "大切な映像を保存",
          text:
            "iPhone、iPad、Macでは、スナップショットとMP4録画がアプリ内に保存されます。新しい撮影データの保存先に「アプリと写真」を選ぶか、後から個別に写真へ保存できます。",
        },
        {
          title: "対応カメラを操作",
          text:
            "ONVIFカメラが互換性のあるPTZプロファイルを通知すると、方向、ズーム、保存済みプリセット、ホーム位置を操作できます。",
        },
        {
          title: "カメラを整理",
          text:
            "互換性のあるONVIFカメラを検出するかRTSPストリームを追加し、Apple TVでは最大4台、その他の対応デバイスでは最大9台の映像をダッシュボードにまとめられます（デバイスとネットワークの性能によります）。",
        },
        {
          title: "デバイス間で設定を同期",
          text:
            "「iCloudと同期」は、カメラ設定、ダッシュボード、対応する設定項目を、ご自身のプライベートiCloudデータベースを通じてデバイス間で同期します。初期設定画面ではオンになっています。同期が始まる前にその画面でオフにすることも、後から「設定」でオフにすることもできます。",
        },
        {
          title: "スナップショットの同期を選択",
          text:
            "アプリ内の撮影データを他のデバイスで使うには、「iCloudと同期」をオンにしたまま、「スナップショットをアップロード」または「録画をアップロード」を別途オンにしてください。どちらも初期設定ではオフです。",
        },
        {
          title: "設定をバックアップして移行",
          text:
            "カメラ、ダッシュボード、または両方を`.iranacams`ファイルに書き出し、別のデバイスに読み込めます。書き出し時はパスワード保護がデフォルトで有効です。警告を確認すれば暗号化なしでも書き出せます。パスフレーズは復元できないため、安全に保管してください。",
        },
        {
          title: "カメラとダッシュボードのウィジェット",
          text:
            "iPhone、iPad、Macで、キャッシュされたフレームと状態を表示するカメラウィジェットや、保存したレイアウトを開くダッシュボードウィジェットを追加できます。タップするとiRana Camsで開きます。ライブ映像は表示されず、更新タイミングはシステムが管理するため、プレビューが古くなることがあります。",
        },
        {
          title: "使いやすい言語で利用",
          text:
            "iRana Camsとウィジェットは、英語、ラテンアメリカのスペイン語、ブラジルのポルトガル語、ドイツ語、フランス語、日本語に対応しています。初期設定ではデバイスの言語を使用します。「設定」で対応言語を選べ、ウィジェットにも同じ選択が適用されます。",
        },
      ],
      setupEyebrow: "セットアップガイド",
      setupHeading: "3ステップでカメラを設定。",
      setupLead:
        "英語の動画を見るか、次の手順に沿ってONVIF/RTSPカメラを追加し、ライブ映像を表示してください。",
      setupSteps: [
        {
          title: "ONVIFまたはRTSPを有効にする",
          text:
            "カメラメーカーのアプリでONVIFまたはRTSPを有効にし、カメラのユーザー名とパスワードを設定します。",
        },
        {
          title: "iRana Camsにカメラを追加",
          text:
            "ローカルネットワーク上で自動検出するか、アドレスを手動で入力し、カメラの認証情報を設定します。",
        },
        {
          title: "ライブビューを開く",
          text: "保存したカメラを選ぶと、ライブ映像を表示できます。",
        },
      ],
      setupVideoTitle: "iRana Camsカメラ設定ガイド（英語動画）",
      setupVideoLink: "YouTubeで開く",
      setupIpTitle: "任意：カメラのIPアドレスを予約する",
      setupIpText:
        "DHCP予約を設定すると、カメラのローカルIPアドレスが維持され、保存した設定を引き続き使いやすくなります。IPアドレスが変わった場合は、iRana Camsでカメラのアドレスを更新し、接続を再確認してください。",
      privacyHeading: "カメラ映像はデバイスとカメラの間で直接やり取りされます。",
      privacyText:
        "iRana Camsは開発者が運営するサーバで映像を中継しません。カメラのパスワードはAppleのキーチェーンに保存され、同期には各デバイスでiCloudキーチェーンを有効にする必要があります。スナップショットと録画をプライベートiCloudにアップロードするかどうかは、それぞれ別の設定で選択できます。",
      privacyCalloutLink: "プライバシーポリシーを読む",
    },
    notFound: {
      eyebrow: "404 - ページが見つかりません",
      heading: "このページは見つかりません。",
      lead: "アプリのページを確認するか、iRana Labsのホームに戻ってください。",
      homeLink: "ホームに戻る",
    },
  },
  id,
  tr,
  ar,
};

for (const [code, translated] of Object.entries(translations)) {
  Object.assign(messages[code].meta, translated.meta);
}

// The Games menu item, the Games page, the homepage's games section and the
// Harbor Glow page titles, for every language.
for (const [code, translated] of Object.entries(gamesMessages)) {
  Object.assign(messages[code].meta, translated.meta);
  Object.assign(messages[code].ui, translated.ui);
  Object.assign(messages[code].home, translated.home);
  messages[code].games = translated.games;
}

export function getMessages(locale) {
  const messagesForLocale = messages[locale];
  if (!messagesForLocale) {
    throw new Error(`Missing messages for locale: ${locale}`);
  }
  return messagesForLocale;
}
