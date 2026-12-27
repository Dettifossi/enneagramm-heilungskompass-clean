const { shell, pageHeader, relatedLinks, bookTip } = window.__kh;

export function pauschaleRatschlaegePage() {
  return shell(`
    ${pageHeader("praxistipps-heilpraktiker")}
    <section class="narrow">
      <button class="ghost-link" data-route="praxistipps-heilpraktiker" style="margin-bottom:1rem;">← Zurück zu Praxistipps</button>
      <p class="eyebrow">Werkzeuge · Praxistipps vom Heilpraktiker</p>
      <h1 class="h1--tip">Warum pauschale Ratschläge oft scheitern: Verstärkungstyp, Normaltyp und Kontratyp</h1>
      <p class="lead-small">Ein Rat, der einem Menschen hilft, kann den nächsten noch tiefer in sein Muster führen, auch wenn beide denselben Enneagrammtyp haben. Eine Übersicht für alle neun Typen und ihre 27 Subtypen.</p>
      <div class="psycho-img-wrap" style="margin-top:1rem;"><img src="./assets/praxistipps/pauschale-ratschlaege-subtypen-2.jpg" alt="Viele Menschen gehen, sitzen und sprechen in der Morgensonne auf einem steinernen Platz mit Kreis und Sternmuster" style="width:100%;border-radius:12px;" /></div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;background:rgba(180,120,0,0.07);border-left:3px solid var(--gold);padding:1rem 1.2rem;border-radius:8px;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Wichtiger Hinweis</h2>
        <p class="vb-intro" style="margin-bottom:0;">Die Einordnungen dienen der Selbstbeobachtung. Sie sind keine Diagnose und ersetzen weder ärztliche noch heilpraktische oder psychotherapeutische Behandlung. Bei anhaltender Niedergeschlagenheit, Angst oder Überlastung gehört das Gespräch in fachliche Hände.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">1. Der gut gemeinte Rat</h2>
        <p class="vb-intro" style="margin-top:.8rem;">Wer das Enneagramm kennt, leitet Ratschläge gern direkt aus der Leidenschaft ab, der Grundverstrickung eines Typs. Die Neun soll in die Gänge kommen, die Sechs mutiger sein, die Vier nicht so im Leid versinken. Das klingt logisch und hilft in der Praxis doch oft nicht.</p>
        <p class="vb-intro" style="margin-top:.8rem;margin-bottom:0;">Der Grund liegt in den drei Instinkt-Varianten der jeweiligen Grundtypen: selbsterhaltend (SE), sozial (SO) und sexuell (SX). Der führende Instinkt bestimmt mit, wo sich die Leidenschaft abspielt und wie sie nach außen erscheint. Drei Menschen desselben Typs können deshalb sehr verschieden wirken und brauchen Verschiedenes.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">2. Drei Spielarten der Leidenschaft</h2>
        <div style="display:grid;gap:.8rem;margin-top:.8rem;"><div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;"><strong>Verstärkungstyp</strong><p style="margin:.4rem 0 0;font-size:.92rem;color:var(--muted);line-height:1.6;">Zeigt die Leidenschaft des Typs am deutlichsten und unmittelbarsten. Ein Rat, der noch mehr vom Gewohnten verlangt, gießt Öl ins Feuer.</p></div><div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;"><strong>Normaltyp</strong><p style="margin:.4rem 0 0;font-size:.92rem;color:var(--muted);line-height:1.6;">Lebt die Leidenschaft in einer vertrauten, im Alltag oft gut eingespielten Form. Weil sie so normal wirkt, fällt sie leicht gar nicht auf.</p></div><div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;"><strong>Kontratyp</strong><p style="margin:.4rem 0 0;font-size:.92rem;color:var(--muted);line-height:1.6;">Geht gegen die übliche Richtung der eigenen Leidenschaft und sieht dann oft wie das Gegenteil des Typs aus. Wer diesem Menschen rät, noch mehr dagegen anzugehen, verstärkt, was ihn bereits erschöpft.</p></div></div>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">3. Alle neun Typen, alle 27 Subtypen</h2>
        <p class="vb-intro">Tippen Sie auf einen Typ. Jeder Subtyp hat eine kurze Beschreibung, den gut gemeinten Rat, einen hilfreicheren Weg und eine Frage zur Selbstbeobachtung.</p>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Typ 1 · Zorn und Groll</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Die Eins will alles richtig machen. Ihr Zorn zeigt sich selten als offene Wut. Meist spürt man Anspannung, Kritik und einen strengen Maßstab, den sie zuerst an sich selbst anlegt.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SE1 · selbsterhaltend</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normaltyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die selbsterhaltende Eins sorgt sich. Ist der Herd wirklich aus, stimmt die Abrechnung, habe ich an alles gedacht? Der Zorn zeigt sich hier kaum, er steckt im ständigen Bemühen, nichts falsch zu machen. Vor einer Reise wird die Liste dreimal geprüft, und beim Kochen für Gäste darf nichts danebengehen. Nach außen wirkt dieser Mensch freundlich, gewissenhaft und hilfsbereit. Innen meldet sich eine Stimme, die nie ganz zufrieden ist, und der Körper bleibt angespannt, auch am freien Tag.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Schaff dir mehr Struktur.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Eine kleine Unordnung bewusst bis morgen liegen lassen. Dem Körper eine Pause geben, auch wenn die Liste noch offene Punkte hat.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was geschieht wirklich, wenn das heute nicht perfekt wird?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO1 · sozial</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Verstärkungstyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die soziale Eins möchte vorleben, wie es richtig geht. Im Verein, im Team oder in der Familie weiß sie, wie man die Dinge ordentlich macht, und sie hält sich selbst daran. Laut wird sie selten. Ein ruhiger Hinweis, ein Stirnrunzeln oder ein »Eigentlich macht man das so« genügt. Sie setzt sich für eine gute Sache ein und erwartet, dass andere das auch tun. Dass darin Zorn und ein Gefühl von Überlegenheit mitschwingen, bemerkt sie oft erst spät.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Sei noch konsequenter.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Nicht alles fehlerfrei haben müssen, über das eigene Rechthaben auch einmal lachen und eine andere Art gelten lassen.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Muss ich das korrigieren, oder darf es so bleiben?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX1 · sexuell</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Kontratyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die sexuelle Eins brennt. Sie sieht, wie ein geliebter Mensch oder eine Sache sein könnte, und will es dorthin bringen. Sie drängt, verbessert, fordert und wird dabei deutlich, manchmal heftig. Beim Partner etwa: »Du könntest so viel mehr aus dir machen.« Auch Eifersucht kann dazugehören. Weil der Zorn hier offen kommt, halten viele sie für eine Acht. Der Unterschied: Die Eins ist überzeugt, im Recht zu sein und zum Besseren zu drängen.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Lass deine Wut doch einfach raus.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Vor dem Ausbruch langsamer werden. Spüren, welche Enttäuschung oder Sehnsucht unter dem heißen Impuls liegt.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was wünsche ich mir gerade so sehr, dass ich darum kämpfe?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Typ 2 · Stolz</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Die Zwei will gebraucht und geliebt werden. Ihr Stolz sagt: Ich habe viel zu geben und brauche selbst nur wenig.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SE2 · selbsterhaltend</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Kontratyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die selbsterhaltende Zwei sieht man oft nicht als Zwei. Sie ist eher zurückhaltend, vorsichtig mit Nähe und kann kindlich und liebenswert wirken. Sie möchte versorgt und bevorzugt werden, ohne darum zu bitten. Kommt niemand von selbst darauf, ist sie gekränkt und zieht sich zurück. Zugleich fällt es ihr schwer, sich wirklich abhängig zu machen. So schwankt sie zwischen dem Wunsch, gehalten zu werden, und der Sorge, dabei etwas zu verlieren.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Denk auch einmal an dich.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> An sich denkt sie durchaus, nur auf Umwegen. Besser ist es, einen Wunsch offen auszusprechen, statt still zu warten, bis ihn jemand errät.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Worum könnte ich heute offen bitten?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO2 · sozial</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Verstärkungstyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die soziale Zwei steht gern dort, wo die Fäden zusammenlaufen. Sie kennt die richtigen Leute, bringt andere zusammen, gibt Rat und übernimmt Verantwortung. Beim Fest organisiert sie, im Verein sitzt sie bald im Vorstand. Ihre Großzügigkeit ist echt. Zugleich genießt sie es, dass ohne sie wenig läuft. Bleibt der Dank aus oder entscheidet die Gruppe an ihr vorbei, trifft sie das tief.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Bring dich noch mehr ein.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Einmal dabei sein, ohne zu moderieren, zu helfen oder etwas anzubahnen. Zuhören und erleben, dass man auch so dazugehört.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Wer bin ich in diesem Raum, wenn niemand mich braucht?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX2 · sexuell</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normaltyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die sexuelle Zwei richtet ihre ganze Aufmerksamkeit auf einen Menschen. Sie ist warm, charmant, spürt, was dem anderen gefällt, und gibt ihm das Gefühl, etwas ganz Besonderes zu sein. Sie will begehrt werden und kann sehr fordernd werden, wenn die Antwort lauwarm ausfällt. Schwierige Menschen reizen sie besonders, weil ihre Eroberung mehr zählt. Was sie selbst will, verliert sie dabei leicht aus dem Blick.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Zeig ihm, was er an dir hat.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Die eigene Zuneigung von der Freude am Umworbensein unterscheiden. Auch Zeiten aushalten, in denen keine Antwort kommt.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Mag ich diesen Menschen, oder mag ich, wie er auf mich reagiert?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Typ 3 · Eitelkeit und Selbsttäuschung</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Die Drei will durch Leistung etwas wert sein. Sie zeigt sich so, wie es Anerkennung bringt, und hält dieses Bild bald selbst für echt.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SE3 · selbsterhaltend</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Kontratyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die selbsterhaltende Drei arbeitet viel und redet wenig darüber. Sie will, dass alles gesichert ist: Einkommen, Wohnung, die Familie. Angeben mag sie nicht, gerade das wäre ihr peinlich. Gut sein will sie trotzdem, und zwar wirklich gut, als Fachfrau, als Vater, als verlässlicher Kollege. Auch im Urlaub erledigt sie noch etwas. Wird sie krank oder fällt eine Aufgabe weg, taucht die Frage auf, was sie dann noch wert ist.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Sei bescheidener.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Hinter die Bescheidenheit schauen, wo der Zwang zur Leistung sitzt. Einmal Pause machen, ohne sie sich verdient zu haben.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Wer bin ich, wenn ich weder glänze noch die oder der Tüchtigste bin?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO3 · sozial</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Verstärkungstyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die soziale Drei will in der Gruppe gesehen werden. Sie tritt sicher auf, kann reden, weiß, was gut ankommt, und erreicht ihre Ziele. Titel, Zahlen und Anerkennung bedeuten ihr etwas. In jeder Runde findet sie rasch den Ton, der wirkt. Das macht sie zu einer guten Vertreterin und Leiterin. Schwer wird es, wenn das Bild und das eigene Empfinden auseinandergehen, denn sie glaubt dem Bild gern selbst.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Du kannst noch mehr erreichen.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Bewusst etwas ohne Publikum tun, das niemand misst, bewertet oder lobt.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Würde ich das auch tun, wenn es nie jemand erfährt?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX3 · sexuell</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normaltyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die sexuelle Drei möchte für einen bestimmten Menschen anziehend sein. Sie achtet auf ihre Erscheinung, ist aufmerksam, unterstützt den Partner und freut sich, wenn er glänzt. Oft wirkt sie weicher und weniger ehrgeizig als andere Dreier. Ihr Ehrgeiz liegt darin, die ideale Partnerin oder der ideale Partner zu sein. Fragt man, was sie selbst möchte, kommt manchmal lange nichts, weil sie so geübt darin ist, Wünsche zu erfüllen.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Gib dir noch mehr Mühe um die Beziehung.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Den eigenen Geschmack wiederfinden, auch wenn er niemanden beeindruckt. Sich einmal ungeschminkt zeigen.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was mag ich selbst, ganz ohne Blick auf die Wirkung?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Typ 4 · Neid und Mangelgefühl</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Die Vier spürt, was fehlt. Andere scheinen zu haben, was ihr versagt bleibt. Etwas Besonderes zu sein, soll das ausgleichen.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SE4 · selbsterhaltend</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Kontratyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die selbsterhaltende Vier beißt die Zähne zusammen. Sie trägt viel, arbeitet hart und klagt kaum, manchmal ist sie sogar die Heitere in der Runde. Sich selbst mutet sie mehr zu als anderen. Der Neid zeigt sich in dem Gedanken, sich das Gute erst verdienen zu müssen. Braucht jemand Hilfe, ist sie da. Selbst um Hilfe zu bitten, fällt ihr schwer, und so merkt oft niemand, wie es ihr geht.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Reiß dich zusammen.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Das tut sie längst. Sie darf weich sein und einen Schmerz aussprechen, ohne ihn sofort wegzulächeln.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was halte ich gerade aus, das ich einmal sagen dürfte?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO4 · sozial</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Verstärkungstyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die soziale Vier vergleicht sich und schneidet in den eigenen Augen schlecht ab. In einer Runde spürt sie sofort, wer leichter lacht, mehr kann oder selbstverständlicher dazugehört. Sie spricht offen über ihren Kummer, ist feinfühlig und versteht fremdes Leid gut. Die Scham, nicht richtig zu sein, sitzt tief. Ein Lob nimmt sie kaum an, eine beiläufige Bemerkung dagegen beschäftigt sie tagelang.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Schau noch tiefer in dich hinein.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Ins Tun kommen, etwas Einfaches für und mit anderen erledigen, auf gleicher Höhe und ohne Vergleich.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was kann ich heute tun, ohne mich zu messen?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX4 · sexuell</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normaltyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die sexuelle Vier zeigt ihr Verlangen und ihren Ärger. Sie will gesehen werden, so wie sie ist, und zwar ganz. Sie kann leidenschaftlich lieben, sich messen und im nächsten Augenblick anklagen: »Du verstehst mich nicht.« Scham hält sie kaum zurück. Wer Erfolg hat, weckt ihren Ehrgeiz. Ruhige Zeiten kommen ihr schnell leer vor, dann sorgt ein Streit wieder für Lebendigkeit.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Sag deutlich, was dir fehlt.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Das tut sie oft schon. Hilfreicher ist, die Kraft aus Vergleich und Drama in den Körper zu holen und zu bemerken, was bereits da ist.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was ist jetzt schon gut, ohne dass ich darum ringen muss?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Typ 5 · Habsucht: das Zurückhalten</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Die Fünf fürchtet, dass ihr Vorrat an Kraft nicht reicht. Darum geht sie sparsam mit Zeit, Gefühl und Nähe um und schaut lieber zu, als mitten hineinzugehen.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SE5 · selbsterhaltend</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Verstärkungstyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die selbsterhaltende Fünf zieht sich zurück. Ihre Wohnung oder ihr Zimmer ist ihre Burg, sie kommt mit wenig aus und möchte niemandem etwas schuldig sein. Eine spontane Einladung bringt sie in Not, weil sie ihre Kraft für den Tag schon eingeteilt hat. Sie ist freundlich, aber sparsam mit Worten und Gefühlen. Am wohlsten ist ihr, wenn sie die Tür schließen kann und weiß, dass keiner klopft.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Geh mehr unter Leute.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Kleine, freiwillige Öffnungen: ein kurzer Anruf, eine Bitte, etwas teilen. Dabei erleben, dass Geben die Kraft nicht aufzehrt.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Welche kleine Tür kann ich heute selbst öffnen?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO5 · sozial</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normaltyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die soziale Fünf findet ihren Platz über das Wissen. Sie liest, forscht, sammelt und kennt ihr Gebiet sehr genau. Unter Gleichgesinnten blüht sie auf, dort kann sie lange über Ideen sprechen. Große Gedanken und Vorbilder ziehen sie an, der Alltag daneben wirkt blass. Fragt jemand, wie es ihr geht, antwortet sie gern mit einer klugen Erklärung. Das ist leichter, als das Gefühl selbst zu zeigen.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Vertiefe dich noch weiter in dein Thema.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Vom Kenner zum Mitmenschen werden. In einem Gespräch bleiben, ohne eine fertige Erklärung zu haben.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was fühle ich bei dem, was ich so gut erklären kann?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX5 · sexuell</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Kontratyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die sexuelle Fünf wirkt nach außen still und zurückgezogen, innen lebt eine große Sehnsucht. Sie sucht den einen Menschen, dem sie alles anvertrauen kann. Hat sie ihn gefunden, ist sie offen, zärtlich und romantisch, wie man es von einer Fünf kaum erwartet. Zugleich prüft sie genau, ob er ihr Vertrauen verdient. Eine kleine Enttäuschung kann genügen, und die Tür geht wieder zu.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Lass dich endlich ganz ein.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Sie will das Ganze oft schon. Hilfreich ist, auch in der Nähe Grenzen zu setzen und zu erleben, dass Vertrautheit nicht alles oder nichts sein muss.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Darf der andere unvollkommen sein und mir trotzdem nah?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Typ 6 · Angst</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Die Sechs rechnet damit, dass etwas schiefgehen kann. Halt sucht sie bei Menschen, in Regeln oder in der eigenen Stärke.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SE6 · selbsterhaltend</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Verstärkungstyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die selbsterhaltende Sechs sucht Sicherheit bei Menschen. Sie ist herzlich, entgegenkommend und möchte mit allen gut stehen. Vor Entscheidungen fragt sie nach, oft bei mehreren, und zweifelt dann weiter. Sie sorgt vor, mit Versicherungen, Vorräten und einem Plan für den Notfall. Streit macht ihr Angst, denn er könnte bedeuten, allein dazustehen. Ärger schluckt sie deshalb lieber hinunter.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Hab einfach Vertrauen.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Eine kleine, überschaubare Unsicherheit aushalten, ohne sofort nachzufragen oder abzusichern. Eine Entscheidung allein treffen.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was weiß ich selbst, bevor ich jemanden frage?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO6 · sozial</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normaltyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die soziale Sechs hält sich an das, was gilt. Regeln, Verträge, Grundsätze oder eine Überzeugung geben ihr Boden. Sie ist pflichtbewusst, pünktlich und verlässlich und erwartet das auch von anderen. Unklare Lagen sind ihr unangenehm, sie will wissen, woran sie ist. Hat sie sich einmal für eine Sache entschieden, verteidigt sie diese entschieden, manchmal strenger, als es nötig wäre.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Halte dich an das, was sich bewährt hat.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Den eigenen Kompass prüfen, auch wenn keine Regel und keine Autorität ihn bestätigt.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was halte ich für stimmig, wenn mir niemand recht gibt?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX6 · sexuell</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Kontratyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die sexuelle Sechs geht nach vorn. Bevor die Angst sie erreicht, greift sie an, widerspricht oder sucht die Gefahr. Sie trainiert vielleicht hart, achtet auf Stärke und Wirkung und zeigt ungern eine schwache Seite. Einer Autorität traut sie erst, wenn sie sie geprüft hat. Wer sie so erlebt, denkt kaum an eine Sechs. Unter dem Mut liegt die Wachsamkeit: Wer könnte mir gefährlich werden?</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Sei mutiger.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Sie darf auch verletzlich sein. Hilfreich ist zu bemerken, wann Härte und Tempo nur die Angst zudecken.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Wovor schütze ich mich gerade, während ich so stark auftrete?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Typ 7 · Völlerei</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Mit Völlerei ist weit mehr gemeint als Essen. Es ist der Hunger des Geistes nach dem Besten von allem: Ideen, Erlebnisse, Pläne, Möglichkeiten. Die Sieben kostet viel und bleibt selten lange, weil das Nächste schon lockt. Dahinter steht die Angst, in Schmerz, Mangel oder Leere festzusitzen. Darum deutet sie Schweres rasch ins Angenehme um und lebt gern ein Stück voraus.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SE7 · selbsterhaltend</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normaltyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die selbsterhaltende Sieben weiß, wie man es sich gut gehen lässt. Sie hat einen großen Bekanntenkreis, findet günstige Gelegenheiten und hilft, wo ein Geschäft auf Gegenseitigkeit daraus wird. Gutes Essen, Reisen, Pläne mit Freunden: Es soll immer etwas geben, worauf man sich freuen kann. Sie ist praktisch, gesprächig und geschickt. Wird ihr eine Möglichkeit genommen, hat sie schnell drei neue, und so muss sie den Verlust nicht lange spüren.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Gönn dir ruhig noch etwas Schönes.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Eine Tür bewusst schließen und entdecken, wie viel Tiefe in der Begrenzung liegt.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Worauf verzichte ich, damit eines ganz wird?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO7 · sozial</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Kontratyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die soziale Sieben nimmt sich zurück. Sie will nicht gierig erscheinen, gibt anderen das größere Stück, hilft bereitwillig und begeistert sich für Ideale. Von außen sieht das eher nach einer Zwei aus. Die Freude an Plänen und an einer besseren Zukunft ist geblieben. Insgeheim hofft sie, für ihren Verzicht gesehen zu werden, und wird unruhig, wenn die Pflicht zu eng wird.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Denk doch mal an andere.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Dieser Satz verstärkt nur das Muster. Besser ehrlich hinschauen, was man selbst möchte, und es sich ohne Rechtfertigung gönnen.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Wo steckt hinter meinem Verzicht der Wunsch nach Anerkennung oder Freiheit?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX7 · sexuell</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Verstärkungstyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die sexuelle Sieben ist eine Träumerin. Sie verliebt sich in Menschen, Ideen und Möglichkeiten und sieht alles in schönstem Licht. Ihre Begeisterung steckt an, sie kann wunderbar erzählen und Zukunft ausmalen. Der Abwasch, der Kontoauszug und der dritte gewöhnliche Dienstag kommen darin nicht vor. Lässt der Zauber nach, wendet sie sich leicht dem nächsten Leuchten zu.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Folge deiner Begeisterung.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Im Gewöhnlichen ankommen: bei einer Sache, einem Menschen, einem Augenblick bleiben, auch wenn der Zauber gerade ausbleibt.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was bleibt, wenn das Kribbeln nachlässt?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Typ 8 · Wollust</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Wollust meint weit mehr als Sexualität. Es ist die Gier nach Intensität: alles ganz, sofort und spürbar. Die Acht dreht lauter, wo andere sich zurücknehmen, beim Arbeiten, Streiten, Genießen und Lieben. Dahinter steht der Entschluss, nie wieder schwach und ausgeliefert zu sein. Zartheit und Verletzlichkeit werden übertönt, oft so gründlich, dass die Acht selbst sie kaum noch bemerkt.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SE8 · selbsterhaltend</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normaltyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die selbsterhaltende Acht sorgt dafür, dass sie bekommt, was sie braucht. Sie verhandelt hart, packt an und verlässt sich auf sich selbst. Geld, Haus und Können bedeuten Unabhängigkeit. Große Worte macht sie nicht, Umwege auch nicht. Wenn sie Hunger hat, wird gegessen, wenn etwas fehlt, wird es besorgt. Jemanden um etwas bitten zu müssen, empfindet sie als Niederlage.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Verlass dich nur auf dich.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Verantwortung abgeben und erleben, dass die eigene Stellung dabei bleibt. Etwas annehmen.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Wem könnte ich heute etwas überlassen?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO8 · sozial</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Kontratyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die soziale Acht stellt sich vor die eigenen Leute. Wird ein Kind, ein Freund oder eine Kollegin ungerecht behandelt, ist sie sofort da. Sie ist treu, hilfsbereit und wärmer im Umgang als andere Achter. Unter Freunden kann sie lange sitzen und zuhören. Schutz zu geben fällt ihr leicht. Selbst Schutz oder Trost anzunehmen, ist viel schwerer, denn dann müsste sie zeigen, dass auch sie verletzbar ist.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Nimm mehr Rücksicht auf andere.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Rücksicht nimmt sie oft schon. Hilfreich ist, die eigene Zartheit und Bedürftigkeit gelten zu lassen, ohne sie als Schwäche abzutun.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Wer steht eigentlich vor mir, wenn ich vor allen anderen stehe?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX8 · sexuell</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Verstärkungstyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die sexuelle Acht ist am sichtbarsten eine Acht. Sie ist leidenschaftlich, rebellisch und will den Menschen, den sie liebt, ganz für sich. Regeln, die ihr nicht einleuchten, bricht sie. Sie fordert das Gegenüber heraus, um zu sehen, ob es standhält. Wer ausweicht, verliert ihre Achtung. Wird sie selbst weich, geschieht das oft nur bei sehr wenigen Menschen und in seltenen Augenblicken.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Zeig, wer der Stärkere ist.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Vor dem Gegendruck innehalten: Liegt wirklich ein Angriff vor, oder hat der andere nur ein anderes Tempo?</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was würde geschehen, wenn ich jetzt nicht gewinne?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Typ 9 · Trägheit und Selbstvergessenheit</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Die Neun will Frieden. Mit Trägheit ist weniger Faulheit gemeint. Die Neun vergisst, was sie selbst will.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SE9 · selbsterhaltend</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normaltyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die selbsterhaltende Neun macht es sich behaglich. Ein gutes Essen, der Garten, eine Sammlung, der gewohnte Sessel und eine Serie am Abend: Solche Dinge geben ihr Ruhe. Sie ist gemütlich, praktisch und angenehm im Umgang. Steht etwas Wichtiges an, etwa ein klärendes Gespräch oder ein Arzttermin, räumt sie erst einmal den Keller auf. So ist sie den ganzen Tag beschäftigt und kommt doch nicht zu dem, was ihr am Herzen liegt.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Raff dich endlich auf.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Eine kleine Unbequemlichkeit zulassen, statt sie sofort wegzupolstern, und eine eigene Sache zuerst tun.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was schiebe ich gerade auf, obwohl es mir wichtig ist?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO9 · sozial</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Kontratyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die soziale Neun ist fleißig. Sie übernimmt den Kuchenstand, fährt die Nachbarin zum Arzt, bleibt nach der Sitzung zum Aufräumen und gleicht Streit aus. Sie klagt nicht und wirkt zufrieden, deshalb bittet man sie gern wieder. Sie möchte dazugehören und fürchtet insgeheim, ohne ihren Einsatz am Rand zu stehen. Über all dem Tun vergisst sie sich selbst. Fragt jemand, was sie sich wünscht, muss sie lange überlegen.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Komm in die Puschen.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Sie darf einmal nicht nützlich sein, nichts schlichten und nichts tragen.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Darf ich dazugehören, auch wenn ich gerade nichts leiste?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX9 · sexuell</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Verstärkungstyp</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Die sexuelle Neun geht im anderen auf. Mit dem geliebten Menschen teilt sie Vorlieben, Freunde und Meinungen, bald weiß sie selbst nicht mehr, was davon ihres ist. Sie ist sanft, anschmiegsam und spürt fein, wie der andere gestimmt ist. Ob Restaurant oder Urlaubsziel, sie sagt: »Mir ist alles recht.« Geht die Beziehung zu Ende, fehlt ihr nicht nur der Mensch, sondern scheinbar auch der eigene Mittelpunkt.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Gut gemeint:</strong> ›Übernimm doch mal das Ruder.‹</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>Hilfreicher:</strong> Ein kleinerer Schritt kommt zuerst: sagen, was man selbst möchte, bevor man sich nach dem anderen richtet.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Was möchte ich, wenn ich den anderen für einen Augenblick nicht mitdenke?</em></p>
            </div>
          </div>
        </details>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">4. So lässt sich damit üben</h2>
        <ol class="sp-list" style="margin-top:.4rem;"><li><strong>Einen Rat erinnern.</strong> Welchen Satz hört man seit Jahren, der doch nichts verändert?</li><li><strong>Den Subtyp ansehen.</strong> Lebt die Leidenschaft offen, alltäglich eingespielt oder gegen sich selbst gewendet?</li><li><strong>Eine Woche lang eine Frage mitnehmen.</strong> Die Frage des eigenen Subtyps abends kurz beantworten, ohne sich zu bewerten.</li></ol>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Fazit für die Praxis</h2>
        <p class="vb-intro" style="margin-top:.8rem;">Ein guter Impuls richtet sich nie bloß gegen das Etikett des Haupttyps. Er schaut zuerst, ob ein Mensch seine Leidenschaft offen lebt, sie im Alltag eingespielt hat oder so sehr gegen sie angeht, dass man sie kaum erkennt.</p>
        <p class="vb-intro" style="margin-top:.8rem;margin-bottom:0;">Ein Rat bewegt erst dann etwas, wenn er zu dem Schutz passt, der wirklich am Werk ist, und dem inneren Kritiker kein neues Futter gibt.</p>
      </div>

      ${relatedLinks([
        {route:"praxistipps-heilpraktiker", label:"Alle Praxistipps"},
        {route:"bedeutung-27-subtypen", label:"Bedeutung der 27 Subtypen"},
        {route:"melancholie-instinkte", label:"Melancholie und die drei Instinkte"}
      ])}
    </section>
  `);
}
