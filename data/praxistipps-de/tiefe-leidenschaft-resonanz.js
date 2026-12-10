const { shell, pageHeader, relatedLinks, bookTip } = window.__kh;

const BOX = "max-width:100%;margin-top:1.4rem;";
const GOLD = "max-width:100%;margin-top:1.4rem;background:rgba(180,120,0,0.07);border-left:3px solid var(--gold);padding:1rem 1.2rem;border-radius:8px;";
const H2 = "font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);";
const H3 = "font-size:1rem;font-weight:700;margin:1.1rem 0 .3rem;color:var(--ink);";

const abschnitt = (titel, inhalt, stil = BOX) => `
      <div class="vb-section" style="${stil}">
        <h2 style="${H2}">${titel}</h2>
        ${inhalt}
      </div>`;

const p = (text) => `<p class="vb-intro" style="margin-bottom:.8rem;">${text}</p>`;

const TYPEN = [
  {
    titel: "Typ 1: Zorn und die Wunde des Unvollkommenen",
    mittel: "Platinum metallicum",
    wunde: "Hinter dem moralischen Zorn und Groll der Eins liegt oft die tiefe Erfahrung, nicht ›richtig‹ oder nicht ›gut genug‹ zu sein. Oder die Eins findet eine Welt vor, in der das Edle und Reine immer wieder entstellt wird.",
    bild: "In der Zuspitzung stellt sich Platinum kühl und unberührbar über die Welt. Innere Distanz und ein schneidendes Erhabenheitsgefühl treten auf, sobald Verletzbarkeit oder Unzulänglichkeit drohen.",
    se: "Hier zeigt sich das Thema stark über Sorge und genaue Selbstkontrolle. Ordnung, Sauberkeit und Korrektheit im eigenen Lebensbereich sollen Fehler und Angriffsflächen vermeiden. Kippt es unter Druck, entsteht eine verbissene, unnachgiebige Strenge gegen sich selbst und die nächste Umgebung. Die kühle Überlegenheit bleibt dabei oft hinter angespannter Sorge verborgen.",
    so: "Im sozialen Kanal tritt das Platinum-Muster besonders offen hervor: als unnahbare, geistige oder moralische Überlegenheit gegenüber Missständen, Gepflogenheiten oder der ›unvollkommenen‹ Mehrheit. Der Groll richtet sich auf das, was in Gruppe oder Gesellschaft als fehlerhaft, oberflächlich oder minderwertig erscheint.",
    sx: "Beim sexuellen Subtyp wird die Dynamik hitziger und fordernder. Der Anspruch an Reinheit, Richtigkeit und Vollkommenheit richtet sich auf die nahe Beziehung und das Gegenüber. Enttäuscht der andere Mensch den inneren Maßstab, kann aus dem Groll eine scharfe Abwertung oder Zurückweisung werden. So wahrt die Eins ihre innere Unberührbarkeit.",
    frage: "Wo soll die Strenge vor dem Gefühl schützen, selbst nicht gut genug zu sein?"
  },
  {
    titel: "Typ 2: Stolz und die Wunde der Verlassenheit",
    mittel: "Hyoscyamus niger",
    wunde: "Der Stolz der Zwei stützt sich häufig auf das Geben, das Helfen und das Erfüllen fremder Wünsche. Darunter liegt oft die Urangst, ohne Gegenleistung oder Wertschätzung nicht geliebt, nicht gesehen oder zurückgelassen zu werden.",
    bild: "Zerbricht die stolze Fassade unter starkem Druck, legt Hyoscyamus die ungeschützte Bedürftigkeit frei: Eifersucht, Verlustpanik, Misstrauen und ein drängendes, manchmal grenzüberschreitendes Ringen um Zuwendung.",
    se: "Zunächst zeigt sich eine weiche, auf Schutz und Versorgung gerichtete Haltung, die sich über Fürsorge und Anpassung Rückhalt sichert. Geraten Nähe und Geborgenheit ins Wanken, kann die Verlustangst in ein klammerndes, empfindliches oder gekränktes Festhalten an vertrauter Zuwendung umschlagen.",
    so: "Hier geht es stark um Sichtbarkeit, Einfluss, Großzügigkeit und das Bedürfnis, im Kreis anderer unentbehrlich und geschätzt zu sein. Wird diese Stellung übersehen oder infrage gestellt, zeigt sich die Hyoscyamus-Spannung als gekränkter Stolz, Eifersucht auf Rivalen oder übersteigertes Werben um Aufmerksamkeit.",
    sx: "Das Muster verdichtet sich auf die Zweierbeziehung und die Anziehung. Das Werben um ausschließliche Nähe ist leidenschaftlich und oft dramatisch. Drohen Ablehnung oder der Verlust der Sonderstellung, können Eifersucht, Besitzanspruch und impulsive, grenzüberschreitende Reaktionen besonders heftig durchbrechen.",
    frage: "Was geschieht, wenn das Geben nicht erwidert wird?"
  },
  {
    titel: "Typ 3: Eitelkeit und die Wunde der Bedeutungslosigkeit",
    mittel: "Tarentula hispanica",
    wunde: "Eitelkeit meint im Enneagramm, sich mit dem äußeren Bild, der Rolle und der Wirkung gleichzusetzen. Darunter liegt häufig die Angst, ohne Leistung, Erfolg oder Sichtbarkeit wertlos oder unsichtbar zu sein.",
    bild: "Tarentula spiegelt eine rastlose, unruhige Getriebenheit: ein fiebriges In-Bewegung-bleiben-Müssen und die Flucht vor innerer Leere und Stillstand.",
    se: "Hier äußert sich das weniger als laute Selbstdarstellung. Die Drei ist unermüdlich tüchtig, arbeitet effizient und hakt Aufgaben ab, um Sicherheit und Funktionsfähigkeit zu gewährleisten. Unter starkem Druck erträgt sie Ruhepausen kaum, und der eigene Wert bleibt an ständiges Tun gekoppelt.",
    so: "Die ruhelose Beschleunigung zeigt sich deutlich im Streben nach Prestige, Status, Anerkennung und gesellschaftlichem Erfolg. Das Tarentula-Muster erscheint als getriebenes Mithalten- und Vorneweggehen-Müssen. Das Gefühl, den Anschluss oder die Sichtbarkeit zu verlieren, löst tiefe Unruhe aus.",
    sx: "Die Dynamik richtet sich auf Ausstrahlung, Attraktivität, Charisma und die Resonanz im Blick des anderen. In der Zuspitzung entsteht eine bewegte, manchmal ruhelose Anpassung an das, was fasziniert und begeistert, um nicht an Wirkung und Anziehung zu verlieren.",
    frage: "Was wird spürbar, wenn nichts mehr zu leisten ist?"
  },
  {
    titel: "Typ 4: Neid und die Wunde des Verlusts",
    mittel: "Ignatia amara",
    wunde: "Der Neid der Vier wurzelt im schmerzhaften Gefühl, dass anderen eine selbstverständliche Fülle oder Zugehörigkeit zufällt, während im eigenen Erleben etwas Wesentliches fehlt oder verloren ging. Daraus entsteht Entfremdung.",
    bild: "Ignatia trifft den tiefen, oft stillen Seelenschmerz über Enttäuschung und Verlust, den Bruch zwischen innerem Ideal und äußerer Wirklichkeit und plötzliche Umschläge zwischen Sehnsucht, Gram und Abwehr.",
    se: "Die Wunde zeigt sich oft als stoische, zähe Selbstgenügsamkeit: Mangel oder Schmerz werden still ausgehalten, ohne nach außen zu klagen. Unter starker Belastung erscheint Ignatia als innere Schwere, stiller Kummer und tiefes Festhalten an dem, was unerreichbar oder verloren scheint.",
    so: "Die schmerzhafte Empfindsamkeit tritt im Vergleich mit der Gruppe hervor, häufig gefärbt von Scham, vom Gefühl des Andersseins oder Zu-wenig-Seins und von stiller Trauer. Der Schmerz über das Nicht-Dazugehören wird tief verinnerlicht und oft als Zeichen besonderer Tiefe erlebt.",
    sx: "Hier wird das Thema dramatischer, direkter und konfliktreicher. Die Sehnsucht nach vollkommener Verschmelzung und die schmerzhafte Enttäuschung liegen dicht beieinander. In der Zuspitzung zeigen sich starke Stimmungsschwankungen, Vorwurf oder das Ringen darum, wirklich und unbedingt gesehen zu werden.",
    frage: "Was fehlt scheinbar, und seit wann?"
  },
  {
    titel: "Typ 5: Geiz und die Wunde der Überwältigung",
    mittel: "Stramonium",
    wunde: "Der Geiz der Fünf betrifft Zeit, Energie, Gefühl und innere Kraftreserven. Dahinter steht oft die Erfahrung, dass Nähe, Anforderungen oder eine unberechenbare Welt das eigene Selbst überfordern oder überwältigen können.",
    bild: "Stramonium macht die tiefe, archaische Angst vor Dunkelheit, Alleinsein und Schutzlosigkeit in einer bedrohlich oder chaotisch erlebten Welt sichtbar, wenn die Distanz nicht mehr schützt.",
    se: "Am unmittelbarsten zeigt sich das Thema im Rückzug in den eigenen geschützten Raum, im sparsamen Umgang mit Energie und in klaren Grenzen gegenüber äußeren Ansprüchen. Wird diese Schutzmauer durchbrochen, tritt die Angst vor Überflutung und Wehrlosigkeit besonders stark hervor.",
    so: "Die soziale Fünf schützt sich stärker durch Beobachtung, Zurückhaltung und geistige oder fachliche Distanz zu den Erwartungen der Gruppe. Gerät diese innere Ordnung ins Wanken, zeigt sich die tiefe Unsicherheit, wie man sich in einer unüberschaubaren sozialen Welt behaupten soll, ohne sich zu verlieren.",
    sx: "Die Fünf wünscht sich intensive, zugleich sehr empfindliche und begrenzte Nähe zu einem ausgewählten Gegenüber. Die Stramonium-Dynamik äußert sich in der Spannung zwischen der Sehnsucht nach einem sicheren Raum voller Licht und Vertrauen und der Angst, in enger Verbindung vereinnahmt oder überwältigt zu werden.",
    frage: "Was wird zu viel, und wohin geht dann der Rückzug?"
  },
  {
    titel: "Typ 6: Furcht und die Wunde des Haltverlusts",
    mittel: "Opium",
    wunde: "Die Furcht der Sechs nährt sich aus der Suche nach Orientierung, Verlässlichkeit und Halt. Das zugrunde liegende Trauma hängt häufig mit plötzlicher Unsicherheit, erschüttertem Vertrauen, Verrat oder dem Gefühl zusammen, allein dazustehen.",
    bild: "Überrollt ein überwältigender Schreck oder Schock die innere Wachsamkeit, beschreibt Opium den Umschlag in Erstarrung, Betäubung und schützende Abgeschnittenheit.",
    se: "Im Vordergrund steht die Suche nach Wärme, Schutz, verlässlichen Bindungen und greifbarer Sicherheit. Bricht diese Geborgenheit plötzlich weg oder eskaliert eine Bedrohung, kann Opium als schockartige Erstarrung und innere Taubheit hervortreten, damit der Schmerz nicht ganz gespürt werden muss.",
    so: "Die soziale Sechs orientiert sich stark an Regeln, Pflichten, Treue zur Gruppe und klaren Anhaltspunkten, um die Unsicherheit zu bändigen. Bei tiefem Vertrauensbruch oder Überforderung durch widersprüchliche Anforderungen kann sie in ein mechanisches, wie betäubtes Weiterfunktionieren kippen.",
    sx: "Die Angst tritt oft gegenteilig auf, prüfend und herausfordernd, um der Unsicherheit mit Stärke und Konfrontation zu begegnen. Stößt auch diese Abwehr an ihre Grenze, bildet Opium den tiefen Gegenpol: plötzliche Lähmung oder inneres Abschalten.",
    frage: "Woran hält sich dieser Mensch, und was geschieht, wenn dieser Halt wegbricht?"
  },
  {
    titel: "Typ 7: Völlerei und die Wunde der Einengung",
    mittel: "Belladonna",
    wunde: "Völlerei meint hier die unstillbare Suche nach neuen Reizen, Möglichkeiten und Erfahrungen. Darunter liegt oft die Scheu vor Enge, Festlegung, Schmerz oder innerer Leere.",
    bild: "Belladonna zeigt in der Zuspitzung eine hitzige, ungebremste Steigerung: starke innere Erregung und Übersteuerung, in der Impulse heftig auflodern und jede Begrenzung als zu eng erlebt wird.",
    se: "Das Thema äußert sich über den Hunger nach Genuss, gutem Essen in Fülle, Beweglichkeit und praktischen Vorteilen, um Enge oder Mangel fernzuhalten. In extremen Phasen kann daraus ein unruhiges, überhitztes Zugreifen auf Reize werden, sobald Routinen als Fessel empfunden werden.",
    so: "Die soziale Sieben verbindet ihre Offenheit und Ideenfreude häufig mit Gemeinschaft, Idealismus oder dem Wunsch, andere zu begeistern und mitzunehmen. Wird der Raum durch starre Vorgaben oder Enttäuschungen zu eng, kann sich Ungeduld und hitzige Auflehnung gegen die Begrenzung zeigen.",
    sx: "Die Belladonna-Intensität zeigt sich unverhüllt als glühende Begeisterung, Faszination und Vorwärtsdrang. Grenzen und zähe Wirklichkeiten werden rasch übersprungen, solange der Rausch der neuen Möglichkeit trägt, bis plötzlich Ernüchterung oder Erschöpfung eintritt.",
    frage: "Was soll nicht gespürt werden, während schon das Nächste lockt?"
  },
  {
    titel: "Typ 8: Wollust und die Wunde der Ohnmacht",
    mittel: "Veratrum album",
    wunde: "Wollust, auch Exzess genannt, meint den drängenden Überschuss an Intensität, Kraft und Direktheit. Darunter liegen oft Verletzungen der eigenen Selbstbestimmung, Ohnmacht, Grenzverletzungen oder das Erleben, ausgeliefert gewesen zu sein.",
    bild: "Veratrum album spiegelt die Krise von Macht, Rang und Kontrolle, besonders dort, wo ein starker Anspruch auf Stärke, Führung oder Geltung auf plötzlichen Verlust, Erschöpfung oder Herabsetzung trifft.",
    se: "Die Kraft richtet sich auf materielle Unabhängigkeit, Selbstversorgung und die Verteidigung des eigenen Reviers. Werden die Handlungsfähigkeit oder die materielle Grundlage bedroht, kann die Veratrum-Dynamik als tiefe Erschütterung und verzweifeltes Ringen um Kontrolle hervortreten.",
    so: "Die soziale Acht zeigt sich oft als schützende, führende oder solidarische Kraft im Kreis der eigenen Leute. Erlebt sie dort Verrat, Entmachtung oder den Verlust von Einfluss und Rang, wird die Veratrum-Resonanz besonders deutlich: Die gewohnte Führungs- und Schutzrolle bricht schmerzhaft zusammen.",
    sx: "Die Dynamik äußert sich in kompromissloser Direktheit, Leidenschaft und dem Wunsch nach voller Gegenwart und Einfluss im nahen Kontakt. Drohen in der Beziehung Ohnmacht, Zurückweisung oder Kontrollverlust, schlägt die Spannung scharf und tief durch.",
    frage: "Wann wurde Stärke notwendig, um nicht ausgeliefert zu sein?"
  },
  {
    titel: "Typ 9: Trägheit und die Wunde des Nicht-Zählens",
    mittel: "Cannabis indica",
    wunde: "Die Trägheit der Neun ist eine seelische Selbstvergessenheit: Sie stellt den eigenen Impuls zurück, um den Frieden zu wahren. Dahinter steht oft die Erfahrung, dass eigene Bedürfnisse wenig Gewicht hatten oder dass Konflikt als trennend erlebt wurde.",
    bild: "Cannabis indica zeigt auf der Ebene tiefer Entgrenzung, wie Grenzen, Zeitgefühl und die eigene Ich-Kontur verschwimmen, bis hin zu weitgehender Selbstauflösung oder Entrückung.",
    se: "Oft sind es behagliche Routinen, Essen, Ruhe oder gewohnte Abläufe, die den eigenen Impuls sanft dämpfen und innere Reibung vermeiden. In extremer Ausprägung kann daraus eine träge, wie betäubte Schwerfälligkeit werden, in der das eigene Begehren kaum noch spürbar ist.",
    so: "Die soziale Neun zeigt sich oft über Zugehörigkeit, Mitmachen, harmonische Einordnung und unermüdliche Betriebsamkeit für die Gemeinschaft. Hinter dieser Geschäftigkeit kann die Cannabis-artige Selbstvergessenheit liegen: das stille Sich-Verlieren in den Erwartungen und Bewegungen der Gruppe.",
    sx: "Im Vordergrund steht die Sehnsucht nach tiefer Verbindung und Verschmelzung. In der Zuspitzung kann die Grenze zwischen dem eigenen Selbst und dem Partner so weit verfließen, dass eigene Wünsche, Wut oder Abgrenzung kaum noch als eigene wahrgenommen werden.",
    frage: "Wo ist im Mitgehen der eigene Wunsch verloren gegangen?"
  }
];

const typAbschnitt = (t, i) => abschnitt(t.titel, `
        <p class="vb-intro" style="margin-bottom:.8rem;"><strong>Mittelbild: ${t.mittel}</strong></p>
        ${p(`<strong>Leidenschaft und Kernwunde.</strong> ${t.wunde}`)}
        ${p(`<strong>Wenn die Kompensation nicht mehr trägt.</strong> ${t.bild}`)}
        <h3 style="${H3}">Selbsterhaltung (SE${i + 1})</h3>
        ${p(t.se)}
        <h3 style="${H3}">Sozial (SO${i + 1})</h3>
        ${p(t.so)}
        <h3 style="${H3}">Sexuell (SX${i + 1})</h3>
        ${p(t.sx)}
        <p class="vb-intro" style="margin-bottom:0;font-style:italic;">Leise Frage für die Fallarbeit: ${t.frage}</p>`);

const klapp = (titel, inhalt) => `
        <details style="border:1px solid var(--line);border-radius:12px;overflow:hidden;">
          <summary style="display:flex;align-items:center;gap:0.75rem;padding:1rem 1.2rem;cursor:pointer;
                          background:var(--paper);list-style:none;user-select:none;font-weight:700;
                          font-size:0.95rem;color:var(--ink);">
            <span style="font-size:1.2rem;color:var(--copper);">&#9672;</span>
            <span style="flex:1;">${titel}</span>
            <span style="font-size:0.75rem;color:var(--muted);">&#9660;</span>
          </summary>
          <div style="padding:1rem 1.2rem 1.2rem;">${inhalt}</div>
        </details>`;

const app = (seite, name, text) => `<p style="margin:0 0 .9rem;"><a href="https://www.verlagshausrathmer.com/${seite}.html" target="_blank" rel="noopener" style="font-weight:700;">${name}</a><br><span style="font-size:.9rem;color:var(--muted);">${text}</span></p>`;

export function tiefeLeidenschaftResonanzPage() {
  return shell(`
    ${pageHeader("praxistipps-heilpraktiker")}
    <section class="narrow">
      <button class="ghost-link" data-route="praxistipps-heilpraktiker" style="margin-bottom:1rem;">← Zurück zu Praxistipps</button>
      <p class="eyebrow">Werkzeuge · Praxistipps vom Heilpraktiker</p>
      <h1 class="h1--tip">Tiefe Leidenschaft, Urtrauma und dekompensierte Resonanz: Eine homöopathisch-enneagrammatische Synthese für die Typen 1 bis 9 im Spiegel der Instinktvarianten (SE, SO, SX)</h1>
      <p class="lead-small">Viele Zuordnungen im Enneagramm setzen beim sichtbaren Verhalten an, bei Abwehrstrategien oder bewussten Motiven. Dieser Tipp schaut eine Schicht tiefer: auf die Leidenschaft des Enneagrammtyps, auf die Wunde darunter und auf neun homöopathische Arzneimittelbilder, die bei starker innerer Zerrüttung in Resonanz treten.</p>

      <div class="psycho-img-wrap" style="margin-top:1rem;">
        <img src="./assets/schaubilder/tiefe-leidenschaft-resonanz/tiefe-leidenschaft-resonanz.jpg" alt="Neun stehende Steine im Halbkreis auf einer Bergwiese im Morgenlicht, davor ein kleiner Teich. Auf einem flachen Fels liegen ein braunes Fläschchen, ein Stößel und ein heller Stein." class="psycho-img" loading="lazy" />
      </div>

      ${abschnitt("Wichtiger Hinweis", `<p class="vb-intro" style="margin-bottom:0;">Dieser Tipp gehört zur Fallarbeit. Er ist keine Anleitung zur Selbstbehandlung und ersetzt weder ärztliche noch psychotherapeutische oder heilpraktische Behandlung. Die genannten Mittel bitte nicht auf eigene Faust einnehmen. Welches Mittel infrage kommt, entscheidet sich am einzelnen Menschen, nicht allein am Enneagrammtyp.</p>`, GOLD)}

      ${abschnitt("Leidenschaft, Urtrauma und Mittelbild", `
        ${p("Eine Zuordnung greift zu kurz, wenn sie einen Menschen auf eine feste Rolle oder ein äußeres Merkmal festlegt. Im Enneagramm ist die <strong>Leidenschaft</strong> der unbewusste, drängende Spannungszustand, aus dem heraus sich Abwehr und Anpassung organisieren.")}
        ${p("Darunter liegt häufig ein <strong>Urtrauma</strong>, eine existentielle Kernwunde: ein frühes oder tief angelegtes Erleben von Ohnmacht, Trennung, Beschämung, Verlassenheit, Einengung oder Kontrollverlust. Dagegen baut die Persönlichkeit ihr Schutzsystem auf.")}
        <p class="vb-intro" style="margin-bottom:0;">In der Homöopathie zeigt sich die Aussagekraft eines <strong>Mittelbildes</strong> oft dann, wenn die gewohnten Kompensationen nicht mehr tragen. Gerät ein Mensch in eine akute Krise oder Überflutung, bricht also seine Ordnung zusammen (er <strong>dekompensiert</strong>), treten Muster hervor, die im Alltag verdeckt oder gebändigt bleiben.</p>`)}

      ${abschnitt("Die drei Instinktkanäle", `
        ${p("Wie sich die Tiefendynamik zeigt, hängt vom Instinktkanal ab, durch den sie läuft.")}
        <ul class="vb-intro" style="margin:0;padding-left:1.2rem;">
          <li style="margin-bottom:.5rem;"><strong>Selbsterhaltung (SE):</strong> körperliche Unversehrtheit, Vorräte, Rückzug, Sicherheit, Gewohnheiten und der Schutz des eigenen Raums.</li>
          <li style="margin-bottom:.5rem;"><strong>Sozial (SO):</strong> Zugehörigkeit, Rang, Sichtbarkeit, moralische oder kulturelle Einordnung, Anerkennung und Rollen in der Gemeinschaft.</li>
          <li><strong>Sexuell (SX):</strong> unmittelbare Resonanz, Intensität, Anziehung, Grenzüberschreitung oder Verschmelzung. Er reagiert besonders stark auf Nähe, Reibung und den Verlust von Intensität.</li>
        </ul>`)}

      ${TYPEN.map(typAbschnitt).join("")}

      ${abschnitt("Was die Instinktvarianten sichtbar machen", `
        ${p("Ein homöopathisches Resonanzbild berührt auf der Ebene von Leidenschaft und Urtrauma einen gemeinsamen Wesenskern. Seine konkrete Lebensform gewinnt es erst durch den Instinktkanal.")}
        ${p("<strong>SE</strong> verankert das Thema in Schutz, Vorräten, Gewohnheiten und der Frage, ob man sicher und unversehrt bleibt: von der genauen Sorge der SE1 über den Rückzug der SE5 und die Schockstarre der SE6 bis zur behaglichen Dämpfung der SE9.")}
        ${p("<strong>SO</strong> verlegt den Brennpunkt auf Status, Zugehörigkeit, Einordnung und Sichtbarkeit: von der erhabenen Distanz der SO1 über den rastlosen Statusdrang der SO3 und den stillen Gram der SO4 bis zur Macht- und Rangkrise der SO8.")}
        <p class="vb-intro" style="margin-bottom:0;"><strong>SX</strong> spitzt die Dynamik in Anziehung, Grenzüberschreitung und Verschmelzung zu: von der eifersüchtigen Nähe der SX2 über die glühende Intensität der SX7 bis zur grenzauflösenden Verschmelzung der SX9.</p>`)}

      ${abschnitt("Für die Fallarbeit", `
        ${p("Das Modell verbindet die Tiefe des Enneagramms (Leidenschaft, Kernwunde, Instinktvariante) mit dem, was die homöopathische Materia Medica, also die Arzneimittellehre, über Ausnahmezustände und Reaktionen beschreibt. Verstanden werden will es als Orientierungsrahmen, nicht als Schema. Nach dem Ähnlichkeitsprinzip der Homöopathie, dem Simile, zählt die Ähnlichkeit zwischen Mittelbild und dem einzelnen Menschen.")}
        <ul class="vb-intro" style="margin:0;padding-left:1.2rem;">
          <li style="margin-bottom:.5rem;">Zuerst zuhören: Was trägt im Alltag, und was trägt gerade nicht mehr?</li>
          <li style="margin-bottom:.5rem;">Dann Leidenschaft und Kernwunde ansehen, ohne den Menschen vorschnell auf einen Typ festzulegen.</li>
          <li style="margin-bottom:.5rem;">Den Instinktkanal beachten: SE, SO oder SX.</li>
          <li>Erst danach das Mittelbild prüfen, am ganzen individuellen Bild.</li>
        </ul>`, GOLD)}

      <div style="margin-top:2rem;">
        ${klapp("Vertiefende Literatur von Detlef Rathmer", `
            ${bookTip("enneagramm-homoeopathie-band-1", "Das Grundlagenwerk der Enneagramm-Homöopathie – wie Persönlichkeitstyp und Heilmittelwahl zusammenhängen.", "Enneagramm-Homöopathie – Band 1")}
            <div style="margin-top:.8rem;">${bookTip("enneagramm-homoeopathie-band-2", "Vertiefung und Erweiterung: die 27 Subtypen und ihre homöopathischen Heilmittel.", "Enneagramm-Homöopathie – Band 2")}</div>
            <div style="margin-top:.8rem;">${bookTip("leidenschaft-und-heilung", "27 Subtypen – Leidenschaften, Tugenden und Heilungswege aus der therapeutischen Praxis.", "Leidenschaft und Heilung")}</div>`)}
      </div>

      <div style="margin-top:1rem;">
        ${klapp("Passende Apps von Detlef Rathmer", `
            ${app("enneagramm-repertorium", "Rathmer’s Enneagramm-Homöopathie-Repertorium", "Repertorisations-Software für die Enneagramm-Homöopathie.")}
            ${app("heilung-verstehen-app", "Heilung verstehen", "Wege zur Heilung, Typ für Typ.")}`)}
      </div>

      ${relatedLinks([
        {route:"praxistipps-heilpraktiker", label:"Alle Praxistipps"},
        {route:"praxistipps-heilpraktiker/zwei-wege-ego-selbsterkenntnis", label:"Zwei Wege mit dem Enneagramm"},
        {route:"praxistipps-heilpraktiker/tugenden-alchemistischer-weg", label:"Die Tugenden des Enneagramms"},
      ])}
    </section>
  `);
}
