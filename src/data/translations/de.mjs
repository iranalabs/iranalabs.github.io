export default {
  meta: {
    sitePrivacy: {
      title: "Datenschutzerklärung der Website | iRana Labs",
      description:
        "Wie die Website iranalabs.com mit Besucherdaten umgeht, einschließlich optionaler Google-Analytics-Cookies und wie du deine Auswahl änderst.",
    },
    privacy: {
      title: "Datenschutzerklärung - iRana Cams | iRana Labs",
      description:
        "Wie iRana Cams von iRana Labs mit deinen Daten umgeht: Kameradetails, Passwörter, Schnappschüsse, Aufnahmen, iCloud-Synchronisierung und deine Wahlmöglichkeiten.",
    },
    support: {
      title: "Support - iRana Cams | iRana Labs",
      description:
        "Hilfe zu iRana Cams: Probleme mit Kameraverbindung, ONVIF, RTSP-Wiedergabe und Einstellungen beheben und den Support erreichen.",
    },
    lens: {
      title: "iRana Lens - Eine lokale Kamera für iRana Cams | iRana Labs",
      description:
        "Mach aus einem iPhone oder iPad mit iRana Lens eine Kamera im lokalen Netzwerk. Füge sie mit einem 6-stelligen Code zu iRana Cams hinzu und schau sofort zu.",
    },
    lensPrivacy: {
      title: "Datenschutzerklärung - iRana Lens | iRana Labs",
      description:
        "Wie iRana Lens von iRana Labs mit deinen Daten umgeht: Kameravideo, optionaler Ton, das Streaming-Passwort und dein lokales Netzwerk.",
    },
    lensSupport: {
      title: "Support - iRana Lens | iRana Labs",
      description:
        "iRana Lens einrichten und häufige Probleme lösen: Koppeln mit iRana Cams, andere ONVIF- oder RTSP-Apps verbinden und den Support erreichen.",
    },
    desk: {
      title: "iRana Desk - Remote Desktop | iRana Labs",
      description:
        "Steuere deinen Mac vom iPhone oder iPad mit iRana Desk, zu Hause oder über Tailscale. Auch für VNC-Server unter Linux und Windows. Kein Konto, kein Relay-Server.",
    },
    deskPrivacy: {
      title: "Datenschutzerklärung - iRana Desk | iRana Labs",
      description:
        "Wie iRana Desk mit deinen Daten umgeht: gespeicherte Computer, Passwörter, Bildschirmbilder, Zwischenablage, lokales Netzwerk und optionale Nutzungsanalyse.",
    },
    deskSupport: {
      title: "Support - iRana Desk | iRana Labs",
      description:
        "iRana Desk einrichten: Bildschirmfreigabe am Mac aktivieren, mit Tailscale von überall verbinden, Linux und andere VNC-Server nutzen und den Support erreichen.",
    },
    quotePrivacy: {
      title: "Datenschutzerklärung - iRana Quote | iRana Labs",
      description:
        "Wie iRana Quote mit deinen Daten umgeht: Kunden, Rechnungen und Angebote, Kontakte, Fotos, Backups und optionale Nutzungsanalyse.",
    },
    quoteSupport: {
      title: "Support - iRana Quote | iRana Labs",
      description:
        "Hilfe zu iRana Quote: deine erste Rechnung, Angebote, Zahlungen, Unterschriften, Backups und der Umzug auf ein neues iPhone.",
    },
    idphotoPrivacy: {
      title: "Datenschutzerklärung - iRana ID Photo | iRana Labs",
      description:
        "Wie iRana ID Photo mit deinen Daten umgeht: Fotos, die auf deinem Gerät bleiben, Kamera, Google ML Kit und anonyme Nutzungsdaten.",
    },
    idphotoSupport: {
      title: "Support - iRana ID Photo | iRana Labs",
      description:
        "Hilfe zu iRana ID Photo: dein erstes Pass-, Visum- oder Ausweisfoto, was die Prüfungen bedeuten, bearbeitete Fotos, Druck in der richtigen Größe.",
    },
  },
  lens: {
    catalog: {
      kicker: "Kamera-Begleiter für iPhone und iPad",
      title: "iRana Lens",
      description:
        "Mach aus einem iPhone oder iPad eine Live-Kamera im lokalen Netzwerk für iRana Cams. Füge sie mit einem 6-stelligen Code hinzu. Nichts einzutippen.",
      meta: "Kamera im lokalen Netzwerk",
      camsLink: "Noch ein iPhone oder iPad übrig? Mach daraus eine Kamera mit {lens}.",
    },
    page: {
      eyebrow: "Kamera-Begleiter für iPhone und iPad",
      title: ["Sieh das Bild,", "bevor du streamst."],
      lead:
        "Mach aus deinem iPhone oder iPad eine Live-Kamera im lokalen Netzwerk für iRana Cams. Füge sie dort hinzu, vergleiche einen 6-stelligen Code, tippe auf Allow, und der Stream beginnt.",
      downloadBadgeAlt: "iRana Lens im App Store laden",
      socialImageAlt: "iRana Lens: Mach aus einem iPhone oder iPad eine Live-Kamera für iRana Cams.",
      appIconAlt: "iRana-Lens-App-Symbol",
      supportLink: "Support erhalten",
      privacyLink: "Datenschutzerklärung lesen",
      appDetailsLabel: "App-Details",
      pills: ["iOS/iPadOS 17+", "iPhone und iPad", "Funktioniert mit iRana Cams"],
      exploreProduct: "iRana Lens entdecken",
      platformTabsLabel: "Screenshot-Plattform auswählen",
      featuresEyebrow: "Was die App kann",
      featuresHeading: "Ein Kamera-Begleiter, bereit, wenn du es bist.",
      featuresLead:
        "Lens arbeitet über WLAN mit iRana Cams zusammen. Es braucht weder ein Konto noch ein vom Entwickler betriebenes Cloud-Relay.",
      features: [
        {
          title: "Mit einem Code hinzufügen",
          text: "Lens erscheint in iRana Cams im selben WLAN. Prüfe, ob beide Bildschirme denselben 6-stelligen Code zeigen, und tippe auf Allow. Du musst keine Adressen oder Passwörter eintippen.",
        },
        {
          title: "Standard: ONVIF und RTSP",
          text: "Lens funktioniert nach kurzer Einrichtung auch mit kompatiblen Kamera-Apps, NVRs und VLC.",
        },
        {
          title: "Wähle deinen Stream",
          text: "Richte Haupt- und Sub-Profil mit H.264 oder H.265, Auflösung und Bildrate ein. Änderungen gelten sofort. Optionaler AAC-Ton in Mono ist standardmäßig aus.",
        },
        {
          title: "Kommt von selbst zurück",
          text: "Fällt das WLAN aus, streamt Lens wieder, sobald es zurück ist, und Kamera und Mikrofon erholen sich nach Unterbrechungen.",
        },
        {
          title: "Passe es an",
          text: "Lens benennt sich nach deinem Gerät, und du kannst den Namen ändern. Wähle helles oder dunkles Erscheinungsbild und eine Akzentfarbe, oder starte den Stream, sobald Lens geöffnet wird.",
        },
        {
          title: "Kontrolle bleibt auf dem Gerät",
          text: "Es ist kein Konto nötig. Das Streaming-Passwort liegt im Schlüsselbund des Geräts, und das Video geht an Zuschauer in deinem lokalen Netzwerk.",
        },
      ],
      platforms: [
        {
          eyebrow: "Auf dem iPhone",
          heading: "Eine Live-Kamera in deiner Tasche.",
          lead: "Sieh das Live-Kamerabild auf dem iPhone. Erlaube iRana Cams einmal, und der Stream läuft über dein lokales Netzwerk.",
        },
        {
          eyebrow: "Auf dem iPad",
          heading: "Ein größerer Bildschirm für deine Kamera.",
          lead: "Nutze ein iPad als feste Kamera und streame über dein lokales WLAN zu iRana Cams.",
        },
      ],
      artNote: "Das Kamerabild in diesen Screenshots ist ein Beispielbild.",
      connectEyebrow: "Zwei Wege zum Zuschauen",
      connectHeading: "Funktioniert wie eine normale IP-Kamera.",
      connectLead:
        "Lens streamt über ONVIF und RTSP und passt so zu deinen anderen IP-Kameras. Lass Lens auf dem Kameragerät geöffnet, während du zuschaust.",
      connectCams: {
        title: "iRana Cams: nahtlos",
        text: "Lens erscheint in iRana Cams im selben WLAN. Vergleiche den 6-stelligen Code, tippe auf Allow, und der Stream beginnt. Nichts einzutippen.",
      },
      connectOther: {
        title: "Andere Apps und NVRs: etwas Einrichtung",
        text: "Starte den Stream in Lens und füge die Kamera dann in einer kompatiblen App oder einem NVR hinzu, mit der ONVIF- oder RTSP-Adresse, dem Benutzernamen und dem Passwort aus Lens.",
        linkText: "So richtest du es ein",
      },
      privacyHeading: "Dein Video bleibt in deinem Netzwerk",
      privacyText:
        "Video und optionaler Ton gehen direkt an kompatible Zuschauer in deinem lokalen Netzwerk. Lens verwendet kein vom Entwickler betriebenes Cloud-Relay.",
      privacyCalloutLink: "So geht iRana Lens mit Daten um",
      worksWithCams: "Lens funktioniert mit {cams}.",
    },
    shots: [
      ["Lens auf dem {device} streamt einen Blick in den Garten, mit LIVE-Anzeige und einem Zuschauer", "Streame Live-Video über dein WLAN."],
      ["Lens auf dem {device} fragt nach dem Vergleich eines sechsstelligen Codes, ob ein Zuschauer erlaubt wird", "In Sekunden hinzugefügt: Code vergleichen und auf Allow tippen."],
      ["Lens auf dem {device} bestätigt, dass die Kamera hinzugefügt wurde und der Stream läuft", "Einmal erlauben, sofort zuschauen."],
      ["Lens auf dem {device} im dunklen Erscheinungsbild während des Streamens", "Funktioniert über ONVIF und RTSP mit anderen Kamera-Apps."],
      ["Lens-Einstellungen auf dem {device} für Kameraname, Streaming und Sicherheit", "Einfache Einstellungen, sofort wirksam."],
      ["Lens-Videoeinstellungen auf dem {device} für Haupt- und Sub-Stream", "H.264 oder H.265, bis zu 1080p bei 30 fps."],
    ],
  },
  desk: {
    catalog: {
      kicker: "Remote Desktop für iPhone und iPad",
      title: "iRana Desk",
      description:
        "Sieh und steuere deinen Mac vom iPhone oder iPad, zu Hause oder über Tailscale von überall. Kein Konto, kein Relay-Server, keine Werbung. Verbindet sich auch mit Linux, Windows und anderen VNC-Computern.",
      meta: "Remote Desktop für den Mac",
    },
    page: {
      eyebrow: "Remote Desktop für iPhone und iPad",
      title: ["Dein Mac,", "in deiner Tasche."],
      lead:
        "iRana Desk verbindet sich mit der in macOS integrierten Bildschirmfreigabe. Sieh den Bildschirm deines Macs, klicke, tippe und kopiere Text hin und her, vom iPhone oder iPad aus. Es verbindet sich auch mit Linux, Windows und anderen Computern, auf denen ein VNC-Server läuft.",
      downloadBadgeAlt: "iRana Desk im App Store laden",
      socialImageAlt: "iRana Desk: Dein Mac, in deiner Tasche. Die Liste gespeicherter Macs und Macs in der Nähe auf dem iPhone.",
      appIconAlt: "iRana-Desk-App-Symbol",
      exploreProduct: "iRana Desk entdecken",
      supportLink: "Support erhalten",
      privacyLink: "Datenschutzerklärung lesen",
      appDetailsLabel: "App-Details",
      pills: ["iOS/iPadOS 17+", "iPhone und iPad", "Macs und VNC-Server"],
      platformTabsLabel: "Screenshot-Plattform auswählen",
      platforms: [
        {
          eyebrow: "Auf dem iPhone",
          heading: "Dein Mac, direkt in deiner Hand.",
          lead: "Dreh dein iPhone quer für den ganzen Bildschirm, mit Trackpad, einer Tastatur mit Mac-Tasten und der Zwischenablage.",
        },
        {
          eyebrow: "Auf dem iPad",
          heading: "Ein großer Bildschirm für deinen Mac.",
          lead: "Arbeite per Touch oder mit Tastatur, Maus oder Trackpad am iPad an deinem Mac, vom Sofa oder von unterwegs.",
        },
      ],
      artNote: "Die Schreibtische und Computer in diesen Screenshots sind Beispiele.",
      featuresEyebrow: "Was die App kann",
      featuresHeading: "Für Touch gemacht, für deinen Mac gebaut.",
      featuresLead:
        "Desk verbindet sich direkt mit deinen Computern. Du musst kein Konto anlegen, und kein Server von uns steht dazwischen.",
      features: [
        {
          title: "Mit deinem Mac-Account anmelden",
          text: "Nutze Benutzernamen und Passwort eines Accounts auf dem Mac, so wie es die Bildschirmfreigabe des Macs selbst tut. Ein VNC-Passwort funktioniert auch.",
        },
        {
          title: "Macs in der Nähe finden",
          text: "Macs mit aktivierter Bildschirmfreigabe erscheinen im selben Netzwerk unter Nearby. Jeden anderen Computer fügst du über seinen Namen oder seine Adresse hinzu.",
        },
        {
          title: "Trackpad oder direktes Tippen",
          text: "Bewege den Zeiger wie auf dem Trackpad eines Laptops, oder klicke dort, wo du tippst. Zoome mit zwei Fingern, scrolle durch Ziehen mit zwei Fingern, und halte gedrückt für einen Rechtsklick.",
        },
        {
          title: "Eine Tastatur mit Mac-Tasten",
          text: "Control, Option, Umschalt und Command bleiben für die nächste Taste gedrückt, und Esc, Tab, Pfeil- und Funktionstasten sind einen Tipp entfernt. Ein Tippen mit drei Fingern zeigt die Tastatur.",
        },
        {
          title: "Zwischenablage in beide Richtungen",
          text: "Kopiere Text auf dem Mac und füge ihn auf deinem Gerät ein, oder umgekehrt. Auf anderen Computern tippt Type the clipboard den Text für dich ein.",
        },
        {
          title: "Tastatur und Trackpad am iPad",
          text: "Nutze am iPad eine Hardware-Tastatur, Maus oder ein Trackpad, mit Zeigerbewegung, Tasten und flüssigem Scrollen.",
        },
      ],
      connectEyebrow: "Zwei Wege zur Verbindung",
      connectHeading: "Zu Hause oder überall.",
      connectLead:
        "Desk spricht direkt mit deinen Computern. Dein Bildschirm läuft nie über einen Server von uns.",
      connectHome: {
        title: "In deinem Heimnetzwerk",
        text: "Aktiviere die Bildschirmfreigabe auf dem Mac. Er erscheint in Desk unter Nearby, und du meldest dich mit deinem Mac-Account an.",
      },
      connectAway: {
        title: "Unterwegs, mit Tailscale",
        text: "Installiere Tailscale, ein kostenloses privates Netzwerk für deine eigenen Geräte, auf dem Mac und auf deinem iPhone oder iPad. Füge den Mac dann mit seinem Tailscale-Namen hinzu.",
        linkText: "So richtest du es ein",
      },
      privacyHeading: "Dein Bildschirm bleibt zwischen deinen Geräten",
      privacyText:
        "Desk hat kein Konto, keine Werbung und keinen Relay-Server. Passwörter liegen im Schlüsselbund deines Geräts. Nutzungsdaten werden nur geteilt, wenn du das einschaltest.",
      privacyCalloutLink: "So geht iRana Desk mit Daten um",
    },
    shots: [
      ["iRana Desk auf dem {device} zeigt einen Mac-Schreibtisch mit einem Dokument und einem Diagramm", "Sieh und steuere den ganzen Bildschirm."],
      ["iRana Desk auf dem {device} listet gespeicherte Computer mit einer Vorschau jedes Bildschirms", "Alle deine Macs, einen Tipp entfernt."],
      ["iRana Desk auf dem {device} mit geöffnetem schwebendem Sitzungsmenü über einem Mac-Schreibtisch", "Alle Bedienelemente in einem Menü."],
      ["iRana Desk auf dem {device} listet Macs, die im lokalen Netzwerk gefunden wurden", "Findet die Macs in deinem WLAN."],
      ["iRana Desk auf dem {device} erklärt, dass kein Konto, kein Relay und keine Werbung nötig sind", "Kein Konto. Kein Relay. Keine Werbung."],
    ],
  },
};
