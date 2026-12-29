const { shell, pageHeader, relatedLinks, bookTip, tierAvatarTop, tierAvatarLeft, animalResearcherMatchBlock } = window.__kh;

export function christophKolumbusPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-christoph-kolumbus-portrait.jpg" alt="Christopher Columbus – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Christopher Columbus</p>
        <p class="krim-portrait-typ">SP7w8 &middot; Self-Preservation Type 7 with Eight-wing</p>
        <p class="krim-portrait-subtitle">Navigator, born c. 1451 in Genoa, died 1506 in Valladolid &ndash; Animal correspondence: Gorilla</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Gorilla Who Wanted a Territory Across the Ocean</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Gorilla does not build a small nest &ndash; it builds a territory that can carry an entire troop, and it defends that territory with a strength it rarely needs to show, as long as no one challenges it. Christopher Columbus, born around 1451 as the son of a Genoese wool weaver, was a man of concrete, practical provision throughout his life: he studied sea charts, currents and wind systems for years with the same sober persistence with which a gorilla surveys its territory before claiming it. No dreamy visionary, then, but a man pursuing a very concrete, very earthly goal: a westward route that would bring gold, spices and titles.</p>
        </blockquote>

        <h2 class="vb-section">2. The Hidden Eight: Years of Provision Instead of Spontaneous Adventure</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Based on decades of experience with this subtype, Naranjo called the Self-Preservation Seven <em>the hidden Eight</em> &ndash; a Seven that carries the Eight's decisiveness and directness within it, without displaying it openly by default. Columbus spent nearly a decade courting the Portuguese and finally the Spanish courts, winning financiers, restarting negotiations after they had failed &ndash; no spontaneous enthusiasm, but a tenacious, years-long securing of his own plan. Before he could set sail in 1492, he had already secured for himself, in the Capitulations of Santa Fe, the title of "Admiral of the Ocean Sea," the office of Viceroy over all discovered territories, and ten percent of all future revenues &ndash; a Seven who secures his abundance contractually, concretely and permanently before he so much as casts off.</p>
        </blockquote>

        <h2 class="vb-section">3. The Eight-Wing: Where Resistance Arises, He Seeks Confrontation</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Eight-wing gives the Self-Preservation Seven an assertiveness a Seven with a weaker Eight wing would lack. Where the Seven evades when resistance arises, the SP7w8 seeks confrontation. When his crew mutinied after weeks without sight of land, Columbus prevailed with force rather than yielding or evading. Later, as governor of Hispaniola, he moved with the same lack of compromise against insurgents among his own colonists &ndash; public executions included &ndash; until complaints about his tyranny brought him back to Spain in chains in 1500. The Gorilla that moves peacefully through the forest but becomes an unrelenting defender the moment its territory is touched.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow: Discovery and Devastation</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SP7w8 shows in Columbus's extraordinary ability to turn a vague idea into a financed, logistically sound enterprise and to push it through despite years of rejection. The shadow shows in the ruthless manner in which he secured his newly claimed territory: under his governorship, the indigenous inhabitants of Hispaniola were enslaved, forced into gold tribute payments, and brutally punished for resistance &ndash; a system that wiped out much of the native population within a few decades. The same uncompromising hardness that began as securing his own territory became, here, an instrument of devastation for territories that were not his own.</p>
        </blockquote>

        <h2 class="vb-section">5. To His Last Breath: The Abundance He Would Not Give Up</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Even after his removal from office in 1500 and despite failing health, Columbus undertook a fourth Atlantic crossing in 1502 and fought unrelentingly, until his death in 1506, for the restoration of his contractually secured titles and revenues &ndash; he died convinced he had found a sea route to Asia, not a new continent. A Gorilla does not voluntarily give up its claimed territory, even once most of it has long since been taken from him.</p>
        </blockquote>

        <h2 class="vb-section">6. The Legacy: The Gorilla Who Redrew the Map of the World</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Columbus's legacy is deeply divided &ndash; a crossing of boundaries that forced an entire hemisphere into the European world order, with all the consequences that had for the people living there. As a case study of the Self-Preservation Seven with Eight-wing, he nonetheless remains instructive: the years of tenacious provision before departure, the hardness in the face of resistance, and the inability to relinquish a territory once claimed &ndash; for better and for worse.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/se7", label:"SP7 – The Gorilla: Subtype Profile"},
        {route:"beruehmte-francis-bacon", label:"Portrait: Francis Bacon (SP7w8)"},
        {route:"beruehmte-mariah-carey", label:"Portrait: Mariah Carey (SP7w8)"},
        {route:"beruehmte-kim-jong-un", label:"Portrait: Kim Jong Un (SP7w8)"},
        {route:"beruehmte-takashi-murakami", label:"Portrait: Takashi Murakami (SP7w8)"},
        {route:"krankheitsportraets-christoph-kolumbus", label:"Illness Portrait: Christopher Columbus (SP7w8)"},
        {route:"beruehmte-franz-peter-tebartz-van-elst", label:"Portrait: Franz-Peter Tebartz-van Elst (SP7w8)"},
      ])}
    </div>
  `);
}

export function adeleNeuhauserPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-adele-neuhauser-portrait.jpg" alt="Adele Neuhauser – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Adele Neuhauser</p>
        <p class="krim-portrait-typ">SX8w7 &middot; Sexual Type 8 with Seven Wings</p>
        <p class="krim-portrait-subtitle">Austrian actress, b. 1959 in Athens – Animal equivalent: Crocodile</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Crocodile</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The crocodile is the animal of the sexual type 8 – and hardly any image fits Adele Neuhauser better. The crocodile is quiet until it acts. It lies in the water, almost motionless, almost invisible – and then, in a single moment, with full force. No warning. No wasted energy. Only the grip that holds fast.</p>
          <p class="vb-intro">Adele Neuhauser, born in Athens in 1959, Austrian mother, Greek father, raised in Vienna, began as a dancer before becoming an actress. That physicality has never left her. When she enters a role, she enters it completely – not as a performance, but as a presence. As Bibi Fellner in the Austrian Tatort, she created a character that is physical, unpredictable, and unconditionally present. Like the crocodile: quiet until it acts – and then with full force.</p>
        </blockquote>

        <h2 class="vb-section">2. The sexual Eight: Possession</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">According to Naranjo, the sexual Eight (SX8) is the subtype he called Possession. The sexual Eight does not want a distant relationship. It wants complete encounter, fusion, intensity that knows no shades of gray. What touches it, touches it completely. What it loves, it loves unconditionally. What it rejects, it rejects completely.</p>
          <p class="vb-intro">Neuhauser's acting carries this energy. Bibi Fellner is no muted character: she drinks, swears, loves, gets startled, explodes – all with an unfilteredness that the audience immediately recognizes because it feels real. The SX8 does not act emotion. She lays it on the table – and waits to see if the other person can handle it.</p>
        </blockquote>

        <h2 class="vb-section">3. The Seven wing: Fire and Wit</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Seven wing gives the sexual Eight a quality that complements the intensity of the Eight core: lightness, humor, joy of playing, and a certain willingness to take risks that is not impulsivity, but appetite. The SX8w9 seeks depth. The SX8w7 seeks depth – and enjoys the spectacle in the process.</p>
          <p class="vb-intro">Neuhauser possesses this dual quality. Bibi Fellner can be deeply vulnerable in one scene and deliver a one-liner in the next that makes the audience burst out laughing – and both sound true because it is not a change of personality, but two sides of the same intensity. The Seven wing gives the sexual Eight the ability to handle itself more lightly than a weaker Seven wing would allow.</p>
        </blockquote>

        <h2 class="vb-section">4. The Work: Stage, Camera, Bibi Fellner</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Adele Neuhauser had a long theater career before television made her accessible to a broad audience. She worked at major Austrian theaters, played classical repertoire and contemporary plays – bringing an embodiment power that theater demanded and cinema later gratefully accepted.</p>
          <p class="vb-intro">In 2011, she appeared as Bibi Fellner in the Austrian Tatort, alongside Harald Krassnitzer as Moritz Eisner. The duo developed into one of the most popular in the German-speaking Tatort universe. Neuhauser received several Austrian Film Awards, including the acting award for best lead actress. Her character is not the type people liked because it is smooth – people like her because she is real.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and Shadow: The Unfilteredness</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SX8w7 is its immediate presence. Neuhauser is an actress who needs no safety net – no predictable patterns, no fine distances. She enters the role like the crocodile enters the water: completely. That makes her work unmistakable and hard to copy.</p>
          <p class="vb-intro">The shadow: The sexual Eight lives in intensity – and intensity is exhausting, even for itself. The SX8 tends to want all or nothing: full connection or no contact. That can be a quality in roles; in life, it can isolate. The mature SX8w7 learns that depth can also be dosed – without losing it.</p>
        </blockquote>

        <h2 class="vb-section">6. The Crocodile that dances</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Adele Neuhauser began as a dancer – and that is no side note. The crocodile is physical, precise, and patient. It waits until the moment is complete, then acts without hesitation. Neuhauser transformed this precision into an acting art that is physically grounded and emotionally exposed. Here we see the SX8w7: not the loudest character in the room – but the one from whom you cannot look away.</p>
          ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
          ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
          ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
        </blockquote>

        ${relatedLinks([
        {route:"beruehmte-donald-trump", label:"Portrait: Donald J. Trump (SX8w7)"},
        {route:"beruehmte-genesis-p-orridge", label:"Portrait: Genesis P-Orridge (SX8w9)"},
        {route:"beruehmte-michelle-obama", label:"Portrait: Michelle Obama (SO8w7)"},
        {route:"beruehmte-pablo-picasso", label:"Portrait: Pablo Picasso (SX8w7)"},
        ])}
      </div>
    </div>
  `);
}

export function angelaMerkelPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-angela-merkel-portrait.jpg" alt="Angela Merkel – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Dr. Angela Merkel</p>
        <p class="krim-portrait-typ">SP9w8 &middot; Self-Preservation Type 9 with aft wing</p>
        <p class="krim-portrait-subtitle">Federal Chancellor 2005–2021, b. 1954 – Animal equivalent: Elephant</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Elephant</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The elephant is the animal of the self-preservation type 9 – and no image fits Angela Merkel more accurately. The elephant is patient, grounding, possessing a presence that does not arise through loudness, but through weight. It does not move hurriedly. But it moves – and once it is in motion, nothing stops it.</p>
          <p class="vb-intro">The German politician Angela Merkel, born in Hamburg in 1954, raised in the GDR, a physicist by profession, became a politician overnight after the fall of the Berlin Wall and governed Germany for sixteen years. She rarely spoke loudly. She made no grand gestures. And she survived crises, opponents, and coalition partners with a persistence that felt more like a force of nature than strategy. That is the elephant: It needs no stage. It has time.</p>
        </blockquote>

        <h2 class="vb-section">2. The self-preservation Nine: Sitting things out as a method</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">According to Naranjo, the self-preservation Nine (SP9) is the subtype he called Appetite – the tendency to settle into comfort and stability, avoid conflicts through passivity, and manage discomfort until it has dissolved. That sounds like weakness. It is one of the most effective forms of power that exists.</p>
          <p class="vb-intro">Merkel's political method was sitting things out. She decided late, spoke little, let other positions exhaust themselves first – and then entered the room when the alternatives were burned out. That is often described as pragmatism. It is primarily the sloth of the Nine that has become a method: no attack, no retreat, only persistence – until the opponent is no longer there.</p>
        </blockquote>

        <h2 class="vb-section">3. The Eight wing: The Silent Power</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Eight wing gives the self-preservation Nine a quality that is barely visible from the outside until it is too late: power instinct, capacity for cool decision-making, and a willingness to sacrifice loyalties when necessary. The SP9 alone would wait. The SP9w8 waits – and then decides without hesitation.</p>
          <p class="vb-intro">This side showed itself early. When the CDU donation scandal threatened to crush her political mentor Helmut Kohl in 1999/2000, Merkel – then CDU General Secretary – wrote an article in the Frankfurter Allgemeine Zeitung calling on the party to sever ties with Kohl and move forward independently. It was a public knife in the back of her mentor. Kohl always called her his "Mädchen" – meaning he had shaped her. The SP9w8 had just overtaken him without changing her expression.</p>
          <p class="vb-intro">Helmut Kohl was a self-preservation type 8 with a Nine wing (SP8w9) – the bedrock, the great patriarch who treated the CDU for decades as his personal territory. The SP8 needs loyalty; he sees people through the lens of belonging and possession. For him, Merkel was not a conversation partner – she was his project, his discovery, his "Mädchen". What Helmut Kohl as an SP8 overlooked: The Nine does not submit. It adapts – and waits.</p>
          <p class="vb-intro">The dynamic between SP8w9 and SP9w8 is instructive. The Eight dominates openly, occupies space, demands presence. The Nine lets him – registers, learns, quietly builds her own position. Kohl believed he had shaped Merkel. In truth, she had learned near him how power works – and how it works when you do not want to be a patriarch. The Eight must show that it is strong. The Nine does not have to – and precisely that is her advantage.</p>
        </blockquote>

        <h2 class="vb-section">4. Early Independence: The End of the First Marriage</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Merkel's first marriage to physicist Ulrich Merkel – from whom she took her name – lasted from 1977 to 1982. The marriage failed, as many biographers describe, quietly and without drama: Merkel stayed in Berlin, her husband moved out. He took the washing machine with him. She did not seem to hesitate long.</p>
          <p class="vb-intro">What this episode shows is less cold-bloodedness than an early willingness to let go when something no longer works – without grand explanations, without scenes, without looking back. The SP9w8 handles breakups like administrative procedures: objective, final, move on. The life of the self-preservation Nine remains orderly – even when everything is currently changing.</p>
        </blockquote>

        <h2 class="vb-section">5. Refugee Crisis and Corona: When Sitting Things Out Fails</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In 2015, Merkel opened German borders to over a million refugees. "Wir schaffen das" became the symbol of a decision made without parliamentary debate, without a legal basis, and without an impact assessment – and which overwhelmed a state and its administrative structures in a way that continues to resonate today. The SP9 acted out of a moral gesture. The Eight wing pushed it through. What was missing was the sober analysis of what comes next.</p>
          <p class="vb-intro">A related quality emerged during the Corona crisis (2020–2022). Merkel appeared calm in press conferences – yet pursued a communication policy built on fear. "The pandemic will only end when everyone is vaccinated" was not a medical statement. It was a control statement formulated in the characteristic language of the SP9w8: no threat, no order – just a statement that leaves no alternative. Measures were extended, relaxations rolled back, fundamental rights restricted – with a determination that looked like responsibility to the outside and like persistence on one's own position from within.</p>
        </blockquote>

        <h2 class="vb-section">6. The Legacy: Greatness and Empty Space</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Angela Merkel is the longest-serving Chancellor in German history. She stabilized the country in a time of transition, survived major crises, and maintained a straightforwardness that even her critics respect. But the legacy of the sixteen years is also one of postponement: too little invested in infrastructure, digitalization, and defense. Too long hesitated with Russia. Too little explained, too much decided.</p>
          <p class="vb-intro">This shows the SP9w8 in her full contradiction: great in silence, strong in persistence, capable of cool decision-making – and at the same time vulnerable to that form of self-certainty that permits no more corrections. The elephant moves at its own pace. Sometimes that is wisdom. Sometimes that is standstill. And sometimes – when the elephant walks over things – you only realize afterwards what it has crushed.</p>
          ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
          ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
          ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
        </blockquote>

        ${relatedLinks([
        {route:"astrologie-angela-merkel", label:"Enneagramm meets Astrologie: Angela Merkel (SP9w8)"},
        {route:"beruehmte-hans-dietrich-genscher", label:"Portrait: Hans-Dietrich Genscher (SP9w8)"},
        {route:"beruehmte-james-levine", label:"Portrait: James Levine (SP9w1)"},
        {route:"beruehmte-margaret-rutherford", label:"Portrait: Margaret Rutherford (SP9w8)"},
        {route:"beruehmte-carmen-goglin", label:"Portrait: Carmen Goglin (SP9w8)"},
        {route:"beruehmte-charles-laughton", label:"Portrait: Charles Laughton (SP9w8)"},
        {route:"beruehmte-david-hume", label:"Portrait: David Hume (SP9w8)"},
        {route:"beruehmte-gina-rinehart", label:"Portrait: Gina Rinehart (SP9w8)"},
        {route:"beruehmte-kevin-james", label:"Portrait: Kevin James (SP9w8)"},
        {route:"beruehmte-ronald-reagan", label:"Portrait: Ronald Reagan (SO9w8)"},
        {route:"beruehmte-thomas-von-aquin", label:"Portrait: Thomas Aquinas (SP9w8)"},
        ])}
      </div>
    </div>
  `);
}

export function billGatesPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-bill-gates-portrait.jpg" alt="Bill Gates – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Bill Gates</p>
        <p class="krim-portrait-typ">SO5w6 &middot; Social Type 5 with Six-wing</p>
        <p class="krim-portrait-subtitle">Microsoft co-founder, born 1955 &ndash; Animal correspondence: Octopus</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Octopus</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Octopus</strong> is the animal of the Social Type 5 &ndash; intelligent, adaptable, reaching simultaneously in all directions with eight arms. It is not an animal of open confrontation. It camouflages itself. It waits. It encircles its target before the target has noticed that it is being encircled. And when it grips, it does so with a force that could not have been guessed from the outside.</p>
          <p class="vb-intro">Bill Gates is this Octopus &ndash; and that is not a compliment. It is a description. One of the wealthiest people in the world, founder of Microsoft, today known as a philanthropist. But behind the friendly sweater and the modest manner lies a pattern that runs through his whole life: the systematic control over what others need. And the unshakeable belief that he should be the one who decides how it is used.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social Five: The Totem as Instrument of Power</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Social Five (SO5)</strong> is, according to Naranjo, the subtype that shares knowledge with the community &ndash; <em>Totem</em>: knowledge as identity, as bond, as contribution. In the light this is a gift. In the shadow the totem becomes a throne: <em>I define what knowledge is. I decide what counts. And whoever wants access comes to me.</em></p>
          <p class="vb-intro">Microsoft was not a company that built a better product and won on those terms. It was a company that systematically closed off markets. In the 1990s the US and the EU brought antitrust proceedings against Microsoft &ndash; with the finding that the company had actively obstructed competitors, pressured manufacturers and forced rival products out of the market. The browser wars, the stifling of manufacturers, the so-called "embrace, extend, extinguish" strategy: first adopt the standard, then extend it, then lock out the competitor. That is not capitalism. That is control.</p>
          <p class="vb-intro">The totem of the SO5 has here become a monopoly: <em>Everyone needs my system. And because everyone needs my system, everyone needs me.</em></p>
        </blockquote>

        <h2 class="vb-section">3. The Six-Wing: Building Systems, Controlling Systems</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Six-wing (w6)</strong> brings the Social Five a deep need for security through systems: rules, structures, alliances &ndash; networks that protect. In the light this is reliability. In the shadow it is the conviction that one must build the systems oneself &ndash; because only then can one be certain they work. For someone who thinks that way.</p>
          <p class="vb-intro">When Gates began to penetrate the world of technology, he turned to a new system: global health. The <em>Gates Foundation</em> &ndash; once the <em>Bill &amp; Melinda Gates Foundation</em>, until the divorce changed the name as well &ndash; is today one of the largest private funders of the World Health Organization WHO &ndash; and thereby one of the most influential actors in global health policy. A private individual without democratic legitimacy co-decides which diseases are combated, which research is funded, which countries receive which health programmes.</p>
          <p class="vb-intro">Gates himself stated in a 2019 CNBC interview that investments in vaccines yield a return of roughly 20:1 &ndash; twenty dollars back for every dollar invested. One can read that as a sober cost-benefit calculation. One can also read it as a revelation: <em>Philanthropy pays off.</em> Here you can see the SO5w6 in its shadow: knowledge as investment, aid as a business model, charity as a portfolio.</p>
        </blockquote>

        <h2 class="vb-section">4. Shadow: Avarice, Control and the Epstein Connection</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The core passion of the Five is <strong>avarice</strong> &ndash; but not only avarice in the material sense. It is the hoarding of influence, of access, of control. <em>I give &ndash; but I retain decision-making power over who receives how much, for what purpose and under what conditions.</em> Gates's philanthropy follows this pattern: it is large, it is visible &ndash; and it has never truly been relinquished.</p>
          <p class="vb-intro">More serious is what is known about his connection to Jeffrey Epstein. Epstein was a convicted sex offender &ndash; and Gates met with him repeatedly after this conviction, flew on his private jet and maintained a relationship that came to light after Epstein's death. Gates initially claimed barely to know Epstein. When emails and witness statements showed the opposite, he spoke of a "mistake". The connection also played a role in his divorce from Melinda Gates, who was reportedly appalled by the extent of the relationship.</p>
          <p class="vb-intro">That is not a slip. Here we see a pattern: a man who publicly maintains control over his image &ndash; and privately cultivates connections that fundamentally contradict that image. The Octopus that camouflages and encircles.</p>
        </blockquote>

        <h2 class="vb-section">5. The Path of Healing: Releasing Power, Not Distributing It</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The way to healing for the Five leads from the question <em>Do I have enough?</em> to the recognition <em>I have more than enough &ndash; and holding on does not make me safer, it makes me poorer.</em> For the SO5w6 in its shadow this means something radical: not merely distributing money but relinquishing power. Not deciding who receives which vaccines &ndash; but leaving that decision to those who are affected. Not building systems in which one remains indispensable &ndash; but strengthening systems that function without oneself.</p>
          <p class="vb-intro">Whether Bill Gates will ever take this step remains open. What remains is the image: an Octopus that grips and holds with eight arms &ndash; and that perhaps has not yet grasped that releasing would be the act that truly changes something.</p>
        </blockquote>

      </div>
            ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist \u2013 Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Pers\u00f6nlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/so5", label:"SO5 – The Octopus: Subtype Profile"},
        {route:"beruehmte-gertrude-elion", label:"Portrait: Gertrude Belle Elion (SO5w4)"},
        {route:"beruehmte-pythagoras", label:"Portrait: Pythagoras (SO5w6)"},
        {route:"beruehmte-claudio-naranjo", label:"Portrait: Dr. Claudio Naranjo (SO5w4)"},
        {route:"beruehmte-guenther-jauch", label:"Portrait: G\xfcnther Jauch (SO5w6)"},
        {route:"beruehmte-isaac-newton", label:"Portrait: Isaac Newton (SO5w6)"},
        {route:"beruehmte-jimmy-wales", label:"Portrait: Jimmy Wales (SO5w6)"},
      ])}
    </div>
  `);
}

export function carlosSantanaPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-carlos-santana-portrait.jpg" alt="Carlos Santana – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Carlos Santana</p>
        <p class="krim-portrait-typ">SP2w3 &middot; Self-Preservation Type 2 with Three-Wing</p>
        <p class="krim-portrait-subtitle">Mexican-American musician, born 1947 &ndash; Animal correspondence: Hippopotamus</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Hippopotamus</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Hippopotamus</strong> is the animal of the self-preservation Two &ndash; a creature that seems good-natured and unhurried, but in truth is among the most powerful and enduring animals of its habitat. It stays loyal to its home waters, dives deep and long there, and returns to them even after its farthest excursions, back to where its roots lie.</p>
          <p class="vb-intro">The Mexican-American guitarist Carlos Santana, born July 20, 1947, in Autlán de Jalisco, Mexico, learned his musical craft directly from his father José, a mariachi violinist, who taught him violin starting at age four or five. When the family moved to the border city of Tijuana in 1955, eight-year-old Carlos switched to guitar, drawn in by the rise of rock 'n' roll. In 1960 the family moved to San Francisco, with thirteen-year-old Carlos following a year later. But his musical foundation stayed the same throughout his life: a musical tradition passed down directly, hands-on, within his own family.</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation Two: Craft as Inherited Care</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Naranjo called the <strong>self-preservation Two (SP2)</strong> <em>Me First</em>: care is not given abstractly or publicly, but concretely, directly, within the closest circle &ndash; and often begins with securing one's own foundation before it turns outward. In Carlos Santana this shows at the very origin of his career: his father did not pass on abstract knowledge, but literally put the instrument in his hands &ndash; daily, physical, deeply personal instruction, not formal music lessons at an institution.</p>
          <p class="vb-intro">This principle of direct, physical transmission runs through his entire body of work: Santana's music fuses Afro-Cuban percussion, blues, and rock into an unmistakable, physically intense guitar tone that grew less out of theory than out of immediate, decades-long practice. For the SP2, mastery is not an abstract goal, but something literally written into one's hands and fingers.</p>
        </blockquote>

        <h2 class="vb-section">3. The Three-Wing: The Art of Reinvention</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Three-wing (w3)</strong> lends the self-preservation Two a hunger for impact, visibility, and relevance &ndash; the need not only to possess one's own ability, but to make it visible to as large an audience as possible. In 1969, Santana electrified a mass audience with his performance at the Woodstock Festival and became, overnight, the face of Latin rock &ndash; a moment that shaped both his image and his career for decades.</p>
          <p class="vb-intro">The Three-wing shows even more clearly in his legendary comeback: in the 1990s, several record labels declared Santana too old and no longer relevant, and his albums barely sold. Instead of withdrawing, he released the album <em>Supernatural</em> in 1999 &ndash; a strategically designed series of collaborations with the hottest young artists of the moment, including Rob Thomas, Lauryn Hill, Wyclef Jean, and Everlast. The gamble paid off to a degree that surprised even optimists: 25 million copies sold, nine Grammys, and renewed global relevance for a musician many had already written off. The Three-wing doesn't just ask, "Am I playing well?" but also, "How do I reach the whole world with this again?"</p>
        </blockquote>

        <h2 class="vb-section">4. The Spiritual Search: Devotion as Identity</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">From 1972 to 1981, Santana followed the guru Sri Chinmoy and took the spiritual name "Devadip" &ndash; "the eye, the light of the lamp of God." During this period he released albums such as <em>Love Devotion Surrender</em> (1973, with John McLaughlin) and <em>Illuminations</em> with Alice Coltrane, blending jazz-infused, Indian-inspired soundscapes with spiritual devotion. Only in the early 1980s did he leave Chinmoy, after increasingly noticing problematic, cult-like traits within the community.</p>
          <p class="vb-intro">Such a phase is typical for the SP2: the care that otherwise goes to the closest human circle turns here toward a spiritual leader figure, to whom one submits with total devotion &ndash; a pattern seeking closeness and security through one especially significant bond, this time beyond one's own family.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and Shadow of the Self-Preservation Two</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The strength of the SP2w3 is the ability to combine a craft learned over decades within the closest, most personal circle with an unerring sense for reach &ndash; without either quality crowding out the other. Santana's guitar tone stayed unmistakable for over fifty years, even as he repositioned himself again and again to stay relevant.</p>
          <p class="vb-intro">At the centre of the Two stands <strong>pride</strong> &ndash; the conviction of being indispensable through one's own care and one's own work. In the SP2w3, this pride can turn into a constant search for new, visible validation: the need to keep proving oneself over and over, rather than resting on what has already been achieved. The decades-long commercial rise and fall of his career, before <em>Supernatural</em> delivered that proof once more, unmistakably, reads as exactly this other side of the pattern.</p>
        </blockquote>

        <h2 class="vb-section">6. The Legacy: The Guitar Tone That Endures</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Carlos Santana's career now spans more than sixty years &ndash; from the eight-year-old boy with his first guitar in Tijuana, to the Woodstock stage, to a record-breaking commercial comeback at age 52. What stayed constant through all these turns is the physically learned, family-transmitted tone of his guitar.</p>
          <p class="vb-intro">The hippopotamus never truly leaves its home waters, even when it travels great distances: Santana's music still carries the Afro-Cuban and Mexican roots his father gave him as a child &ndash; amplified, not diluted, by every reinvention he undertook in order to be heard.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/se2", label:"SP2 – The Hippopotamus: Subtype Profile"},
        {route:"beruehmte-ai-weiwei", label:"Portrait: Ai Weiwei (SP2w3)"},
        {route:"beruehmte-oprah-winfrey", label:"Portrait: Oprah Winfrey (SP2w3)"},
        {route:"beruehmte-yayoi-kusama", label:"Portrait: Yayoi Kusama (SP2w3)"},
        {route:"beruehmte-fiona-harvey", label:"Portrait: Fiona Harvey (SP2w3)"},
        {route:"beruehmte-harald-gloeockler", label:"Portrait: Harald Glööckler (SP2w3)"},
        {route:"beruehmte-harnaam-kaur", label:"Portrait: Harnaam Kaur (SP2w3)"},
        {route:"beruehmte-ice-cube", label:"Portrait: Ice Cube (SP2w3)"},
        {route:"beruehmte-mr-t", label:"Portrait: Mr. T (SP2w3)"},
        {route:"beruehmte-nusrat-fateh-ali-khan", label:"Portrait: Nusrat Fateh Ali Khan (SP2w3)"},
        {route:"beruehmte-quentin-tarantino", label:"Portrait: Quentin Tarantino (SP2w3)"},
        {route:"beruehmte-storm-reid", label:"Portrait: Storm Reid (SP2w3)"},
        {route:"beruehmte-tom-kaulitz", label:"Portrait: Tom Kaulitz (SP2w3)"},
      ])}
    </div>
  `);
}

export function clemensArvayPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-clemens-arvay-portrait.jpg" alt="Clemens G. Arvay – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Clemens G. Arvay</p>
        <p class="krim-portrait-typ">SP4w5 &middot; Self-Preservation Type 4 with Five-wing</p>
        <p class="krim-portrait-subtitle">Author &amp; Biologist, 1980&ndash;2022 &ndash; Animal correspondence: Dove</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Dove</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Dove</strong> is the emblem of the self-preservation Type 4 &ndash; and it is an animal one easily overlooks. No sharpness, no dominance, no loud presence. The dove moves close to the ground, close to people, close to what grows and breathes. And yet for thousands of years it has carried the deepest messages: peace. Homecoming. The promise that life goes on.</p>
          <p class="vb-intro">Clemens G. Arvay was an Austrian biologist and author who showed a broad public what science and inner longing know in common: that the forest heals. His work &ndash; including <em>The Biophilia Effect</em> and <em>We Can Do Better</em> &ndash; is the work of a dove: no drama, no self-staging, but a message that carries and endures. In 2022 he took his own life. The dove that shows others the way had at times lost its own.</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation Four: Pain as Quiet Home</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>self-preservation Four (SP4)</strong> is the counter-type of the Four: it does not show its inner pain outward, it does not dramatize it. Naranjo called this subtype <em>tenacity</em> &ndash; a drive to be uncompromisingly honest with oneself, even at a cost. The SP4 wrestles with what it carries within, and wrestles quietly. Outwardly it shows strength, sometimes even cheerfulness &ndash; while something struggles within.</p>
          <p class="vb-intro">In Clemens Arvay, this manifests in the way he wrote: not from the distance of the cool observer, but from deep personal involvement. Nature was for him not a subject of study &ndash; it was a home. The SP4 finds in what is beautiful and living a mirror for what lives within itself: the longing for stillness, for connection, for a place that holds. The forest was Arvay's inner space &ndash; and he opened it for others.</p>
          <p class="vb-intro">The self-preservation instinct orients the Four toward its own survival &ndash; toward the question: <em>Do I have enough? Am I safe? Is there a place for me?</em> For Arvay, this question increasingly became an inner crisis that was not visible outwardly. That is the quiet suffering of the SP4: it gives others support while itself still searching for ground.</p>
        </blockquote>

        <h2 class="vb-section">3. The Five-Wing: Knowledge as Protection and Calling</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Five-wing (w5)</strong> brings the self-preservation Four a characteristic imprint: the need for knowledge, for understanding, for the intellectual penetration of the world. The pure SP4 could lose itself in the inner world of feelings &ndash; deeply sensitive, but without firm ground. The Five-wing gives it structure: it seeks truth not only in feeling, but also in insight.</p>
          <p class="vb-intro">In Clemens Arvay, the Five-wing is unmistakable in his scientific precision. He did not simply enthuse about the forest &ndash; he assembled the research showing why contact with nature heals: terpenes, the immune system, stress hormones, heart rate. The SP4w5 connects feeling with knowledge and discovers: <em>What I sense inwardly can be proven.</em> This gives one's own longing a voice that others can trust.</p>
          <p class="vb-intro">The Five-wing also explains Arvay's willingness to engage in controversy. In his later work he engaged critically with the pharmaceutical industry, agricultural policy, and pandemic policy &ndash; sometimes at the edge of scientific consensus. The SP4w5 is not a comfortable voice. It seeks truth, even when it makes things uncomfortable &ndash; and even when it stands alone in doing so.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow of the Self-Preservation Four</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The strength of the SP4w5 is its union of depth and precision. Clemens Arvay reached people who are moved neither by pure science nor by pure spirituality &ndash; people who seek both: the proof and the feeling. He showed that longing for nature is not romanticism but biological necessity. This shows the SP4w5 on its healing path: experience and insight become a bridge for others.</p>
          <p class="vb-intro">The passion of the Four is <strong>envy</strong> &ndash; the feeling that others were given something that one oneself lacks: ease, belonging, a place in the world that feels self-evident. In the SP4 this feeling is particularly quiet and deep. It does not manifest as bitterness, but as a chronic minor key within &ndash; the conviction of being somehow different from others, of never quite arriving.</p>
          <p class="vb-intro">The Five-wing can intensify this pain by promoting retreat into knowledge: when the world becomes too loud, the SP4w5 withdraws into books, into research, into its own world of thought. This protects &ndash; and isolates. Arvay's inner withdrawal in the last years of his life, which ended in his tragedy, speaks to this dynamic.</p>
        </blockquote>

        <h2 class="vb-section">5. The Path of Healing: From Knowledge to Trust</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The way to healing for the Four leads from the question <em>Why do I lack what others were given?</em> to the realization <em>What I am is complete &ndash; and it is unique.</em> For the SP4w5, this means not using knowledge as a substitute for connection, but as an invitation to it. The ability to see the world more deeply than most &ndash; that is not a deficit. That is a gift.</p>
          <p class="vb-intro">Clemens Arvay carried this path far in his work &ndash; and took others with him. His contribution to the healing power of nature, to the question of a more humane world, remains alive. The dove that has flown has left messages behind. And sometimes that is the greatest thing a person can do: leave behind what carries others, even when one can no longer carry on oneself.</p>
        </blockquote>

      </div>
            ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist \u2013 Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Pers\u00f6nlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/se4", label:"SP4 – The Dove: Subtype Profile"},
        {route:"beruehmte-lady-diana", label:"Portrait: Lady Diana (SP4w3)"},
        {route:"beruehmte-christian-raetsch", label:"Portrait: Dr. Christian Rätsch (SP5w4)"},
        {route:"beruehmte-paul-mccartney", label:"Portrait: Paul McCartney (SP4w5)"},
      ])}
    </div>
  `);
}

export function dieterBohlenPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-dieter-bohlen-portrait.jpg" alt="Dieter Bohlen – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Dieter Bohlen</p>
        <p class="krim-portrait-typ">SX3w4 &middot; Sexual Type 3 with Four-wing</p>
        <p class="krim-portrait-subtitle">Music producer &amp; composer, born 1954 &ndash; Animal correspondence: Peacock</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Peacock</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>peacock</strong> is the animal counterpart of the sexual Three &ndash; and it is the only animal that unfolds its most beautiful moment entirely for others. The peacock&apos;s fan is not a private pleasure. It is a performance. A display that says: <em>Look at me. I am the most beautiful thing you will see today.</em> The peacock knows exactly what it is &ndash; and does not hide it.</p>
          <p class="vb-intro">Dieter Bohlen has engaged Germany for over four decades with an energy one can love or hate but not ignore. As one half of Modern Talking, he produced with Thomas Anders in the 1980s worldwide hits that are still played today. As a judge on <em>Deutschland sucht den Superstar</em> he shaped television for a decade. As the author of his biography <em>Nichts bleibt für immer</em> he sold millions of copies. The peacock spreads its fan &ndash; and the fan is large.</p>
        </blockquote>

        <h2 class="vb-section">2. The Sexual Three: Seduction as Art</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>sexual Three (SX3)</strong> is, in the Enneagram tradition, the subtype that channels the Three&apos;s energy into immediate personal attraction. Not the public stage like the social Three, not the quiet competence like the self-preservation Three &ndash; but the direct, electrifying effect on the person opposite. The SX3 seduces. Not in the banal sense, but in the deeper one: it creates an atmosphere in which the other feels they are encountering a special moment.</p>
          <p class="vb-intro">In Dieter Bohlen, this shows in a mixture of charm and provocation that is his trademark. He says things others do not say &ndash; directly, pointedly, sometimes hurtfully. But he says them with a self-assurance that fascinates: anyone who speaks like that truly believes it. The SX3 enchants not through politeness but through the force of its own conviction. Bohlen seems authentic because he is entirely with himself &ndash; at least on the surface.</p>
          <p class="vb-intro">As a music producer, this energy is perceptible in each of his hits. The success of Modern Talking lies not only in catchy melodies &ndash; it lies in an emotional immediacy that hits millions of people directly. <em>You&apos;re My Heart, You&apos;re My Soul</em> does not address minds. It addresses bodies. That is SX3 energy: contact through sound.</p>
        </blockquote>

        <h2 class="vb-section">3. The Four-wing: The Wound Beneath the Gloss</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Four-wing (w4)</strong> brings the sexual Three something one does not initially expect: depth. An SX3 with a more muted Four-wing could be absorbed in seduction &ndash; always gleaming, always convincing, always in pursuit of the next moment of connection. The Four-wing poses a different question beneath it: <em>But who am I really? What remains when the gloss fades?</em></p>
          <p class="vb-intro">In Dieter Bohlen the Four-wing shows in his autobiography and in the moments when he speaks about his origins &ndash; about the modest circumstances in Oldenburg, about the early hunger for more. The SX3w4 knows that beneath the peacock&apos;s fan lies something that does not gleam. And sometimes it breaks through: in the pointedness that goes too far, in the willingness to wound oneself publicly, in the need not only to be successful but also <em>significant</em>.</p>
          <p class="vb-intro">The Four-wing also explains the continuity in Bohlen&apos;s output: he did not stop when success was secured. He kept going &ndash; new projects, new controversies, new books. This is not only vanity. Here you can see the Four asking: <em>Is this enough? Am I truly seen &ndash; not just as a producer but as a person?</em></p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow of the Sexual Three</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SX3 is its instinct for resonance. Dieter Bohlen has a musical instinct that cannot be taught: he knows what moves people before they know it themselves. Over 500 million sold recordings don't happen by chance &ndash; that is an ability rooted deep in SX3 energy: feeling the other, knowing what touches them, and delivering exactly that.</p>
          <p class="vb-intro">The karmic pattern of the Three is <strong>vanity / deceit</strong> &ndash; the deep need to be perceived as successful and admirable, even when inner reality is more complicated. In the SX3 this expresses as difficulty being vulnerable without an audience: genuine intimacy, which is not staged, is hard for the SX3. Bohlen&apos;s relationship history &ndash; much described, often public &ndash; mirrors this pattern: connection yes, but always with a stage beneath it.</p>
          <p class="vb-intro">The Four-wing brings the risk of self-dramatization: when the inner emptiness cannot be filled through success, the SX3w4 seeks pain &ndash; and stages it. Then even failure becomes a performance.</p>
        </blockquote>

        <h2 class="vb-section">5. The Healing Path: From Radiance to Stillness</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">For the Three, the path of healing leads from the question <em>How am I seen?</em> to the realization <em>I am &ndash; even when no one is watching.</em> For the SX3 this means a particularly personal step: allowing connection without an audience. Truly seeing the other &ndash; not as a mirror of one&apos;s own success, but as a person.</p>
          <p class="vb-intro">The Four-wing gives Dieter Bohlen a pointer in this direction: the questions he keeps asking &ndash; about origins, about meaning, about what remains &ndash; are not weakness. They are the invitation. The peacock that folds its fan once and simply stands &ndash; quiet, without performance, without audience &ndash; is no less a peacock. It is more complete.</p>
        </blockquote>

      </div>
            ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in depth – protective patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared – how subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/sx3", label:"SX3 – The Peacock: Subtype Profile"},
        {route:"beruehmte-kai-pflaume", label:"Portrait: Kai Pflaume (SX3w2)"},
        {route:"bibel-judas-iskariot", label:"Bible Portrait: Judas Iscariot (SX3w4)"},
        {route:"beruehmte-frank-schaetzing", label:"Portrait: Frank Schätzing (SX3w4) – also SX3w4"},
        {route:"beruehmte-matthew-mcconaughey", label:"Portrait: Matthew McConaughey (SX3w4)"},
        {route:"beruehmte-gordon-ramsay", label:"Portrait: Gordon Ramsay (SX3w4)"},
        {route:"beruehmte-dolly-parton", label:"Portrait: Dolly Parton (SX3w4)"},
        {route:"beruehmte-lena-meyer-landrut", label:"Portrait: Lena Meyer-Landrut (SX3w2)"},
        {route:"beruehmte-marilyn-monroe", label:"Portrait: Marilyn Monroe (SX3w4)"},
        {route:"beruehmte-marlene-zuk", label:"Portrait: Prof. Dr. Marlene Zuk (SX3w4)"},
        {route:"beruehmte-meg-ryan", label:"Portrait: Meg Ryan (SX3w4)"},
      ])}
    </div>
  `);
}

export function elizabethBarrettBrowningPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-elizabeth-barrett-browning-portrait.jpg" alt="Elizabeth Barrett Browning – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Elizabeth Barrett Browning</p>
        <p class="krim-portrait-typ">SX9w8 &middot; Sexual Type 9 with Eight-wing</p>
        <p class="krim-portrait-subtitle">English poet (1806&ndash;1861) &ndash; Animal correspondence: Sloth</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. A Life That Withdrew Into One Room</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">For more than twenty years, Elizabeth Barrett scarcely left her room in the family house on London's Wimpole Street. A chronic illness &ndash; likely a combination of a lung condition and a never fully explained spinal injury from her youth &ndash; had confined her to her bed and to the strict regime of her father, Edward Moulton-Barrett, a man who forbade every one of his twelve children to marry, and who bound his ailing eldest daughter to himself with a mixture of care and control.</p>
          <p class="vb-intro">Out of this tiny, sealed-off radius, Elizabeth Barrett nonetheless became the most famous English poet of her age &ndash; more famous in her lifetime than her later husband Robert Browning ever was. Her work did not emerge despite the isolation, but in the middle of it: verse written in the half-light of a sickroom that became, at the same time, the workshop of one of the most singular voices in Victorian literature.</p>
        </blockquote>

        <h2 class="vb-section">2. The Sexual Nine: Everything Staked on a Single Bond</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Sexual Nine (SX9)</strong> does not seek belonging to a group but complete merging with a single being. In 1845, a correspondence began that shows this pattern in its purest form: the young poet Robert Browning wrote her an admiring letter after reading her poems &ndash; and from that single contact grew, almost entirely through letters, the central bond of the rest of her life within twenty months. The two exchanged 574 letters before secretly marrying in 1846.</p>
          <p class="vb-intro">It is telling that this love grew not in public but in secret &ndash; hidden from her own family, with her father never suspecting what was unfolding inside his own house. The Sexual Nine invests her entire energy in the one relationship that matters, letting everything else &ndash; even her own safety &ndash; recede behind it. Barrett's most famous collection, <em>Sonnets from the Portuguese</em>, is devoted exactly to this merging: 44 love sonnets to Robert, which she only showed him after the wedding, too shy of the intimacy they contained.</p>
        </blockquote>

        <h2 class="vb-section">3. The Eight-Wing: Flight as an Act of Defiance</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Eight-wing (w8)</strong> shows itself in Elizabeth Barrett Browning not as loudness but as a quiet, unshakeable resolve the moment the one bond is at stake. When it became clear that her father would never permit a marriage, the 40-year-old, physically fragile woman made a decision that would have been barely conceivable for a Sexual Nine with a weakly developed Eight-wing: in 1846 she secretly fled the family home, married Robert Browning without her family's knowledge, and left England for Italy days later &ndash; fully aware that her father would disown her for life and never write to her again.</p>
          <p class="vb-intro">This is no impulsive break but a calculated, courageous fight for the one bond that mattered &ndash; carried by a strength that lay beneath the fragile surface of the chronically ill poet. Later, in Italy, the same steel continued: in <em>Casa Guidi Windows</em> (1851) and the even sharper <em>Poems Before Congress</em> (1860), she took blunt political sides in favor of Italian independence &ndash; and in <em>The Cry of the Children</em> (1843) she denounced child labor in British factories and mines with a directness that scandalized parts of the public. Not a retreat into private life, but a fight waged with the pen, once the body had long since run out of other weapons.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of SX9w8 is the ability to <strong>turn a single, deep bond into the source of a life's turning point</strong> &ndash; and to fight resolutely for it if necessary, rather than dissolving into deference or illness. The marriage to Robert Browning brought, after decades of isolation, a period of health stabilization, literary maturity (her verse novel <em>Aurora Leigh</em>, 1856, still stands today as one of the major works of Victorian women's literature), and a life in Florence she would never have dared imagine for herself.</p>
          <p class="vb-intro">The shadow shows in the radical narrowness of this merging: for a lifetime, Elizabeth Barrett Browning was almost entirely dependent on a single bond &ndash; first the (sickly) symbiosis with her father's house, then the marriage to Robert. The price of the flight was a final, never-healed break with her own father, who did not deem her worthy of a single letter before his death in 1857. The SX9w8 wins the one bond &ndash; and often loses all the others, irrevocably, in the process.</p>
        </blockquote>

        <h2 class="vb-section">5. The Sloth That Only Awoke in Florence</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>sloth</strong> appears motionless until it clings with all its strength to the one branch that matters for its survival &ndash; and that is exactly the image Elizabeth Barrett Browning's life leaves behind. More than twenty years of a life in a darkened room, shaped by illness and paternal control. Then, within a few months, a flight, a marriage, a new country &ndash; and fifteen years in Florence, in which she became the most widely read poet of her age, before she died in 1861 in her husband's arms.</p>
          <p class="vb-intro">What remains is the image of a woman whose outward stillness concealed, for decades, an unsuspected inner strength &ndash; one that, when it mattered, clung with total resolve to the one bond that saved her life.</p>
        </blockquote>

        <p class="vb-intro">Her decades-long, never definitively diagnosed chronic illness and the accompanying opium dependency are explored in depth in the dedicated <a href="javascript:void(0)" data-route="krankheitsportraets-elizabeth-barrett-browning">Illness Portrait</a>.</p>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/sx9", label:"SX9 – The Sloth: Subtype Profile"},
        {route:"lebensmusterkompass/sx9", label:"Life Pattern Compass: SX9 – Sloth"},
        {route:"beruehmte-lucy-cooke", label:"Portrait: Lucy Cooke (SX9w8)"},
        {route:"beruehmte-heike-makatsch", label:"Portrait: Heike Makatsch (SX9w8)"},
        {route:"beruehmte-mario-barth", label:"Portrait: Mario Barth (SX9w8)"},
        {route:"krankheitsportraets-elizabeth-barrett-browning", label:"Illness Portrait: Elizabeth Barrett Browning (SX9w8)"},
        {route:"beruehmte-kris-marshall", label:"Portrait: Kris Marshall (SX9w1)"},
      ])}
    </div>
  `);
}

export function freddieMercuryPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-freddie-mercury-portrait.jpg" alt="Freddie Mercury – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Freddie Mercury</p>
        <p class="krim-portrait-typ">SX4w3 &middot; Sexual Type 4 with Three-wing</p>
        <p class="krim-portrait-subtitle">Rock Singer &amp; Songwriter, 1946&ndash;1991 &ndash; Animal correspondence: Chihuahua</p>
      </div>
      <div class="page-content">
        <p class="vb-intro" style="text-align:center;font-style:italic;">
          A dedicated <a href="javascript:void(0)" data-route="krankheitsportraets-freddie-mercury">Illness Portrait</a>
          covers Mercury's years-long concealed AIDS diagnosis and its disclosure in 1991.
        </p>

        <h2 class="vb-section">1. The Chihuahua</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Chihuahua</strong> is the smallest dog breed in the world &ndash; and behaves like the largest. It fears nothing. It barks when necessary and shows no hesitation before what is bigger than itself. But behind this boldness lies an animal that feels deeply: the Chihuahua is sensitive, intensely attached, sometimes dramatic &ndash; and it needs, despite all self-presentation, the deep connection to a human being it trusts. The Chihuahua is not an animal of the crowd. It is an animal of intensity.</p>
          <p class="vb-intro">Freddie Mercury was one of the greatest stage performers of all time &ndash; and one of the most vulnerable people behind the mask. On stage: an animal that transformed itself. No other rock star possessed the audience as completely as he did &ndash; with voice, body, gesture, gaze. And behind the stage: a man from Zanzibar who never quite knew where he belonged, who concealed his given name Farrokh Bulsara and transformed himself into Freddie Mercury. The Chihuahua that transforms itself into a lion &ndash; and never ceases to be a Chihuahua.</p>
        </blockquote>

        <h2 class="vb-section">2. The Sexual Four: Jealousy as Fire</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>sexual Four (SX4)</strong> is, in the Enneagram tradition, the subtype that carries the pain of the Four into immediate personal intensity. Naranjo (with whom the author learned the Enneagram) called this subtype <em>Rivalry</em> &ndash; the burning conviction that others have what has been denied to oneself, combined with the impulse to measure oneself, to outbid, to surpass. The guiding theme of the SX4 is: <em>Hurt people hurt people.</em> The SX4 fights &ndash; with others, with itself, with the world &ndash; because its own pain finds no other way out. This energy is a fire that can burn and warm.</p>
          <p class="vb-intro">In Freddie Mercury, this manifests in the intensity with which he loved, desired, suffered, and created. His songs are not productions &ndash; they are emotional earthquakes. <em>Bohemian Rhapsody</em> is not a ballad. It is an inner world that explodes. <em>Somebody to Love</em> is not a love song &ndash; it is a cry for help from deep loneliness. The SX4 transforms personal pain into something so immense that it becomes universal. And that is exactly what Freddie Mercury did: he placed himself on the stage &ndash; with everything that was there.</p>
          <p class="vb-intro">The sexual instinct orients the Four toward immediate connection: <em>I want you. I want you to see me. Truly.</em> Freddie Mercury lived out this need in his art and in his life &ndash; with an unreservedness that inspired admiration and sometimes unsettled. The SX4 knows: half-hearted is not an option.</p>
        </blockquote>

        <h2 class="vb-section">3. The Three-Wing: The Stage as Home</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Three-wing (w3)</strong> brings the sexual Four something decisive: the ability to turn the interior outward and transform it into effect. An SX4 with a weaker Three-wing could sink into the intensity of its own experience &ndash; deep, dark, inaccessible. The Three-wing gives it a stage: <em>What you feel can be shaped. And what is shaped can change the world.</em></p>
          <p class="vb-intro">In Freddie Mercury, the Three-wing is perceptible in every second of his stage presence. He did not perform &ndash; he reigned. The Live Aid concert of 1985, often cited as the greatest stage performance in rock history, shows this energy in its clearest expression: a person who knows what he is capable of and deploys that knowledge without hesitation. The SX4w3 does not separate the private from the public through coldness, but through transformation: the interior becomes art, art becomes connection.</p>
          <p class="vb-intro">The Three-wing also explains Freddie Mercury's extraordinary professionalism in the studio. He was not a chaotic artist &ndash; he was precise, persistent, demanding. The SX4w3 knows: feeling alone is not enough. It must take form. And this form must be so close to the truth that no room for compromise remains.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow of the Sexual Four</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SX4 is its capacity for complete surrender &ndash; to art, to the person, to the moment. Freddie Mercury showed on stage something that most people will never experience: the state of complete presence. When he sang, he was not Farrokh Bulsara, not the boy from Zanzibar, not the outsider &ndash; he was simply there. Completely. That is the gift of the SX4: it gives everything, in every moment.</p>
          <p class="vb-intro">The core pattern of the Four is <strong>envy</strong> &ndash; the feeling that others were given something that one oneself lacks. In the SX4 this manifests as personal injury: <em>You have something I do not have. And that hurts.</em> Freddie Mercury carried this wound throughout his life &ndash; the question of origin, belonging, sexual identity, of a place that truly felt like home. The stage was his home. What came behind it was often loneliness.</p>
          <p class="vb-intro">The Three-wing brings the danger of self-dissolution in the role: when the stage is the only home, where is one when the stage is empty? Freddie Mercury never quite answered this question &ndash; and the excesses of the late 1970s speak of a person who, away from the spotlight, did not always know where he was.</p>
        </blockquote>

        <h2 class="vb-section">5. The Path of Healing: From the Role to the Self</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">For the Four, the path of healing leads from the question <em>Why am I not like the others?</em> to the realization <em>I am as I am &ndash; and that is not less, but unique.</em> For the SX4w3, this means no longer using the transformative power as an escape from oneself, but as an expression of oneself. The stage not as the place where one becomes who one wants to be &ndash; but as the place where one shows who one already is.</p>
          <p class="vb-intro">Freddie Mercury walked this path in his own quiet way in his final years. In the knowledge of his AIDS diagnosis, which he did not publicly confirm until shortly before his death, he carried on &ndash; <em>The Show Must Go On</em> was not a statement, it was a confession. The Chihuahua that knows no fear &ndash; not even before the end. What remains is a voice that still raises goosebumps decades later. And the question of what might have been, had he had more time.</p>
        </blockquote>

      </div>
            ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist \u2013 Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Pers\u00f6nlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/sx4", label:"SX4 – The Chihuahua: Subtype Profile"},
        {route:"krankheitsportraets-freddie-mercury", label:"Illness Portrait: Freddie Mercury (SX4w3)"},
        {route:"beruehmte-john-lennon", label:"Portrait: John Lennon (SO4w5)"},
        {route:"beruehmte-voltaire", label:"Portrait: Voltaire (SX4w3)"},
        {route:"beruehmte-chester-bennington", label:"Portrait: Chester Bennington (SX4w3)"},
        {route:"beruehmte-prince-rogers-nelson", label:"Portrait: Prince Rogers Nelson (SX4w3)"},
        {route:"beruehmte-ana-de-armas", label:"Portrait: Ana de Armas (SX4w5)"},
        {route:"beruehmte-arthur-rimbaud", label:"Portrait: Arthur Rimbaud (SX4w3)"},
        {route:"beruehmte-bill-kaulitz", label:"Portrait: Bill Kaulitz (SX4w3)"},
        {route:"beruehmte-billie-eilish", label:"Portrait: Billie Eilish (SX4w3)"},
        {route:"beruehmte-david-bowie", label:"Portrait: David Bowie (SO1w2)"},
        {route:"beruehmte-david-garrett", label:"Portrait: David Garrett (SX4w3)"},
        {route:"beruehmte-francisco-de-goya", label:"Portrait: Francisco de Goya (SX4w3)"},
        {route:"beruehmte-rihanna", label:"Portrait: Rihanna (SX4w3)"},
      ])}
    </div>
  `);
}

export function goldaMeirPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-golda-meir-portrait.jpg" alt="Golda Meir – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Golda Meir</p>
        <p class="krim-portrait-typ">SP8w9 &middot; Self-Preservation Type 8 with nine-wing piano</p>
        <p class="krim-portrait-subtitle">Politician & statesman, 1898–1978 – Animal equivalent: Orangutan</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Orangutan</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The orangutan is the animal of the self-preservation Type 8, and no image fits Golda Meir more precisely. The orangutan is the most solitary of the great apes: it needs no pack, no approval, no stage. It lives by its own laws, with a quiet power that does not need to prove itself. Its gaze is patient and vigilant at the same time—the gaze of a creature that wastes no energy and never forgets what it has seen.</p>
          <p class="vb-intro">The Israeli politician Golda Meir, born in 1898 in Kyiv, emigrated with her family to the USA as a child, moved to British Palestine as a young woman, and four decades later became the fourth Prime Minister of the State of Israel. This is not the story of a career. It is the story of survival and of a will that could not be broken. The orangutan that slowly walks through the forest and in the end sits higher than all the others.</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation Eight: The Right to Survival</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The self-preservation Eight (SP8) expresses the passion of the Eight—lust—through self-assertion, securing resources, and the unconditional right to one's own life. Naranjo called this subtype Satisfaction: satisfaction as a life principle. The SP8 wants to have what it needs—security, space, independence. Not out of greed, but out of the deep knowledge that only those who stand firm themselves can stand for others.</p>
          <p class="vb-intro">Meir's childhood was marked by poverty and fear of pogroms in Tsarist Russia. The family fled to America; she grew up in Milwaukee, worked early, and secured her existence step by step. Her decision to emigrate to British Palestine in 1921 and live on a kibbutz was not a romantic one: it was the decision of an SP8 who had understood that lasting survival is only possible on one's own land. Not eventually. Now.</p>
        </blockquote>

        <h2 class="vb-section">3. The Nine Wing: Patience as Statesmanship</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Nine wing grants the self-preservation Eight something that an Eight with a less developed Nine wing often struggles with: patience and the ability to hold many perspectives simultaneously. The SP8w7 is impulsive, risk-taking, direct—it wants things immediately. The SP8w9 can wait. It builds. It sees the big picture, even when the situation is unclear.</p>
          <p class="vb-intro">Meir was Israel's Foreign Minister for ten years (1956–1966)—a term that speaks to the tenacity of an SP8, but also to the diplomatic patience of the Nine wing. She built relationships with African states when Israel threatened to become increasingly isolated on the international stage; she negotiated where others confronted; she let things mature where a more muted Nine wing would have forced them. David Ben-Gurion, who knew her like few others, called her simply: the best man in the cabinet.</p>
        </blockquote>

        <h2 class="vb-section">4. The Work: From Milwaukee to Jerusalem</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Golda Meir was one of the 37 signatories of the Israeli Declaration of Independence on May 14, 1948. As Minister of Labor (1949–1956), she helped build the young state's social security system. As Foreign Minister, she changed her name from Mabovitch-Myerson to the Hebrew Meir—"the illuminating one". In 1969, at the age of 70, she became Prime Minister—one of the first women worldwide in such an office.</p>
          <p class="vb-intro">Her leadership style was unmistakable: she held her cabinet together informally in her kitchen—the so-called kitchen cabinet—over tea and home-cooked food. No staging, no protocol distance. The SP8 needs no stage. It needs results.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and Shadow: The Yom Kippur War</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The strength of the SP8w9 is its unshakeable presence. Meir was not a charismatic speaker in the traditional sense, but anyone sitting opposite her felt immediately: this woman cannot be intimidated. Her directness was not a mask; her humor was dry and self-deprecating; her loyalty to her people was unconditional. The SP8w9 is not one to show off. It is simply there—and that is enough.</p>
          <p class="vb-intro">The shadow: On October 6, 1973, Yom Kippur, the highest Jewish holiday, Egyptian and Syrian troops attacked Israel in a coordinated assault. Meir had seen warning signs and acted too late; the element of surprise cost Israel heavy casualties. She accepted political responsibility and resigned in April 1974. The SP8 does not apologize. It bears the consequences.</p>
        </blockquote>

        <h2 class="vb-section">6. The Orangutan Who Could Not Be Moved</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Golda Meir was one of the most powerful women of the 20th century, and she would have been the last to say that sentence about herself. Here we see the SP8w9: power without pathos, strength without self-dramatization. She came from the deepest nothingness—poverty, emigration, exile—and ended up at the head of a state she had co-founded. The orangutan that climbs slowly, never falls, and in the end sits higher than all those who were louder.</p>
          ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
          ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
          ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
        </blockquote>

        <p class="vb-intro">The lymphoma diagnosis Meir kept secret for seventeen years, throughout her entire term as Prime Minister, is explored in full in the separate <a href="javascript:void(0)" data-route="krankheitsportraets-golda-meir">illness portrait on Meir</a> – with a parallel to Winston Churchill (also SP8w9), whose own concealed stroke is explored in the <a href="javascript:void(0)" data-route="krankheitsportraets-winston-churchill">illness portrait on Churchill</a>.</p>

        ${relatedLinks([
        {route:"krankheitsportraets-golda-meir", label:"Illness Portrait: Golda Meir (SP8w9)"},
        {route:"beruehmte-toni-morrison", label:"Portrait: Toni Morrison (SP8w9)"},
        {route:"beruehmte-umberto-eco", label:"Portrait: Umberto Eco (SP8w7)"},
        {route:"astrologie-angela-merkel", label:"Portrait: Angela Merkel (SP9w8)"},
        {route:"krankheitsportraets-winston-churchill", label:"Illness Portrait: Winston Churchill (SP8w9)"},
        {route:"beruehmte-franz-josef-strauss", label:"Portrait: Franz Josef Strauß (SP8w9)"},
        {route:"beruehmte-dhapanbal-yunupingu", label:"Portrait: Dhapanbal Yunupingu (SP8w9)"},
        {route:"beruehmte-helmut-kohl", label:"Portrait: Helmut Kohl (SP8w9)"},
        {route:"beruehmte-jacqueline-mars", label:"Portrait: Jacqueline Mars (SP8w7)"},
        {route:"beruehmte-winston-churchill", label:"Portrait: Winston Churchill (SP8w9)"},
        ])}
      </div>
    </div>
  `);
}

export function heraklitPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-heraklit-portrait.jpg" alt="Heraclitus" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Heraclitus</p>
        <p class="krim-portrait-typ">SO4w5 &middot; Social Type 4 with Five-wing</p>
        <p class="krim-portrait-subtitle">Greek philosopher, c. 535&ndash;475 BC &ndash; "the Obscure" of Ephesus &ndash; Animal correspondence: Armadillo</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Armadillo That Turned Its Back on the Crowd</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>armadillo</strong> stands as the animal of the social Four &ndash; it stays within reach of community, measures itself against it, and draws its own significance precisely from the contrast to it. Heraclitus was born around 535 BC in Ephesus, into a family with a claim to the city's hereditary kingship &ndash; a dignity that, according to tradition, he ceded to his younger brother in order to devote himself entirely to thought.</p>
          <p class="vb-intro">This turning-away was no quiet retreat into private life. Heraclitus remained oriented toward Ephesus, criticizing his fellow citizens and their politics openly and sharply, while refusing active participation in a public life he considered superficial. Legend has it that he withdrew for a time into the mountains and lived on herbs &ndash; a life at the edge of the community he never fully left, because it remained the resonance chamber against which his thinking sharpened itself.</p>
        </blockquote>

        <h2 class="vb-section">2. Social Four: Significance Through Differentiation</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>social Four (SO4)</strong> seeks its significance not in belonging, but in a position within the community that stands clearly apart from its majority. Heraclitus expressed this stance with unusual bluntness: he declared that the Ephesians all deserved to hang themselves, since they had banished their most deserving citizen, his friend Hermodorus, on the grounds that no one among them should be the best.</p>
          <p class="vb-intro">He was equally scornful toward acknowledged intellectual authorities of his time: Homer and Archilochus deserved, in his view, a beating; Pythagoras, Xenophanes, and Hecataeus he accused of "much learning" that taught no understanding. This systematic differentiation from everything already accepted is typical of SO4 &ndash; it defines itself not through agreement but through the sharp contour of its own, unmistakable standpoint.</p>
        </blockquote>

        <h2 class="vb-section">3. The Five-Wing: Thought as Its Own Territory</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Five-wing (w5)</strong> brings the social Four a withdrawn, analytical depth &ndash; the need for significance is not performed outwardly but worked out in quiet, often cryptic labor of thought. When asked, according to tradition, why he kept silent and did not teach publicly like other philosophers, Heraclitus is said to have answered that his silence allowed the Ephesians to go on occupying themselves with their own poor state.</p>
          <p class="vb-intro">His single work, later usually titled "On Nature," was, according to tradition, deposited by him in the temple of Artemis at Ephesus &ndash; not to circulate it, but to shield it from unworthy readers. Only a few hundred fragments survive, in a style so compressed and riddling that antiquity itself gave him the epithet "ho skoteinos" &ndash; the Obscure. The Five-wing turns the search for significance into withholding: those who wish to understand must do the work themselves.</p>
        </blockquote>

        <h2 class="vb-section">4. The Passion: Melancholy and the Flow of Things</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The passion of the Four is called <strong>envy</strong>, or melancholy &ndash; the painful sense that one's own life or one's own time lacks something that seems to be present elsewhere. In Heraclitus this appeared as a world-weariness directed at permanence itself: his most famous teaching, that one cannot step into the same river twice (panta rhei &ndash; everything flows), describes a reality in which nothing holds still, in which every moment dissolves irretrievably.</p>
          <p class="vb-intro">Posterity therefore called him "the weeping philosopher" &ndash; in contrast to the "laughing" Democritus. Whether this attribution is historically verified remains disputed, but it captures the fundamental tone of his thought: a deep, almost painful awareness of impermanence that became, at the same time, the starting point for his greatest insight &ndash; that it is precisely in the strife of opposites, in constant becoming, that the real order of the world lies.</p>
        </blockquote>

        <h2 class="vb-section">5. The Work: Logos and the Unity of Opposites</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Heraclitus's central concept is the <strong>Logos</strong> &ndash; the rational law underlying all things, to which, in his view, most people remain blind even though it constantly operates around them. "Even when they hear it, they do not understand it, like the deaf," he is said to have remarked of his fellow human beings &ndash; a distance that fits SO4w5 exactly: it sees clearly what remains hidden to others, and carries that clarity as both burden and distinction.</p>
          <p class="vb-intro">From the flow of things he developed the doctrine of the unity of opposites: war is the father of all things, the way up and the way down are one and the same, life and death, waking and sleeping are the same, only in different form. He chose fire as the primal substance and image &ndash; constantly in motion, consuming and creating at once. This figure of thought, that opposites do not exclude but condition one another, became one of the most consequential ideas in Western philosophy, from Hegel to modern dialectics.</p>
        </blockquote>

        <h2 class="vb-section">6. The Legacy: The Obscure One Who Brought Light</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Heraclitus died around 475 BC, according to tradition of dropsy &ndash; one legend has it that he tried to heal himself by having himself covered in dung, and died from it, unrecognized by his own countrymen. Whether this story is to be taken literally is doubtful; as an image for a man who followed his own, unconventional path to the end and remained alone in doing so, it captures the core of his character.</p>
          <p class="vb-intro">His fragments reverberated far beyond antiquity: Plato, the Stoics, and later Nietzsche, Hegel, and Heidegger wrestled with his thought. The armadillo that turned away from the Ephesian community in order to write in deliberate obscurity paradoxically left behind one of the brightest guiding stars in the history of philosophy &ndash; a thought that transformed melancholy over impermanence into the deepest of all insights: that change itself is the only constant.</p>
        </blockquote>

        <div class="vb-section" style="background:rgba(180,120,0,0.07);border-left:3px solid var(--gold);padding:1rem 1.2rem;border-radius:8px;margin-top:1.5rem;max-width:100%;">
          <p style="margin:0;font-size:1.05rem;font-style:italic;color:var(--ink);">"You cannot step into the same river twice."</p>
          <p style="margin:0.5rem 0 0;font-size:0.85rem;color:var(--muted);">&ndash; Heraclitus</p>
        </div>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so4", label:"SO4 – The Armadillo: Subtype Profile"},
        {route:"beruehmte-hippokrates-von-kos", label:"Portrait: Hippocrates of Kos (SO4w5)"},
        {route:"beruehmte-marcel-proust", label:"Portrait: Marcel Proust (SO4w5)"},
        {route:"beruehmte-gustav-mahler", label:"Portrait: Gustav Mahler (SO4w5)"},
        {route:"beruehmte-pythagoras", label:"Portrait: Pythagoras (SO5w6) – whom he sharply criticized in his fragments"},
        {route:"beruehmte-platon", label:"Portrait: Plato (SX6w5)"},
        {route:"beruehmte-soeren-kierkegaard", label:"Portrait: Søren Kierkegaard (SP2w1)"},
        {route:"beruehmte-sokrates", label:"Portrait: Socrates (SO8w7)"},
      ])}
    </div>
  `);
}

export function isabellaBriggsPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-isabel-briggs-myers-portrait.jpg" alt="Isabella Briggs – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Isabella Briggs</p>
        <p class="krim-portrait-typ">SP2w3 &middot; Self-Preservation Type 2 with Three-wing</p>
        <p class="krim-portrait-subtitle">Actress &amp; producer, born 2000 in Los Angeles &ndash; Animal correspondence: Hippopotamus</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Hippopotamus</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Hippopotamus</strong> stands as the animal of the self-preservation Two &ndash; an animal that does not assert its territory through volume, but through the sheer consistency with which it learns early where it belongs, and then steadily expands that place. Not an animal of the quick entrance, but one that enters the water at six years old and knows from then on where it belongs.</p>
          <p class="vb-intro">Isabella Briggs began acting lessons in early childhood and first appeared professionally on camera at age seven, initially for commercials and print ads. This early, continuous devotion to a single craft, year after year, without a fast breakthrough, is the basic movement of the self-preservation Two: settling where one can be needed and seen, and steadily growing from there.</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation Two: Craft as the Foundation of Existence</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>self-preservation Two (SP2)</strong> directs its care first toward securing its own existence, before turning outward. Naranjo called this subtype <em>Me First</em> &ndash; not out of selfishness, but because the SP2 must build a solid foundation for itself before it can be there for others. Briggs completed a bachelor's degree at the renowned Carnegie Mellon School of Drama &ndash; one of the most rigorous and demanding acting programs in the United States, one that places formal discipline and technical precision above all else.</p>
          <p class="vb-intro">This choice of an intensive, structured education over a fast, unprepared path in front of the camera shows the SP2 logic: first secure one's own ability, then build on it. Smaller roles in series such as <em>Evil</em> and <em>Sugar</em> followed, before she gained wider international recognition with the third season of <em>The Summer I Turned Pretty</em> &ndash; a path earned step by step, not made overnight.</p>
        </blockquote>

        <h2 class="vb-section">3. The Three-Wing: From Ensemble to Own Company</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Three-wing (w3)</strong> gives the self-preservation Two an additional drive: the will not only to contribute, but to build something visible, something growing. Where the pure SP2 might exhaust itself in the role of the reliable ensemble member, the Three-wing lends the ambition to become a creator in her own right.</p>
          <p class="vb-intro">Alongside her acting work, Briggs is co-founder of Dartboard Productions, a nonprofit production company in New York that she founded together with former classmates. This is the typical SP2w3 movement: rather than pursuing only her own career out of the community she trained in, creating a structure that also gives others from that circle a platform &ndash; care for the group, combined with the entrepreneurial will to build something of her own.</p>
        </blockquote>

        <h2 class="vb-section">4. The Work: From Commercial to Series Lead</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Briggs's filmography shows a steady widening of her own range: from early appearances such as <em>After School</em> (2014), through supporting roles in <em>Fatal Attraction</em>, <em>Evil</em>, and <em>Sugar</em>, to the recurring role of Denise Russo in <em>The Summer I Turned Pretty</em> (2025), through which she reached a significantly broader audience.</p>
          <p class="vb-intro">Alongside acting, she also works as a writer and producer &ndash; a sign that SP2w3 energy does not confine itself to a single form of expression, but expands wherever room for creation opens up.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and Shadow of the Self-Preservation Two</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SP2w3 is the ability to build, out of steady, craft-grounded work, something that reaches beyond one's own career &ndash; visible in the founding of Dartboard Productions, which gives other young talents a platform rather than pursuing only her own path.</p>
          <p class="vb-intro">The passion of the Two is <strong>pride</strong> &ndash; the conviction of having to earn one's own position through achievement and care for others. In a career still this young, this shows above all as steady, disciplined building: many small steps, no shortcuts, combined with the need to create something of her own early on, rather than merely collecting roles.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/se2", label:"SP2 – The Hippopotamus: Subtype Profile"},
        {route:"beruehmte-frida-kahlo", label:"Portrait: Frida Kahlo (SP2w3)"},
      ])}
    </div>
  `);
}

export function jesusChristusPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-jesus-christus-portrait.jpg" alt="Jesus Christ" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Jesus Christ</p>
        <p class="krim-portrait-typ">SO2w1 &middot; Social Type 2 with One-wing</p>
        <p class="krim-portrait-subtitle">Itinerant preacher &amp; founder of a world religion, c. 4 BCE&ndash;30/33 CE &ndash; Animal correspondence: Golden Retriever</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Golden Retriever</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Golden Retriever</strong> is the animal of the social Two &ndash; an animal that orients its entire existence toward belonging to and caring for the pack, without calculation, out of an inner need to be needed and to give. No accidental animal for a figure whose central commandment was: "Love your neighbor as yourself" &ndash; and who made exactly this sentence the foundation of a world religion that today shapes over two billion people.</p>
          <p class="vb-intro">Where the sexual Two pursues the one person and the self-preservation Two provides for its own family, the social Two turns toward the community as a whole &ndash; toward everyone, not toward individuals. This is precisely the structure of Jesus's ministry: not a private concern, not a relationship in the narrow sense, but a message explicitly directed at "all nations" (Matthew 28:19). The Golden Retriever whose affection is not confined to one person, but extends to everyone it encounters.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social Two: Love as a Universal Mandate</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>social Two (SO2)</strong> seeks belonging not through the one special relationship, but through its role within the community &ndash; through being needed for something larger. Naranjo aptly describes this subtype as having the strongest missionary drive of all Two subtypes: it wants not only to help individuals, it wants to shape the community itself, to serve it, to lead it &ndash; knowing that true love must include everyone, not just those closest to it.</p>
          <p class="vb-intro">Jesus's entire public ministry follows this logic. He does not withdraw through the countryside with a few confidants, but seeks out the crowd: the Sermon on the Mount before thousands, the feeding of the five thousand, the open turning toward lepers, tax collectors, prostitutes &ndash; groups excluded by established society. The social Two recognizes itself in whoever is overlooked, and makes it its task to include exactly these people again. "It is not the healthy who need a physician, but the sick" (Mark 2:17) &ndash; a sentence that condenses the entire SO2 stance into a single verse.</p>
        </blockquote>

        <h2 class="vb-section">3. The One-Wing: Fulfilling the Law, Not Abolishing It</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>One-wing (w1)</strong> grants the social Two something a Two with a weaker One wing rarely shows with this sharpness: an unconditional moral standard. Jesus explicitly states: "I have not come to abolish the Law, but to fulfill it" (Matthew 5:17) &ndash; and at the same time radically deepens it, for instance condemning not only murder but already anger in the heart, not only adultery but already the lustful gaze. Not the abolition of principles, but their intensification down into inner disposition &ndash; the characteristic signature of the One-wing: love becomes an ethical demand, not merely a feeling.</p>
          <p class="vb-intro">This combination also explains the apparent contradictions in Jesus's conduct: the gentle turning toward the woman caught in adultery ("Let him who is without sin cast the first stone," John 8:7) alongside the sharp cleansing of the Temple, where he drives out the merchants with a whip of cords (John 2:15). Care and principled rigor in the same figure &ndash; the social Two who loves, but does not tolerate what harms the person and the community.</p>
        </blockquote>

        <h2 class="vb-section">4. The Temptation in the Desert: Resisting the Shortcut</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Jesus fasts for forty days in the desert before the tempter offers him three shortcuts: turning stones into bread, throwing himself from the Temple and being rescued by angels, and receiving all the kingdoms of the world in exchange for worship. From the perspective of subtype theory, this is the temptation most dangerous to the social Two &ndash; not personal greed, but the possibility of winning the masses' devotion through power instead of through service. Jesus rejects all three offers because they would betray the core of his mission: love that forces itself is no longer love.</p>
          <p class="vb-intro">This scene shows the most mature form of the One-wing: principled rigor not as a rigid rule, but as a conscious decision against the easier path. The social Two who could be tempted to save everyone by ruling over them &ndash; and who instead chooses the slower, more vulnerable path of service.</p>
        </blockquote>

        <h2 class="vb-section">5. The Last Supper: Community as Legacy</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">On the eve of his death, Jesus gathers his disciples one last time and gives them a ritual that translates his entire message into a repeatable act: bread and wine, shared as a sign of body and blood. Not a testament in the legal sense, but a legacy of the social Two in its clearest expression &ndash; the community is meant to continue after his own death, to keep gathering, to keep sharing. "Do this in remembrance of me" (Luke 22:19) is not a wish for personal memory, but the mandate to carry on the ritual of connection.</p>
          <p class="vb-intro">Also telling: Jesus knows of his impending betrayal and names it at the same table, without breaking the circle apart. The social Two holds the community together even when it knows it is being wounded from within &ndash; because holding together matters more than its own injury.</p>
        </blockquote>

        <h2 class="vb-section">6. The Way of the Cross: Nine Stations of Devotion</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Jesus's way of the cross can be traced through nine biblically attested stations &ndash; from the condemnation through carrying the cross, the encounter with the weeping women, to the crucifixion and burial. What stands out is how consistently the social Two shows itself along this path: even on his own way to death, Jesus keeps turning toward others. To the weeping women he says they should not weep for him, but for themselves and their children (Luke 23:28) &ndash; even in his own greatest suffering, his gaze remains turned outward, toward the wellbeing of others.</p>
          <p class="vb-intro">On the cross itself he asks forgiveness for his tormentors: "Father, forgive them, for they know not what they do" (Luke 23:34) &ndash; the most extreme consequence of the SO2 stance: forgiveness as a final act of love toward a community that is destroying him at that very moment. And even while dying he provides for his mother, entrusting her to the care of the disciple John (John 19:26&ndash;27) &ndash; care to the last breath, not a single second claimed for himself.</p>
        </blockquote>

        <h2 class="vb-section">7. Light and Shadow of the Social Two</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SO2 is its capacity to think love so expansively that it excludes no one &ndash; a radical equality that was socially revolutionary in Jesus's time: women, children, the sick, strangers, enemies, all included in the same commandment of love. "Love your enemies" (Matthew 5:44) is the most radical sentence of this stance &ndash; the social Two that fundamentally questions the boundary between "us" and "them".</p>
          <p class="vb-intro">The Two's fateful pattern is <strong>pride</strong> &ndash; and in the SO2 it shows up not as vanity, but as the quiet certainty of being indispensable to the community's salvation. This was exactly the accusation Jesus's opponents leveled at him: presumption, blasphemy, the claim to be the way to the Father himself (John 14:6). Whether one affirms this claim theologically or not &ndash; structurally it shows the most extreme form of SO2 pride: declaring oneself the community's only salvation.</p>
        </blockquote>

        <h2 class="vb-section">8. Crucifixion and Death: Sacrifice as Final Consequence</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In the Garden of Gethsemane, shortly before his arrest, a rarely noted moment appears: Jesus wrestles in prayer with fear of what is coming &ndash; "My soul is sorrowful, even unto death" (Matthew 26:38) &ndash; and asks three times that the cup might pass from him, before submitting: "Yet not as I will, but as you will." This is not weakness, but the most human moment of the entire path: even the strongest social Two pays a real, palpable price for its devotion &ndash; it does not suppress the fear, it overcomes it in service to the larger cause.</p>
          <p class="vb-intro">The crucifixion itself is the most consistent form of SO2 self-sacrifice imaginable: one's own death as salvation for others, freely accepted even though escape routes are hinted at ("Do you think I cannot appeal to my Father, and he will at once send me more than twelve legions of angels?", Matthew 26:53). The social Two who holds the power to save itself &ndash; and does not use it, because the goal was never its own salvation.</p>
        </blockquote>

        <h2 class="vb-section">9. Resurrection: The Nine Stages of the Path</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The life of Jesus can be traced through nine stages that can also be read as a universal pattern of consciousness development: from baptism through temptation, transfiguration, the Last Supper, the prayer at the Mount of Olives, the crucifixion, to death on the cross, resurrection, and ascension. What carries this arc is a consistent movement from the announcement of a mission to its complete fulfillment &ndash; a pattern that, consciously or unconsciously, recurs in every human journey of maturation.</p>
          <p class="vb-intro">The resurrection closes this circle: mortality becomes, in the Christian narrative, immortality. For the social Two, this is the final and greatest consequence of its logic &ndash; the community it lived and died for receives the assurance that the connection endures beyond death. Not a private miracle, but, in the reading of the New Testament, a promise to everyone: the Golden Retriever whose final gesture is not its own exaltation, but the lasting pledge to leave no one behind.</p>
        </blockquote>

        <h2 class="vb-section">10. A thought from homeopathy: the image of being sold</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In the Enneagram homeopathy of this Compass the Type 2 is assigned the remedy Hyoscyamus niger (Henbane) (more under <a href="#enneagramm-homoeopathie">Enneagram &amp; Homeopathy</a>). In the language of the repertory its main idea includes the idea of having been sold. In Jesus&rsquo;s life thread the image meets one in the tradition: according to the Gospels he was handed over by one of his disciples, Judas, for thirty pieces of silver, a person who gave himself entirely and was betrayed for it.</p>
          <p class="vb-intro">In Kent&rsquo;s Repertory exactly one remedy is listed in the rubric &ldquo;sold, as if would be&rdquo;: Hyoscyamus niger. This only says that two images resemble each other. No statements about health or recommendations are attached, and medical or therapeutic advice remains unreplaced.</p>
        </blockquote>


      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – protective patterns, passions, and the path to essence.", "Who You Really Are – Volume 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "The Hidden Dynamics of the 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared – how the subtypes of the same type differ from one another.", "The 27 Personalities of the Enneagram")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/so2", label:"SO2 – The Golden Retriever: Subtype Profile"},
        {route:"beruehmte-sucharit-bhakdi", label:"Portrait: Prof. Dr. Sucharit Bhakdi (SO2w1)"},
        {route:"beruehmte-barack-obama", label:"Portrait: Barack Obama (SO2w1)"},
        {route:"beruehmte-mutter-meera", label:"Portrait: Mother Meera (SO2w1)"},
        {route:"beruehmte-julius-caesar", label:"Portrait: Julius Caesar (SO2w3)"},
        {route:"enneagramm-homoeopathie", label:"Enneagram &amp; Homeopathy"},
      ])}
    </div>
  `);
}

export function juergenKloppPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-juergen-klopp-portrait.jpg" alt="Jürgen Klopp" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Jürgen Klopp</p>
        <p class="krim-portrait-typ">SO1w2 &middot; Social Type 1 with Two-Wing</p>
        <p class="krim-portrait-subtitle">Head Coach of the German National Team, b. 1967 – Dortmund, Liverpool, Red Bull, DFB – Animal equivalent: Goose</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Goose</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The goose is the animal of the social One, and no animal fits Jürgen Klopp more accurately. The goose does not fly alone. It flies in a V-formation, it calls out, it holds the group together, it takes responsibility for the collective. When one goose is exhausted, another takes the lead. The principle is solidarity and the conviction that together you get further than alone.</p>
          <p class="vb-intro">The German football manager Jürgen Klopp, born in 1967 in Stuttgart, was decent as a player and extraordinary as a manager. Not because he was tactically as brilliant as others, but because he understood what teams really need: the feeling of playing for each other. With BVB, he won the German Championship twice and the DFB-Pokal. With FC Liverpool, he won the Champions League in 2019 and the English Championship in 2020—titles Liverpool had waited over thirty years for. No coincidence. A goose finding its formation.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social One: Ideals for the Collective</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The social One (SO1) is the subtype of the One that directs its demand for perfection not at itself or its private environment, but at the collective—at the group, the community, society. Naranjo called this subtype Non-Adaptability: the SO1 does not adapt when it realizes that the collective is taking the wrong path. It stands up. It names what is wrong. It fights for an ideal that goes beyond the individual person.</p>
          <p class="vb-intro">Klopp's ideal was always recognizable: football as a team effort, not a stage for individual players. His system of counter-pressing—immediate collective recovery of the ball after losing it—is not just a tactic. It is a philosophy: everyone runs, everyone fights, everyone is responsible. No single individual saves the game. The collective wins it.</p>
          <p class="vb-intro">When he moved to Liverpool in 2015, he declared himself the Normal One—a direct allusion to José Mourinho's famous Special One. That was not an understatement. That was a commitment: Not I, but We.</p>
        </blockquote>

        <h2 class="vb-section">3. The Two Wing: Warmth as a Leadership Tool</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Two wing (w2) gives the social One something decisive: genuine human warmth. The SO1w2 does not just want the system to be right—he wants the people within it to feel seen and loved. The Two wing turns the idealist into a companion.</p>
          <p class="vb-intro">Klopp hugs his players. He leaps off the bench, clenches his fist, goes wild—and that is no performance. It is a genuine expression. When Mohamed Salah scores a goal, Klopp rejoices as if it were his own. When a player is in a crisis, he conducts the conversation. Not the sports management. Him.</p>
          <p class="vb-intro">This combination of Two wing and social One makes him one of the most beloved managers in the world—not despite his passion, but because of it. The players know: he truly means it. And for a person who truly means it, you run further than for someone who doesn't care.</p>
        </blockquote>

        <h2 class="vb-section">4. The Passion: Wrath as a Collective Conscience</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The passion of the One is called wrath, and Klopp shows it, unlike many other Ones, very directly. When a referee makes a wrong decision, when the collective suffers from an injustice, when the team does not give what it could give—then the goose steps out of the formation.</p>
          <p class="vb-intro">Klopp's outbursts on the sideline are legendary: the flying glasses, the red card he sometimes provokes. That is not a loss of control—this shows the SO1 in its rawest form. It fights for what is right. It does not hold back when the collective is at stake. The wrath is collective, not narcissistic—and that is the decisive difference.</p>
        </blockquote>

        <h2 class="vb-section">5. The Farewell, the Pause – and the Return to Formation</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In May 2024, Klopp left Liverpool after nine years—a farewell that moved the entire city. He said he was running on empty, he needed distance, he had to recover. That is typical SO1w2: the person who gives so much for others eventually needs space for himself.</p>
          <p class="vb-intro">Since early 2024, he had been Head of Global Soccer at Red Bull—an unusual corporate role without a team of his own, for a goose that really wants to fly in formation. After Germany's exit from the 2026 World Cup under Julian Nagelsmann and his subsequent resignation, Klopp was officially presented as the new head coach of the German national team: a four-year contract, the goal being EURO 2028 and the 2030 World Cup, taking charge on August 15, 2026, with Peter Krawietz, Pepijn Lijnders, and Sven Bender as assistant coaches—three companions from his Dortmund and Liverpool days. The goose has found its formation again: no longer in a corporation, but back on the touchline, this time for an entire country.</p>
        </blockquote>

        <h2 class="vb-section">6. The Gift: Belief as Transmission</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What Jürgen Klopp achieved as a manager can best be summed up in one sentence: he believed in his players before they believed in themselves. That is the gift of the SO1w2—not one's own perfection, but belief in the perfection of the collective.</p>
          <p class="vb-intro">Liverpool had waited thirty years for the championship. Dortmund was in financial distress when Klopp arrived. In both cases, he did not just install a new system—he installed a new conviction: We can do this. The goose flies in formation. And sometimes it is enough for one in the formation to call out, and all the others follow.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so1", label:"SO1 – The Goose: Subtype Profile"},
        {route:"beruehmte-friedrich-merz", label:"Portrait: Friedrich Merz (SO1w9)"},
        {route:"beruehmte-angelina-jolie", label:"Portrait: Angelina Jolie (SO1w2)"},
        {route:"beruehmte-brian-wilson", label:"Portrait: Brian Wilson (SO1w2)"},
        {route:"beruehmte-justin-timberlake", label:"Portrait: Justin Timberlake (SO1w2)"},
        {route:"beruehmte-nico-rosberg", label:"Portrait: Nico Rosberg (SO1w2)"},
        {route:"beruehmte-niki-lauda", label:"Portrait: Niki Lauda (SO1w2)"},
        {route:"beruehmte-sucharit-bhakdi", label:"Portrait: Prof. Dr. Sucharit Bhakdi (SO2w1)"},
      ])}
    </div>
  `);
}

export function klausJBehrendtPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-klaus-j-behrendt-portrait.jpg" alt="Klaus J. Behrendt" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Klaus J. Behrendt</p>
        <p class="krim-portrait-typ">SP6w5 &middot; Self-Preservation Type 6 with Five-wing</p>
        <p class="krim-portrait-subtitle">Actor, b. 1953 &ndash; since 1997 "Detective Schenk" in the Cologne Tatort &ndash; Animal correspondence: Rabbit</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Rabbit</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>rabbit</strong> is the animal of Self-Preservation Six &ndash; watchful, cautious, never the first to expose itself, but rather one that thoroughly assesses the situation before moving. Anyone who watches Klaus J. Behrendt as Detective Freddy Schenk in the Cologne "Tatort" recognizes this pattern immediately: the more deliberate, more reflective of the two detectives, one who weighs before acting, and who often serves as a steadying counterweight to his more impulsive partner Ballauf.</p>
          <p class="vb-intro">Behrendt, born in 1953, has played this role since 1997 &ndash; also nearly three decades. Unlike his colleague Dietmar Bär, he appears noticeably more reserved in public: hardly any home-story features, rare but unusually candid interviews in which he has repeatedly spoken about his own insecurities and self-doubt in his profession. The rabbit does not like to show itself unprotected &ndash; when it does, it is deliberate and considered.</p>
        </blockquote>

        <h2 class="vb-section">2. Self-Preservation Six: Security in the Familiar</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro"><strong>Self-Preservation Six (SP6)</strong> seeks security not in a strong group (as with Social Six) or in a single, intense bond (as with Sexual Six), but in reliable, manageable structures of everyday life: fixed routines, a small, familiar circle, clear responsibilities. Behrendt's reserved handling of his own fame &ndash; hardly any public self-staging despite decades in the spotlight &ndash; fits exactly into this pattern.</p>
          <p class="vb-intro">Rather than using his fame for additional visibility, Behrendt has visibly oriented his life around a few, but sustaining bonds and routines. This is not shyness in the ordinary sense, but the typical SP6 strategy: security arises through predictability, not through performance.</p>
        </blockquote>

        <h2 class="vb-section">3. The Five-Wing: The Thoughtful Observer</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Five-wing (w5)</strong> gives Self-Preservation Six an added distance, an analytical, observing quality. Instead of binding to the group to find security, SP6w5 tends to withdraw in order to understand the situation first, before committing. This exact thoughtful, sometimes brooding quality is repeatedly described in Behrendt &ndash; a man who thoroughly considers questions before answering, and who rarely seeks the quick, catchy statement in interviews.</p>
          <p class="vb-intro">This combination of caution (Six) and distance (Five-wing) also explains why Behrendt is so much harder to grasp publicly than his colleague Bär: the Five-wing deliberately holds back part of one's inner world, even where Six on its own would already tend toward openness.</p>
        </blockquote>

        <h2 class="vb-section">4. The Role: Schenk as Counterweight</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Detective Schenk is the more deliberate, often more skeptical of the two detectives in the Cologne "Tatort" &ndash; one who questions Ballauf's more impulsive moves, weighs risks before acting, and thereby lends the duo a credible internal friction. This constellation has worked for nearly 30 years because it does not rest on contrast for its own sake, but on genuine, deeply practiced familiarity between two actors who have known each other for decades.</p>
          <p class="vb-intro">Behrendt himself has emphasized how much security the real, long-standing collaboration with Bär gives him &ndash; a statement that fits exactly the SP6 logic: trust does not arise spontaneously, but through proof over a long period.</p>
        </blockquote>

        <h2 class="vb-section">5. The Man Behind Schenk</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Behrendt has repeatedly spoken openly in interviews about periods of insecurity in his career &ndash; an unusual openness for an actor established for decades, and yet typically SP6: one's own caution is not denied, but named, precisely because it is experienced as real. He consistently keeps his private life out of the public eye, a deliberate, disciplined choice in a profession built on constant visibility.</p>
          <p class="vb-intro">Where Bär publicly celebrates pleasure and sociability, Behrendt comes across in appearances as fundamentally more introspective, more deliberative &ndash; no contradiction to the two men's long friendship, but rather its necessary complement: the watchful observer beside the grounded enjoyer.</p>
        </blockquote>

        <h2 class="vb-section">6. The Legacy: The Rabbit That Looks Closely</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Nearly three decades alongside the same colleague, in the same role &ndash; for Behrendt too, this is a rare constant in the television business, carried by the SP6-typical ability to build and preserve genuine trust over a long period. The Five-wing ensures this reliability never becomes unreflective routine, but stays accompanied by constant, quiet observation.</p>
          <p class="vb-intro">His fellow actor and longtime companion is <a href="javascript:void(0)" data-route="beruehmte-dietmar-baer">Dietmar Bär</a> (SP9w8), who plays the more direct, more grounded Detective Ballauf in the Cologne "Tatort." The enneagrammatic connection between the two core types is notable: Nine and Six are directly linked by one of the two inner straight lines of the Enneagram symbol &ndash; together with Three, they form the inner triangle of the nine points. Both are also Self-Preservation types who each avoid the spotlight in their own way: Bär through cultivating his own comfort, Behrendt through watchful reserve. More in the <a href="javascript:void(0)" data-route="beruehmte-dietmar-baer">portrait of Dietmar Bär</a>.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-dietmar-baer", label:"Portrait: Dietmar Bär (SP9w8) – his Tatort partner Ballauf"},
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/se6", label:"SP6 – The Rabbit: Subtype Profile"},
        {route:"beruehmte-anne-mcbride", label:"Portrait: Dr. Anne McBride (SP6w5)"},
        {route:"beruehmte-stringer-davis", label:"Portrait: Stringer Davis (SP6w5)"},
        {route:"beruehmte-stan-laurel", label:"Portrait: Stan Laurel (SP6w5)"},
      ])}
    </div>
  `);
}

export function leonardBernsteinPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-leonard-bernstein-portrait.jpg" alt="Leonard Bernstein" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Leonard Bernstein</p>
        <p class="krim-portrait-typ">SX7w6 &middot; Sexual Type 7 with Six-wing</p>
        <p class="krim-portrait-subtitle">Conductor, composer, pianist, 1918&ndash;1990 &ndash; Animal correspondence: Chimpanzee</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Chimpanzee at the Podium</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>chimpanzee</strong> is the animal counterpart of the sexual Seven &ndash; playful, socially highly intelligent, always on the lookout for the next intense moment that draws the group under its spell. Few conductors embodied this contagious enthusiasm as physically as Leonard Bernstein: he leapt at the podium, threw himself into the music, and swept the orchestra along in an ecstasy still palpable on recordings today.</p>
          <p class="vb-intro">His breakthrough came almost overnight, on November 14, 1943: when the ailing conductor Bruno Walter fell ill at short notice, the 25-year-old, until then unknown assistant conductor Bernstein stepped in for the New York Philharmonic &ndash; without rehearsal, broadcast live nationwide on radio. The performance became a sensation and made him famous overnight. The chimpanzee does not wait for the perfect opportunity &ndash; it seizes the moment the instant it appears.</p>
        </blockquote>

        <h2 class="vb-section">2. Sexual Seven: Intensity Through Variety</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>sexual Seven (SX7)</strong> seeks intensity not in calm overview but in passionate encounter with ever-new projects. Bernstein refused his entire life to be pinned to a single artistic role: he was simultaneously the celebrated music director of the New York Philharmonic (1958&ndash;1969, the first American-born conductor to lead a major American orchestra), composer of Broadway musicals such as "West Side Story" and "Candide," symphonist with works such as the "Jeremiah" and "Kaddish" symphonies, sought-after concert pianist, and television host.</p>
          <p class="vb-intro">This variety was not dispersal for him but the natural expression of his capacity for enthusiasm: serious music and popular culture, the concert hall and the Broadway stage did not exist in separate worlds for Bernstein. This is exactly Sexual Seven: not mastering the one passion perfectly, but fully living through as many intense experiences as possible.</p>
        </blockquote>

        <h2 class="vb-section">3. The Six-Wing: Education as a Proof of Love</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Six-wing (w6)</strong>, where strongly developed, gives the Seven a relationship-oriented, often almost missionary sense of care. From 1958 to 1972, Bernstein hosted the "Young People's Concerts" &ndash; nationally televised concerts in which he introduced children and teenagers to the fundamentals of classical music with tireless patience. Over decades, he invested a substantial portion of his energy in this educational project, even though it cost him time he could also have used for composing.</p>
          <p class="vb-intro">The same loyal capacity for bonding showed in his close, decades-long relationship with his mentor Serge Koussevitzky and in his faithfulness to institutions such as the Tanglewood Music Center, where he taught young conductors almost until his death. Even during the McCarthy era, when leftist political contacts landed him on blacklists and he had to sign a sworn affidavit to keep his passport, the watchful, anxious caution of the Six-wing toward outside threats showed itself.</p>
        </blockquote>

        <h2 class="vb-section">4. The Passion: Gluttony Between the Stage and Doubt</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The passion of the Seven is called <strong>gluttony</strong> or <strong>excess</strong> &ndash; the insatiable hunger for more. In Bernstein this showed in an almost limitless workload: conducting, composing, teaching, public political engagement &ndash; often all at once, accompanied by excessive smoking (four packs of cigarettes a day) and heavy drinking. In 1970 he hosted a now-notorious fundraiser for the Black Panther movement at his New York apartment &ndash; an event the journalist Tom Wolfe satirized as "radical chic" and that exposed Bernstein to massive public criticism.</p>
          <p class="vb-intro">Behind this excess, however, lay a deep, never fully settled insecurity: Bernstein doubted his whole life whether he had achieved enough as a serious composer, because his time as a conductor took up so much space. This worry about missing one's own "true" calling is typical of the Six-wing: never quite certain whether one's own effort is enough to be truly recognized.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and Shadow</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of SX7w6 shows in Bernstein's ability to combine curiosity and the capacity for bonding: his "West Side Story" fused classical compositional technique with jazz, Latin American rhythms, and Broadway drama into something entirely new, and his "Young People's Concerts" shaped generations of music lovers.</p>
          <p class="vb-intro">The shadow showed in his private life: in 1951 he married the Chilean actress Felicia Montealegre, with whom he had three children &ndash; yet his relationships with men continued throughout the marriage. In 1976 he openly separated to live with a male partner, but returned to Felicia to care for her until her death from cancer in 1978. The flip side of SX7w6: an intensity torn between genuine, deep bonds and an insatiable desire for new experience, often at the cost of great personal pain for everyone involved.</p>
        </blockquote>

        <h2 class="vb-section">6. The Chimpanzee Who Democratized Music</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Leonard Bernstein died in 1990 in New York of heart failure, just weeks after his final concert, which doctors had urgently advised against given his advanced lung disease &ndash; he conducted almost to his last breath. His body of work remains one of the most versatile legacies in American music history: one of the most significant conductors of the 20th century, creator of one of the longest-lasting Broadway musicals of all time, and an educator who opened classical music to a mass audience as no one before him had managed to do.</p>
          <p class="vb-intro">The chimpanzee with the Six-wing: an enthusiasm that never faded, joined with a deep worry about having truly given everything &ndash; and it was exactly out of this tension that he created a life's work reaching far beyond his own insecurity.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in depth &ndash; protective patterns, passions, and the path to essence.", "Who You Really Are &ndash; Volume 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and healing paths from therapeutic practice.", "The Hidden Dynamics of the 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared &ndash; how the subtypes of the same type differ from one another.", "The 27 Personalities of the Enneagram")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/sx7", label:"SX7 – The Chimpanzee: Subtype Profile"},
        {route:"beruehmte-morgan-freeman", label:"Portrait: Morgan Freeman (SX7w6)"},
        {route:"beruehmte-miley-cyrus", label:"Portrait: Miley Cyrus (SX7w6)"},
        {route:"krankheitsportraets-leonard-bernstein", label:"Illness Portrait: Leonard Bernstein – emphysema"},
        {route:"beruehmte-jerry-lewis", label:"Portrait: Jerry Lewis (SX7w6)"},
        {route:"beruehmte-wietske-van-tongeren", label:"Portrait: Wietske van Tongeren (SX7w6)"},
      ])}
    </div>
  `);
}

export function magnusCarlsenPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-magnus-carlsen-portrait.jpg" alt="Magnus Carlsen – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Magnus Carlsen</p>
        <p class="krim-portrait-typ">SP1w9 &middot; Self-Preservation Type 1 with Nine-wing</p>
        <p class="krim-portrait-subtitle">Chess grandmaster, born 1990 in Tønsberg, Norway &ndash; Animal correspondence: Eagle</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Eagle</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Eagle</strong> is the emblem of the self-preservation One &ndash; it hunts not with force but with patience and a gaze that catches every detail. It circles for a long time over the field before it strikes, and when it strikes, no second movement is needed.</p>
          <p class="vb-intro">The Norwegian chess player Magnus Carlsen has been considered the best chess player in the world for over a decade &ndash; not through spectacular combinations, but through an almost inhuman ability to relentlessly convert minimal, barely visible advantages into winning positions. Opponents often describe games against him as a slow crushing: no single mistake decides the game, but the sum of countless subtle imprecisions that the Eagle registers mercilessly and exploits.</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation One: Flawlessness as Craft</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>self-preservation One (SP1)</strong> directs its perfectionism not toward correcting the world, but inward: toward its own precision, its own preparation, uncompromising mastery of its own craft. Naranjo called this subtype <em>Worry</em> &ndash; concern. The SP1 constantly asks itself: Is this position truly exploited to the fullest? Have I seen even the last nuance?</p>
          <p class="vb-intro">Carlsen's playing style is this principle in its rawest form. Where other world-class players rely on risky tactical battles, he seeks the technically cleanest, most error-free continuation &ndash; even in seemingly balanced endgames that others would long since have conceded as a draw. His Elo rating reached 2882 points in 2014, still the highest ever recorded in chess history &ndash; a record built from years of meticulous self-optimization, not isolated flashes of brilliance.</p>
        </blockquote>

        <h2 class="vb-section">3. The Nine-Wing: Letting Go as Strength</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Nine-wing (w9)</strong> adds a quality to the SP1 energy that is rare in elite sport: the ability to let go of status and expectations rather than defending them at all costs. While a One with a weaker Nine wing clings to standards once achieved, a strongly developed Nine-wing can recognize when a fight is no longer worth one's own inner peace.</p>
          <p class="vb-intro">In 2022, Carlsen voluntarily gave up defending his World Chess Championship title &ndash; one of the most prestigious titles in all of sport &ndash; openly explaining that he lacked the motivation for another title match. No scandal, no exhausted retreat, but a calm, clear decision: the title no longer gave him what he needed. An Eagle that voluntarily leaves a branch that everyone else would defend at any cost &ndash; not out of weakness, but because the Nine-wing knows when holding on no longer makes sense.</p>
        </blockquote>

        <h2 class="vb-section">4. The Work: A Decade at the Top</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Carlsen became the youngest grandmaster of his era in 2004, at just 13, and held the world's number-one ranking continuously from 2011 onward &ndash; a dominance without parallel in recent chess history. From 2013 until his voluntary relinquishment in 2023, he held the World Championship title against multiple challengers, including Viswanathan Anand, Sergey Karjakin, Fabiano Caruana, and Ian Nepomniachtchi.</p>
          <p class="vb-intro">Even after stepping back from the classical World Championship title, he remained dominant and unrivaled in rapid and blitz chess, repeatedly winning world titles in these faster formats. The Eagle did not have to abandon its aerie to keep flying &ndash; it simply chose which territory to hunt in.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and Shadow of the Self-Preservation One</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The best of the SP1w9 is a rare combination of relentless precision and inner serenity &ndash; a champion who never plays carelessly, yet never fights for his status when that fight would drain him inwardly. Carlsen's 2022 decision is widely regarded today as a model for a mature relationship with success.</p>
          <p class="vb-intro">The shadow of the SP1 shows in uncompromising strictness toward oneself and, in Carlsen's case, toward the perceived misconduct of others. In 2022, he publicly accused young American grandmaster Hans Niemann of cheating without initially presenting concrete evidence &ndash; an accusation that divided the chess world for months. The fate pattern of the One is <strong>anger</strong>, which here turned not inward but outward, in the form of uncompromising moral certainty. The Eagle that sees clearly can also be deceived by its own precision.</p>
        </blockquote>

        <h2 class="vb-section">6. The Path of Healing: From Control to Freedom</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The healing path of the One leads from anger to serenity &ndash; from the question <em>Must I defend this title at any cost?</em> to the recognition <em>My worth does not depend on this one title.</em> For the SP1w9, this path shows most clearly when letting go is experienced not as defeat, but as liberation.</p>
          <p class="vb-intro">Carlsen's relinquishment of his World Championship defense reads as exactly this step: the willingness to no longer tie one's own worth to a single, ever-recurring proof. The Eagle that no longer needs to prove it is the best &ndash; it simply keeps playing, for the joy of the game itself.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/se1", label:"SP1 – The Worried One: Subtype Profile"},
        {route:"beruehmte-robert-de-niro", label:"Portrait: Robert De Niro (SP1w9)"},
        {route:"beruehmte-anthony-hopkins", label:"Portrait: Anthony Hopkins (SP1w9)"},
        {route:"beruehmte-sting", label:"Portrait: Sting (SP1w9)"},
        {route:"beruehmte-herman-van-veen", label:"Portrait: Herman van Veen (SP1w9)"},
        {route:"beruehmte-judit-polgar", label:"Portrait: Judit Polgár (SP3w4) – defeated him in chess"},
      ])}
    </div>
  `);
}

export function martaManserPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-marta-manser-portrait.jpg" alt="Prof. Dr. Marta Manser – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Prof. Dr. Marta Manser</p>
        <p class="krim-portrait-typ">SO6w5 &middot; Social Type 6 with Five-wing</p>
        <p class="krim-portrait-subtitle">Behavioural biologist, b. 1962 &ndash; Animal correspondence: Meerkat</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The meerkat who decoded the meerkat's early-warning system</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>meerkat</strong> is the animal counterpart of the Social Six &ndash; total interconnection, mutual protection, a constant eye on the community, and the obligatory sentinel that warns of danger before it reaches the group. Few researchers embody this principle as directly as Prof. Dr. Marta Manser: since the 1990s she has studied meerkats' social life in the Kalahari and now directs the Kalahari Research Centre &ndash; an institution itself built on decades of collective teamwork.</p>
          <p class="vb-intro">She became world-famous for demonstrating that meerkats possess a highly complex alarm system: distinct calls for different predators &ndash; raptors, snakes, ground predators &ndash; that function almost like a primitive language. Telling, too, is the title of one of her best-known public lectures: "Teamwork in the Savanna" &ndash; she consistently frames her own research subject as a group achievement, not an individual discovery.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social Six: security through the group's early-warning system</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Social Six (SO6)</strong> seeks security not in individual strength, but in a reliable system of mutual warning, loyalty, and clear roles within the community &ndash; every member carries responsibility for all, and all carry responsibility for every member. Manser's research has scientifically decoded exactly this principle in meerkats: the "sentinel" function, in which individual animals take turns standing guard while the rest of the group forages undisturbed.</p>
          <p class="vb-intro">That she of all people became the internationally leading voice for this collective early-warning system reads like a mirror of her own inner pattern: security arises not from a single strong individual, but from a network of communication that protects the whole group.</p>
        </blockquote>

        <h2 class="vb-section">3. The Five-wing: precise analysis instead of the loud stage</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Five-wing (w5)</strong> grants the Six an analytical reserve &ndash; security arises through sober, exact knowledge, not through charisma or warmth of delivery. In public lectures, Manser shows a calm, matter-of-fact presenting style, unhurried gestures, a presence entirely focused on content &ndash; not entertainment, but precisely conveyed expertise.</p>
          <p class="vb-intro">Fittingly, beyond her fieldwork in the Kalahari, she also built her own captive meerkat colony in Zurich to systematically study communication and cognition under controlled conditions &ndash; typical Five energy: knowledge is not merely gathered but converted into a durable, methodically secured infrastructure.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and shadow</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The strength of the SO6w5 is its ability to make <strong>a community's invisible communication system visible and scientifically provable</strong> &ndash; Manser's work has fundamentally expanded the understanding of animal communication, with over 10,000 citations reaching far beyond her own discipline.</p>
          <p class="vb-intro">The shadow of the Social Six with a Five-wing shows in a certain public reticence: photos and personal details are noticeably hard to find &ndash; typical of a head type who would rather stay in the background of their own research than stand in the spotlight themselves. Security is sought through the system, not through personal visibility.</p>
        </blockquote>

        <h2 class="vb-section">5. The meerkat who understood the meerkat's language</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What Manser gives the world is a precise, scientifically grounded understanding of how a community protects itself from danger through mutual communication &ndash; exactly the principle a Social Six knows from the inside, because it lives by it itself.</p>
          <p class="vb-intro">In the end, one image remains that could hardly fit this compass better: a woman whose archetypal animal is the meerkat, who as a scientist decoded the very system that describes her own security at its core &ndash; the sentinel that warns, so the community can carry on.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${bookTip("enneagramm-zoo", "27 Animal Portraits – each Subtype animal with character, biology and Enneagram connection.", "Enneagramm-Zoo")}
      ${bookTip("archetypen-der-tiere-im-enneagramm", "The archetypal animals of the 9 types as an inner map – images that work instantly.", "Archetypen der Tiere im Enneagramm")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so6", label:"SO6 – The Meerkat: Subtype Profile"},
        {route:"lebensmusterkompass/so6", label:"Life Pattern Compass: SO6 – Meerkat"},
        {route:"beruehmte-tim-clutton-brock", label:"Portrait: Prof. Tim Clutton-Brock (SO6w5)"},
        {route:"beruehmte-immanuel-kant", label:"Portrait: Immanuel Kant (SO6w5)"},
        {route:"beruehmte-grit-strassenberger", label:"Portrait: Prof. Dr. Grit Straßenberger (SO6w5)"},
        {route:"beruehmte-anne-applebaum", label:"Portrait: Anne Applebaum (SO6w7)"},
        {route:"beruehmte-ulrich-ott", label:"Portrait: Dr. Ulrich Ott (SO6w5)"},
        {route:"beruehmte-ulrich-selz", label:"Portrait: Dr. Ulrich Selz (SO6w5)"},
      ])}
      ${animalResearcherMatchBlock("beruehmte-marta-manser")}
    </div>
  `);
}

export function monikaGruberPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-monika-gruber-portrait.jpg" alt="Monika Gruber" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Monika Gruber</p>
        <p class="krim-portrait-typ">SX2w1 &middot; Sexual Type 2 with One-Wing &middot; Herztyp</p>
        <p class="krim-portrait-subtitle">Cabaret artist, actress, b. 1970 – Bavaria's sharpest seductress to truth – Animal equivalent: Camel</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Camel That Looks at a Thousand People at Once</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The camel is the animal of the sexual Two, and no animal describes Monika Gruber more accurately. The camel is tough, enduring, opinionated. It tolerates no bad treatment—but whoever meets it with respect finds one of the most loyal companions in the animal kingdom. The camel stores: energy, water, patience—and when it finally drinks, it drinks up to 150 liters at once. This overflowing energy is the principle of the sexual Two: what it feels, it feels completely. What it gives, it gives entirely.</p>
          <p class="vb-intro">Monika Gruber, born in 1970 in Wasserburg am Inn, is Bavaria's most famous cabaret artist and one of the most successful stage performers in the German-speaking area. Her programs fill halls with thousands of people. And yet—or precisely for that reason—watching her gives one the feeling: She is speaking to me. Only to me. That is the secret of the sexual Two on stage: it creates intimacy on a grand scale. It turns an audience into a single personal encounter.</p>
        </blockquote>

        <h2 class="vb-section">2. SX2: Seduction as a Form of Truth</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Claudio Naranjo called the sexual Two Seduction, and that sounds like manipulation, but it is the opposite: it is the ability to address the other person in such a way that they feel truly seen and truly meant. The sexual Two does not seduce to take. It seduces to establish connection. The deepest longing of the SX2 is not power—it is contact. Genuine, immediate, unfiltered contact.</p>
          <p class="vb-intro">Monika Gruber's stage language is a masterclass in precisely this quality. She speaks Bavarian not as a folkloric accessory, but as the language of intimacy, directness, and belonging. She talks about everyday life, family, the supermarket, politics—and the audience recognizes itself. The SX2 knows instinctively: If I make you laugh, you are with me. If you are with me, you can hear what I actually want to tell you.</p>
          <p class="vb-intro">What she wants to say is often uncomfortable. Monika Gruber is no harmless entertainer. In recent years, she has positioned herself as one of the sharpest critics of political correctness, identity politics, and the societal mainstream. Woke culture, gender-neutral language, COVID measures—she names what she considers wrong without hesitating. Seduction is the channel. Truth is the goal.</p>
        </blockquote>

        <h2 class="vb-section">3. The One Wing: Stance as Second Nature</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The One wing (w1) lends the passionate seductiveness of the SX2 a firm moral axis. The One lives according to principles that are non-negotiable: honesty, justice, backbone. In Monika Gruber, this combines with the Bavarian ethos of a woman who knows where she comes from and who considers it a duty to say so.</p>
          <p class="vb-intro">The One wing is the reason why Monika Gruber does not simply make jokes. She has a stance. She has opinions that she defends even when she gets headwinds for them. She is not convenient. The camel that does not tolerate bad treatment kicks back—and Monika Gruber kicks back verbally when she feels that something is going wrong. Laughter is no fabric softener in this—it is a door opener. Humor as the Trojan horse of truth.</p>
        </blockquote>

        <h2 class="vb-section">4. Overall Impact: Bavarian Warmth with Sharp Teeth</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Whoever experiences Monika Gruber live encounters a contradiction that resolves itself immediately: she is immensely warm and immensely sharp at the same time. She has the closeness of the camel—loyal, reliable, attentive—and the teeth of the camel: the stubborn, opinionated quality that does not subordinate itself. No contradiction. Both belong to the SX2w1: The warmth is real. The sharpness is real. Both come from the same source: the desire for things to be right.</p>
          <p class="vb-intro">Her audience loves her not despite her directness, but because of it. People who feel that much cannot be spoken out loud in public debate find a voice in Monika Gruber—and the feeling of security that arises when someone speaks out what one thinks oneself. The SX2 creates this protective space of shared laughter. And the One wing ensures that in this space, people not only laugh, but also reflect.</p>
        </blockquote>

        <h2 class="vb-section">5. Energetic Impact: Full Presence, No Half Measures</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The energy of the SX2w1 is not subtle. It is there—completely, immediately, indisputably. Monika Gruber on stage is a full-contact experience: she is fully present, fully engaged, fully herself. The camel gives everything when it gives—and Monika Gruber's performances are no calibrated routines, but real, living encounters with a woman who really wants to be there, right now, with this audience.</p>
          <p class="vb-intro">The One wing brings discipline and preparation to this: her programs are crafted with precision, her punchlines land. But the energy beneath is untamed—the passionate longing for connection of the sexual Two, which is satisfied anew every evening. The camel has stored up. Now it may drink.</p>
        </blockquote>

        <h2 class="vb-section">6. The Gift: Humor as Home</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What Monika Gruber gives her audience is hard to name, but immediately palpable: a feeling of home. Not in the sentimental sense—but in the sense of: Here I can be myself. Here I am understood. Here one may laugh, even about things one is otherwise not supposed to laugh about. That is the gift of the SX2w1 at its highest level: a space in which connection and truth are not in contradiction, but are one and the same.</p>
          <p class="vb-intro">Monika Gruber does not make jokes about life—she makes life into a joke, making it bearable, clearer, more honest. The camel that knows a thousand miles of desert knows: it comes down to endurance. And to the ability to find water when you need it most.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/sx2", label:"SX2 – The Camel: Subtype Profile"},
        {route:"beruehmte-matthias-schweighoefer", label:"Portrait: Matthias Schweighöfer (SX2w1)"},
        {route:"beruehmte-tobias-beck", label:"Portrait: Tobias Beck (SX2w1)"},
        {route:"beruehmte-will-smith", label:"Portrait: Will Smith (SO2w3)"},
        {route:"beruehmte-bernard-faye", label:"Portrait: Dr. Bernard Faye (SX2w1)"},
        {route:"beruehmte-pamela-reif", label:"Portrait: Pamela Reif (SX2w3)"},
        {route:"bibel-maria-magdalena", label:"Bible Portrait: Mary Magdalene (SX2w1)"},
      ])}
    </div>
  `);
}

export function omarSyPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-omar-sy-portrait.jpg" alt="Omar Sy – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Omar Sy</p>
        <p class="krim-portrait-typ">SO2w3 &middot; Social Type 2 with Three-wing</p>
        <p class="krim-portrait-subtitle">French actor, born 1978 in Trappes &ndash; Animal correspondence: Golden Retriever</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Golden Retriever</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Golden Retriever</strong> is the animal of the social Two &ndash; an animal that learns early to take responsibility for a group and later extends that care to a far larger audience. Omar Sy grew up as the eldest of ten siblings &ndash; a position that demanded consideration and responsibility for others from a young age, long before he became a public figure himself.</p>
          <p class="vb-intro">Omar Sy was born on January 20, 1978, in Trappes near Paris, the son of Mauritanian immigrants, and grew up in a multicultural environment. Between 1996 and 1997 he worked at the radio station Radio Nova, where he met Fred Testot &ndash; the start of a years-long, publicly visible partnership that shaped his path into public life.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social Two: A Duo That Became Famous Together</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Naranjo called the <strong>social Two (SO2)</strong> <em>Ambition</em>: it wants to have impact, often not alone, but in interplay with others. Starting in 2005, Sy and Testot appeared together in the show <em>Omar et Fred</em> on Canal+ &ndash; a duo format that belonged to both of them equally and helped Sy achieve great popularity in France before he became known internationally.</p>
          <p class="vb-intro">This willingness to build success as a pair rather than performing solo from the start shows the social Two in one of its most fundamental forms: visibility arising from togetherness, not necessarily from going it alone &ndash; a pattern that continued in his later film roles, many of them shaped by strong duo dynamics.</p>
        </blockquote>

        <h2 class="vb-section">3. The Three-Wing: From Radio Station to Internationally Sought-After Film Star</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Three-wing (w3)</strong> lends the social Two the drive to turn popularity into visible, measurable success. In 2011, Sy achieved his international breakthrough with <em>The Intouchables</em> alongside François Cluzet &ndash; the film became the most successful French film of the year, and Sy won the César Award for Best Actor in 2012.</p>
          <p class="vb-intro">He then quickly gained a foothold in Hollywood as well, with roles alongside Harrison Ford in <em>Jurassic World</em> and in <em>X-Men: Days of Future Past</em>, before reaching a global audience in 2021 as master thief Arsène Lupin in the Netflix series <em>Lupin</em>. The Three-wing translated an initial duo career in French television into one of the most internationally visible acting careers of his generation.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow of the Social Two</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The best of the SO2w3 lies in the ability to turn a role that could easily have served stereotypical expectations into a nuanced, globally celebrated character. As caregiver Driss in <em>The Intouchables</em>, Sy gave a character whose backstory could have stayed superficial genuine dignity and depth &ndash; an achievement that carries the SO2's care directly into the acting work itself.</p>
          <p class="vb-intro">The fate pattern of the Two is <strong>pride</strong> &ndash; the conviction of being indispensable to the success of a shared undertaking. In the SO2w3, this can combine with a need to define oneself through success and public recognition, even though Sy himself emphasizes that he sees himself primarily as an actor &ndash; not reduced to a single role or category.</p>
        </blockquote>

        <h2 class="vb-section">5. The Work: From the Eldest of Ten Siblings to a World Star with a Double Foundation</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">From the responsibility of being the eldest of ten children through the radio duo with Fred Testot to his César-winning breakthrough and the global reach of <em>Lupin</em>, a single thread runs through Sy's career: success that repeatedly arises from togetherness, whether with a partner, a fellow actor, or a worldwide audience.</p>
          <p class="vb-intro">The Golden Retriever shares its stage rather than claiming it for itself alone. Omar Sy's path from Trappes through Parisian radio to the international screen carries this drive forward consistently: visibility that grows out of connection, not separation.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/so2", label:"SO2 – The Golden Retriever: Subtype Profile"},
        {route:"beruehmte-carl-weathers", label:"Portrait: Carl Weathers (SO2w3)"},
        {route:"beruehmte-bruno-mars", label:"Portrait: Bruno Mars (SO2w3)"},
      ])}
    </div>
  `);
}

export function queenElizabethIIPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-queen-elizabeth-ii-portrait.jpg" alt="Queen Elizabeth II." class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Queen Elizabeth II.</p>
        <p class="krim-portrait-typ">SP1w9 &middot; Self-Preservation Type 1 with Nine-Wing</p>
        <p class="krim-portrait-subtitle">Queen of the United Kingdom, 1926–2022 – Animal equivalent: Eagle</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Eagle</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Elizabeth Alexandra Mary Windsor ascended the throne in 1952 at the age of twenty-five, following the death of her father King George VI—a throne she had not sought, which had fallen to her through the abdication of her uncle Edward VIII. She said yes. Not with enthusiasm, not with ambition—but with the quiet, absolute resolve of a person who understands that certain tasks are non-negotiable. For seventy years, she renewed this yes every single day. The eagle remained at its post.</p>
          <p class="vb-intro">The British monarch Queen Elizabeth II lived out this pattern in a form that is historically unique. In seventy years, she never gave an interview in which she expressed her personal opinion on a political question. Never. Not because she didn't have one—but because she knew the position was more important than the person. The SP1 does not deny its own wishes out of weakness. It puts them aside out of inner conviction: "This comes first."</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation One: Duty as Life's Purpose</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Her guiding principle was never formulated, but it was palpable: "Never complain, never explain." Here you can see the SP1 in its purest, most disciplined form. She endured what others would not endure—not as a victim, but as an expression of what she considered right.</p>
          <p class="vb-intro">This wing explains why Queen Elizabeth II could remain the center of a country that changed profoundly around her for seventy years. Empire, decolonization, Cold War, Thatcher, Blair, Brexit, pandemic—she outlasted it all without ever taking a position. That is not indifference. That is the capacity of the nine-energy to keep the space open for others. By the Queen remaining silent, the country was allowed to speak.</p>
          <p class="vb-intro">The same shows in her private world: the corgi dogs that accompanied her for a lifetime; the annual stay at Balmoral, the Scottish castle that meant more to her than Buckingham Palace; the long marriage to Prince Philip, based on deep mutual loyalty. The nine wing needs its anchors. It is not weak—it knows where it is rooted.</p>
        </blockquote>

        <h2 class="vb-section">3. The Nine Wing: Peace as a Second Force</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Queen Elizabeth II channeled this inner wrath in the form of duty. She worked until the last year of her life—two days before her death, on September 6, 2022, she still received Prime Minister Liz Truss at Balmoral. She was ninety-six years old. That is no longer a sense of duty. Here we see the SP1w9 in its final, complete consequence: the eagle that leaves its post only when there is no other possibility left.</p>
          <p class="vb-intro">The SP1w9 has a vulnerability: in moments demanding human warmth, it can appear like coldness. The death of Princess Diana in August 1997 became Queen Elizabeth II's toughest public test of her reign. The Queen stayed at Balmoral, followed protocol, showed no emotion—while the country sank into mourning and outrage. The press asked: "Where is the Queen?"</p>
          <p class="vb-intro">From an Enneagram perspective, this moment is not a failure of the person, but the limit of the pattern: The SP1w9 sticks to what is right—and what was right, as she understood it, was protocol and demeanor. That the people needed something else only became clear to her through external pressure. She returned to London, spoke live to the nation, bowed before Diana's coffin. For an SP1w9, that was an extraordinary step: leaving the pattern because the situation demanded it.</p>
        </blockquote>

        <h2 class="vb-section">4. The Passion: Wrath as Inner Rigor</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What Queen Elizabeth II gave to the United Kingdom—and to a world that reinvented itself multiple times in seventy years—can be summarized in one word: constancy. In an era of incessant change, she was the thing that did not change. No scandal made her speak. No crisis drove her from her post. No fashion swept her along.</p>
          <p class="vb-intro">That is the gift of the SP1w9: reliability as home. An eagle sitting on its rock—not because it couldn't move, but because it knows its task is endurance. Queen Elizabeth II took her last breath in Balmoral on September 8, 2022. Her son Charles III succeeded her on the throne. The rock is empty. But it is still there.</p>
        </blockquote>

        <h2 class="vb-section">5. Crisis as a Mirror: 1997 and the Limits of Silence</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The SP1w9 has a weak point: it can seem like cold in moments that require human warmth. The death of Princess Diana in August 1997 became Queen Elizabeth II's toughest public test of her reign. The Queen stayed at Balmoral, followed protocol, showed no emotion &mdash; while the country sank into grief and outrage. The press asked: <em>Where is the queen?</em></p>
          <p class="vb-intro">From an Enneagram perspective, this moment is not a failure of the person, but the limit of the pattern: The SP1w9 is sticking to the right thing &mdash; and the right thing, as she understood it, was protocol and attitude. It was only through external pressure that she became aware that the people needed something different. She returned to London, spoke live to the nation, bowed in front of Diana's coffin. This was an extraordinary step for an SP1w9: leaving the pattern because the situation demanded it.</p>
        </blockquote>

        <h2 class="vb-section">6. The Gift: Constancy as Home</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What Queen Elizabeth II did to the United Kingdom &mdash; and a world that has reinvented itself several times in seventy years &mdash; can be summed up in one word: consistency. In an era of constant change, she was what didn't change. No scandal has made her speak. No crisis drove her from her post. No fashion took her away.</p>
          <p class="vb-intro">This is the gift of SP1w9: reliability as a home. An eagle sitting on its rock &mdash; not because he cannot move, but because he knows that his task is permanent. Queen Elizabeth II breathed her last at Balmoral on September 8, 2022. Her son Charles III. followed her to the throne. The rock is empty. But he's still there.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/se1", label:"SP1 – The Eagle: Subtype Profile"},
        {route:"beruehmte-sting", label:"Portrait: Sting (SP1w9)"},
        {route:"beruehmte-christoph-waltz", label:"Portrait: Christoph Waltz (SP1w2)"},
        {route:"beruehmte-harald-v", label:"Portrait: King Harald V (SP1w9)"},
        {route:"beruehmte-alain-delon", label:"Portrait: Alain Delon (SP1w2)"},
        {route:"beruehmte-carl-xvi-gustaf", label:"Portrait: Carl XVI Gustaf (SP1w9)"},
        {route:"beruehmte-johannes-paul-ii", label:"Portrait: John Paul II (SP1w9)"},
        {route:"beruehmte-joseph-aoun", label:"Portrait: Joseph Aoun (SP1w9)"},
        {route:"beruehmte-konrad-adenauer", label:"Portrait: Konrad Adenauer (SP1w9)"},
        {route:"beruehmte-marie-agnes-strack-zimmermann", label:"Portrait: Marie-Agnes Strack-Zimmermann (SX1w9)"},
        {route:"beruehmte-marie-kondo", label:"Portrait: Marie Kondo (SP1w2)"},
        {route:"beruehmte-phil-collins", label:"Portrait: Phil Collins (SP1w9)"},
        {route:"beruehmte-tim-cook", label:"Portrait: Tim Cook (SP1w9)"},
      ])}
    </div>
  `);
}

export function sahraWagenknechtPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-sahra-wagenknecht-portrait.jpg" alt="Sahra Wagenknecht" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Dr. Sahra Wagenknecht</p>
        <p class="krim-portrait-typ">SO3w2 &middot; Social Type 3 with Two-Wing &middot; Reinforcement type of the three</p>
        <p class="krim-portrait-subtitle">Politician, author, party founder, b. 1969 – Animal equivalent: Cheetah</p>
      </div>

      <div class="page-content">

        <h2 class="vb-section">1. The Quality of the Gaze</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The gaze of the Social Three is confident, externally focused, and penetrating—it seeks the audience, measures impact, and calculates resonance. Sahra Wagenknecht's gaze on talk shows and in parliamentary debates is legendary: calm, precise, slightly sweeping. No nervousness, no distraction. She looks directly where attention lies—and holds it fast.</p>
          <p class="vb-intro">That is the cheetah in position. Still motionless, yet already locked onto the target. The Social Three knows the stage before ever stepping onto it. Wagenknecht instinctively knows how a sentence must sound to linger in memory—and how silence can sometimes ring louder than any response.</p>
          <p class="vb-intro">The Two wing (w2) imparts an additional quality to this gaze: it appears not only self-assured, but inviting. Wagenknecht can listen—or create the impression that she is doing so. This blend of sharpness and warmth is her political trademark.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social Three: Success as Identity, Recognition as Fuel</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Social subtype of Type Three, commonly termed the "prestige type," lives for prestige, status, and public impact. It does not merely want to be successful—it wants everyone to witness it. The stage is not a means to an end, but home. Sahra Wagenknecht has cultivated this energy to a high degree: books that turn into bestsellers, speeches that go viral, and a political party bearing her name.</p>
          <p class="vb-intro">The BSW—Bündnis Sahra Wagenknecht, founded in 2024—is an extraordinary phenomenon both politically and typologically: a party named after an individual that immediately entered three state parliaments. The Social Three builds systems that make her visible. Wagenknecht carried this out with a consistency that astounded even political opponents.</p>
          <p class="vb-intro">Yet she is no populist in the classic sense—she is an analyst of the popular. She understands what moves people and articulates it in a way that lands. That is the gift of the Social Three: not just to perform, but to understand why certain messages resonate.</p>
        </blockquote>

        <h2 class="vb-section">3. The Two Wing: Connection to the People as Political Capital</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Two wing (w2) introduces a crucial addition to the core SO3 structure: the desire to be liked, needed, and present for others. With the Two wing, it is not merely about abstract recognition—it is about personal affection, creating the sense that people want to trust and follow her.</p>
          <p class="vb-intro">Wagenknecht channels this energy masterfully. Her political messaging often sounds like that of someone personally affected—fighting for the disadvantaged because she has experienced it herself. The message is: "I am one of you." And the SO3w2 excels at conveying precisely that—because she feels it too, at least in the moment she utters it.</p>
          <p class="vb-intro">The flip side: the Two wing can tend toward seeking approval and experiencing opposition as a personal attack. Those who criticize Wagenknecht do not merely critique a political position—they challenge an identity. This explains why debates involving her often reach an intensity that extends far beyond objective disagreements.</p>
        </blockquote>

        <h2 class="vb-section">4. Overall Impact: Books, Party, Media, Brand</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Sahra Wagenknecht is one of Germany's most debated politicians—not despite her contradictions, but because of them. She was a communist and now leads a party representing a pragmatic-conservative left. She advocates social justice while simultaneously backing restrictive migration policies. She critiques capitalism while writing books reviewed in mainstream literary columns.</p>
          <p class="vb-intro">The SO3w2 navigates contradictions intuitively—not out of dishonesty, but because she senses what is demanded in any given moment. Adaptability is no flaw, but a competence: to address many distinct milieus, one must speak many distinct languages. Wagenknecht commands this ability at a level rarely matched in the German political landscape.</p>
          <p class="vb-intro">Her books—including Die Selbstgerechten (2021) and Frieden (2023)—are not party platforms, but cultural interventions. They create space for debates that fail to occur elsewhere. That is the Social Three at a conscious level of expression: utilizing success not merely for oneself, but as a platform for something larger.</p>
        </blockquote>

        <h2 class="vb-section">5. The Cheetah: Energetic Impact on the Political Stage</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The cheetah is the fastest land animal on Earth—and it is precise. It does not merely run; it runs with pinpoint accuracy. No other animal embodies the energy of the Social Three as fittingly: speed, focus, efficiency, elegance. Sahra Wagenknecht has fully developed this energy in the political arena. Her speeches are swift, yet never uncontrolled. Her arguments are sharp, yet rarely erratic.</p>
          <p class="vb-intro">Observing Wagenknecht on a panel show reveals this cheetah energy: she awaits the right moment, strikes with precision, and leaves the impression of having far more in reserve. That is no pose—that is typological substance. The SO3w2 does not fight through volume; she fights through timing and impact.</p>
          <p class="vb-intro">At the same time, the cheetah possesses a vulnerability: it cannot sustain long distances. The focus on sprinting means endurance on other levels can suffer. Wagenknecht has required health-related breaks on several occasions. The energy of the SO3 is highly efficient—yet it carries its price.</p>
        </blockquote>

        <h2 class="vb-section">6. The Path of Healing: When Success No Longer Has to Prove Who You Are</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Three’s path to healing leads from the question "What have I achieved?" to the realization "I am—beyond all performance." For the SO3w2, this means: writing books no longer to be heard, but because one has something to say. Entering public debates no longer to gather approval, but to be authentic—even when it comes at a cost.</p>
          <p class="vb-intro">Moments appear in Wagenknecht's public career where this transformation becomes visible: taking uncomfortable positions that temporarily harm her standing because she believes them to be right. The cheetah that no longer hunts merely for applause, but for truth—that is the Social Three at its highest expression.</p>
          <p class="vb-intro">A conscious SO3w2 can become a bridge between camps that have stopped listening to one another. Wagenknecht holds this potential. Whether she realizes it fully remains open. But the cheetah that pauses and reflects before sprinting—that is the energy most urgently needed in politics.</p>
        </blockquote>

      </div>

      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}

      ${relatedLinks([
        {route:"beruehmte-cristiano-ronaldo", label:"Portrait: Cristiano Ronaldo (SO3w2)"},
        {route:"beruehmte-obama", label:"Portrait: Barack Obama (SO2w3)"},
        {route:"beruehmte-wolodymyr-selenskyj", label:"Portrait: Wolodymyr Selenskyj (SP3w2)"},
        {route:"beruehmte-klemens-von-metternich", label:"Portrait: Klemens von Metternich (SO3w2)"},
        {route:"beruehmte-christiaan-barnard", label:"Portrait: Dr. Christiaan Barnard (SO3w2)"},
        {route:"beruehmte-karl-lagerfeld", label:"Portrait: Karl Lagerfeld (SO3w4)"},
        {route:"beruehmte-pharrell-williams", label:"Portrait: Pharrell Williams (SO3w2)"},
        {route:"beruehmte-will-yun-lee", label:"Portrait: Will Yun Lee (SO3w2)"},
        {route:"beruehmte-zoe-kravitz", label:"Portrait: Zoë Kravitz (SO3w2)"},
      ])}
    </div>
  `);
}

export function stormReidPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-storm-reid-portrait.jpg" alt="Storm Reid – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Storm Reid</p>
        <p class="krim-portrait-typ">SP2w3 &middot; Self-Preservation Type 2 with Three-Wing</p>
        <p class="krim-portrait-subtitle">American actress &amp; producer, born 2003 &ndash; Animal correspondence: Hippopotamus</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Hippopotamus</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Hippopotamus</strong> is the animal of the self-preservation Two &ndash; a creature that builds and defends its territory not alone, but together with its closest surroundings. For Storm Reid, that surrounding was her family from the very start: when she was nine, the entire family moved from Atlanta to Los Angeles &ndash; not just her, but the whole pod relocated together.</p>
          <p class="vb-intro">The American actress Storm Reid was born on July 1, 2003, in Atlanta, Georgia, the youngest of four siblings. Her father Rodney works as a personal trainer, her mother Robyn as a stylist and costume designer in the film industry &ndash; a professional closeness to filmmaking already existed within the family long before Storm herself stepped in front of a camera. She landed her first role, in a TV commercial, at age three.</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation Two: A Career as a Shared Family Project</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Naranjo called the <strong>self-preservation Two (SP2)</strong> <em>Me First</em>: care turns first to one's own concrete foundation, before it turns outward. For Storm Reid, this shows in that her career was never a solo endeavor but a project the whole family carried together &ndash; the move to Los Angeles was a joint decision, made to give her talent a stage at all.</p>
          <p class="vb-intro">This principle becomes clearest in 2013: together with her mother Robyn, Storm Reid founded her own production company, A Seed & Wings Productions &ndash; a business she didn't build alone, but literally as a mother-daughter project. Care and professional foundation merge here: the closest bond itself becomes the entrepreneurial groundwork.</p>
        </blockquote>

        <h2 class="vb-section">3. The Three-Wing: Visible Success Alongside a Degree</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Three-wing (w3)</strong> gives the self-preservation Two the drive to build visible, publicly effective success out of a secured foundation. As early as 2013, at age ten, she appeared in <em>12 Years a Slave</em>; 2018 brought the lead role in Disney's <em>A Wrinkle in Time</em>; 2019, the recurring role of Gia in HBO's <em>Euphoria</em>. In 2023, she won a Primetime Emmy Award for her guest appearance in <em>The Last of Us</em> &ndash; all while studying film at the University of Southern California as a full-time student living on campus.</p>
          <p class="vb-intro">This double load of college and film set is typical for the Three-wing: visible success isn't bought at the expense of one's own foundation, but built alongside a solid, long-term base. Storm Reid has publicly defended her decision to complete a regular degree despite an ongoing career, against critics who considered it unnecessary.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow of the Self-Preservation Two</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What distinguishes the SP2w3 is the ability to understand success as something built together with one's closest people, rather than conquered alone &ndash; and to hold onto one's education and family foundation despite growing public visibility. Storm Reid's commitment to educational opportunities for young Black girls in the arts, and her open advocacy for mental health, show how this care extends beyond the closest circle as well.</p>
          <p class="vb-intro">At the centre of the Two stands <strong>pride</strong> &ndash; the conviction of being indispensable through one's own care and one's own building. In the SP2w3, this pride can become a constant need to fill multiple roles at once &ndash; actress, student, entrepreneur &ndash; rather than settling for just one. Reid's tightly packed schedule between film sets, lectures, and her own production company shows how closely these areas have to interlock so that none of them falls short.</p>
        </blockquote>

        <h2 class="vb-section">5. The Work: A Territory That Grows With the Family</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Storm Reid's filmography spans historical dramas, fantasy blockbusters, and award-winning series roles &ndash; a range broader than most child actresses get, who are often locked into one genre early on. A Seed & Wings Productions, the joint venture with her mother, is explicitly dedicated to multicultural stories meant to entertain, educate, and uplift &ndash; a mission that reaches beyond her own acting career.</p>
          <p class="vb-intro">The hippopotamus doesn't expand its territory alone, but together with its own pod, letting that pod grow along with it. Storm Reid's path from commercial baby to Emmy winner and producer shows exactly this pattern: every step of success stays connected to the family that moved with her, co-founded with her, and carries it together from the start.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/se2", label:"SP2 – The Hippopotamus: Subtype Profile"},
        {route:"beruehmte-mr-t", label:"Portrait: Mr. T (SP2w3)"},
        {route:"beruehmte-carlos-santana", label:"Portrait: Carlos Santana (SP2w3)"},
        {route:"beruehmte-quentin-tarantino", label:"Portrait: Quentin Tarantino (SP2w3)"},
        {route:"beruehmte-tom-kaulitz", label:"Portrait: Tom Kaulitz (SP2w3)"},
        {route:"beruehmte-madeline-stuart", label:"Portrait: Madeline Stuart (SP2w3)"},
      ])}
    </div>
  `);
}

export function toniMorrisonPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-toni-morrison-portrait.jpg" alt="Toni Morrison" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Toni Morrison</p>
        <p class="krim-portrait-typ">SP8w9 &middot; Self-Preservation Type 8 with Nine-wing</p>
        <p class="krim-portrait-subtitle">Author &amp; Nobel Prize laureate in literature, 1931&ndash;2019 &ndash; Animal correspondence: Orangutan</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Orangutan</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Orangutan</strong> is the animal of the Self-Preservation Type 8 &ndash; and no image fits Toni Morrison better. The Orangutan is the most solitary of the great apes: it needs no troop, no validation, no audience. It lives in its own way, at its own pace, with a dignity that needs no explanation. Its gaze is calm and deep at the same time &ndash; the gaze of a being that has seen much and suppressed none of it.</p>
          <p class="vb-intro">Toni Morrison wrote about what America had suppressed. Slavery, humiliation, the silence of the survivors. She did so not accusatorially or hysterically, but with the calm of the Orangutan: grounded, patient, inescapable. Those who encounter her books do not come out undamaged &ndash; and that was her intention.</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation Eight: Satisfaction</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Self-Preservation Eight (SP8)</strong> expresses the energy of the Eight through abundance, possession and the securing of one's own territory. Naranjo called this subtype <em>Satisfacción</em>: it is about the satisfaction of material and vital needs &ndash; not from greed, but from the deep knowledge that one can only be strong for others when one is secure oneself.</p>
          <p class="vb-intro">Morrison secured her foundation with unconditional consistency. As a single mother of two sons, she wrote at night when the children were sleeping &ndash; during the day she worked as an editor at Random House. She built an existence that no one could take from her: economically, literarily, intellectually. Her SP8 energy showed not in loudness but in persistence. She did not give up. She never gave up.</p>
        </blockquote>

        <h2 class="vb-section">3. The Nine-Wing: The Dignity of Silence</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Nine-wing</strong> lends the Self-Preservation Eight something precious: patience and spaciousness. The SP8w7 is impulsive, risk-taking, direct &ndash; it wants things immediately. The SP8w9 can wait. It sees the larger picture. It lets things ripen.</p>
          <p class="vb-intro">Toni Morrison's voice had this quality: calm, deep, unhurried. In interviews she spoke slowly and precisely &ndash; every word chosen, no energy wasted. The Nine-wing also gave her the ability to hold many perspectives simultaneously &ndash; those of the perpetrators, the victims, the silent, the dead. Her novel <em>Beloved</em> tells of a mother who kills her child to save it from slavery. Morrison does not judge. She understands. This shows the Nine-wing.</p>
        </blockquote>

        <h2 class="vb-section">4. The Passion: Lust as Witnessing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The passion of the Eight is called <strong>lust</strong> &ndash; as a hunger for the full life, for intensity, for the unvarnished truth. The Self-Preservation Eight directs this hunger toward the concrete: it wants to possess, secure, penetrate what is essential.</p>
          <p class="vb-intro">Morrison's lust was the refusal to look away. She wrote about rape, murder, trauma, the slow destruction of a person through oppression &ndash; with a sensory precision that some readers found unbearable. That was not sadism. That was the passion of the SP8: better the full truth than a comfortable lie. Better to name the uncomfortable than to become complicit in silence.</p>
        </blockquote>

        <h2 class="vb-section">5. The Gift: The Memory of a People</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What Toni Morrison has left the world is more than literature. It is a collective memory. She gave an entire history a language &ndash; the history of African Americans, systematically silenced over centuries. And she did so not as an accuser but as someone who loves: with the conviction that people who know their history are freer than people who have forgotten it.</p>
          <p class="vb-intro">That is the gift of the SP8w9: the combination of strength and patience, of depth and endurance. The Orangutan sitting quietly in the tree, observing everything and retaining everything &ndash; and who, when it speaks, chooses words that remain.</p>
        </blockquote>

      </div>
            ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist \u2013 Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Pers\u00f6nlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/se8", label:"SP8 – The Orangutan: Subtype Profile"},
        {route:"beruehmte-umberto-eco", label:"Portrait: Umberto Eco (SP8w7)"},
        {route:"beruehmte-draupadi-murmu", label:"Portrait: Draupadi Murmu (SP8w9) – the same quiet tenacity after structural disadvantage"},
        {route:"beruehmte-dhapanbal-yunupingu", label:"Portrait: Dhapanbal Yunupingu (SP8w9)"},
        {route:"beruehmte-erich-von-daeniken", label:"Portrait: Erich von Däniken (SP8w9)"},
        {route:"beruehmte-golda-meir", label:"Portrait: Golda Meir (SP8w9)"},
        {route:"beruehmte-jacqueline-mars", label:"Portrait: Jacqueline Mars (SP8w7)"},
        {route:"beruehmte-jamaica-kincaid", label:"Portrait: Jamaica Kincaid (SO8w9)"},
        {route:"beruehmte-michelle-obama", label:"Portrait: Michelle Obama (SO8w7)"},
      ])}
    </div>
  `);
}

export function willSmithPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-will-smith-portrait.jpg" alt="Will Smith" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Will Smith</p>
        <p class="krim-portrait-typ">SO2w3 &middot; Social Type 2 with Three-Wing &middot; Herztyp</p>
        <p class="krim-portrait-subtitle">Actor, rapper, b. 1968 – Fresh Prince, Ali, Oscar 2022 – Animal equivalent: Golden Retriever</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Golden Retriever Who Wants to Embrace the World</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Golden Retriever is the animal symbol of the Social Type 2—and Will Smith is perhaps the most famous Golden Retriever personality in the entertainment world. He is naturally approachable, warm, engaging. He wants everyone to feel good. He wants everyone to laugh. He wants to be loved—and he gives everything he has to get it. No other animal in the Enneagram universe radiates this kind of unconditional, active, almost contagious warmth like the Golden Retriever. No other human being in 1990s and 2000s Hollywood embodied this warmth as completely as Will Smith.</p>
          <p class="vb-intro">The American actor Will Smith, born in Philadelphia in 1968 and raised in modest circumstances, began his career as a rapper—and as the Fresh Prince, became the darling of an entire generation within just a few years. His energy was irresistible: effervescent, playful, warm—and always directed at the audience. The Social Two does not live for themselves. They live for others. Will Smith did not just need the audience as spectators—he needed them as recipients of his energy, as confirmation that he is welcome.</p>
        </blockquote>

        <h2 class="vb-section">2. SO2: Ambition as a Form of Love</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Claudio Naranjo called the Social Two "Ambition"—and that is no contradiction to caregiving, but its engine. The Social Two does not just want to help: they want to be the greatest at helping. They do not just want to be loved: they want to be indispensably loved. Their ambition is not an end in itself—it is their way of ensuring their love lands. The more they achieve, the larger their stage, the more people they can reach. The more people belong to them.</p>
          <p class="vb-intro">Will Smith's career follows this exact inner logic. From The Fresh Prince of Bel-Air to Men in Black, Ali, The Pursuit of Happyness, all the way to his 2022 Oscar for King Richard—every film is simultaneously an acting achievement and an offering: I am here for you. I entertain you. I move you. I am worthy of being loved. The Social Two does not simply give—they give with the awareness that the giving should be seen. Not out of vanity, but out of a deep need to belong.</p>
        </blockquote>

        <h2 class="vb-section">3. The Three Wing: Brilliance in the Service of Connection</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Three wing (w3) turns the warmhearted helper into a performer. Type Three lives for the spotlight, for image, for success—and in Will Smith, this wing merges seamlessly with the SO2 core pattern: His success is proof of his love. His shine is the channel through which his warmth reaches the world. The Three wing gives him discipline, drive, and the ability to constantly reinvent himself—from rapper to sitcom star, from blockbuster king to Oscar winner.</p>
          <p class="vb-intro">At the same time, the Three wing carries a danger: mistaking image for identity. For years, Will Smith very deliberately crafted his image—the perfect husband, the perfect father, the perfect friend of humanity. In his autobiography Will (2021), he revealed how much of that was protection: a facade over deep insecurities, a traumatic father-son relationship, and the fear of not being good enough at his core.</p>
        </blockquote>

        <h2 class="vb-section">4. The Night of the Oscars: When the Golden Retriever Bit</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The slap on the Oscar stage in 2022 is a textbook typological document. Chris Rock made a joke about Jada Pinkett Smith's alopecia—and Will Smith stood up, walked to the stage, and struck him. It was a moment that shattered the carefully constructed image of the radiant crowd-pleaser in a fraction of a second.</p>
          <p class="vb-intro">From an SO2w3 perspective, this moment is not baffling, but understandable—and tragic. The Social Two protects the people who belong to them. Jada is the core of his tribe—and for years, the Three wing had taught him to gloss over pain, to smile, to keep going. On that night, what was inside broke through the outer facade—the Golden Retriever, which usually only wags its tail, bit. Not out of calculation, but because the protective impulse was stronger than the image.</p>
          <p class="vb-intro">In the Enneagram, Type 2 moves under stress toward Type 8—and that Eight stress point is precisely what was visible in that moment: control over one's territory, protection of the pack, direct action without a filter. No more Two-smile. Just the Eight-impulse: I will not allow this. Then came the retreat—tears, remorse, gratitude. The Two resurfaced.</p>
          <p class="vb-intro">Minutes later, he stood weeping on stage, holding his Oscar, speaking of love and calling. That is Will Smith: both at once—the injury and the warmth, the outburst and the remorse, the human being behind the image.</p>
        </blockquote>

        <h2 class="vb-section">5. Energetic Impact: Sun with Clouds</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Will Smith's energy is solar: bright, magnetic, warming. He walks into a room—and the room lights up. He laughs—and others laugh along. He speaks about his children—and you feel that he genuinely means it. This is no performance in a cold sense: it is the genuine energy of a person who lives in connection and thrives through connection.</p>
          <p class="vb-intro">And yet: behind this sun lies a long shadow. The Social Two carries the passion of Pride—the belief that one must be needed to be valuable. The belief that love must be earned, not simply received. Will Smith has earned a lot—and yet the question of whether he feels truly loved without earning it runs through his entire life's work: from his autobiography to cinema, from the stage to that single moment when, if only for a brief instant, his entire image collapsed.</p>
        </blockquote>

        <h2 class="vb-section">6. The Gift: Warmth That Changes the World</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What Will Smith has given to the world cannot be reduced to filmographies. He showed an entire generation that one can be successful and warmhearted—that ambition and humanity are not mutually exclusive. The Pursuit of Happyness is not just a film—it is a promise: If you fight hard enough, if you love yourself enough and love your child enough, morning will come. Notably: His son Jaden Smith did not just co-star in that film—he is also an SO2w3 in the Enneagram, just like his father. The Golden Retriever brought his puppy along.</p>
          <p class="vb-intro">Here you can see the SO2w3 at its highest level: a person who uses their stage not for self-aggrandizement, but for the message that love is possible—even if you started at the very bottom. The Golden Retriever with a Three wing can make the world a warmer place—if he learns to offer that warmth to himself as well.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so2", label:"SO2 – The Golden Retriever: Subtype Profile"},
        {route:"beruehmte-sucharit-bhakdi", label:"Portrait: Prof. Dr. Sucharit Bhakdi (SO2w1)"},
        {route:"beruehmte-barack-obama", label:"Portrait: Barack Obama (SO2w1)"},
        {route:"beruehmte-zoe-saldana", label:"Portrait: Zoe Saldaña (SO2w3)"},
        {route:"beruehmte-alicia-keys", label:"Portrait: Alicia Keys (SO2w3)"},
        {route:"beruehmte-julius-caesar", label:"Portrait: Julius Caesar (SO2w3)"},
        {route:"beruehmte-kamala-harris", label:"Portrait: Kamala Harris (SO2w3)"},
        {route:"beruehmte-lea-michele", label:"Portrait: Lea Michele (SO2w3)"},
        {route:"beruehmte-monika-gruber", label:"Portrait: Monika Gruber (SX2w1)"},
        {route:"beruehmte-napoleon-bonaparte", label:"Portrait: Napoleon Bonaparte (SO2w3)"},
        {route:"beruehmte-nina-dobrev", label:"Portrait: Nina Dobrev (SO2w3)"},
        {route:"beruehmte-usain-bolt", label:"Portrait: Usain Bolt (SO2w3)"},
        {route:"beruehmte-usher", label:"Portrait: Usher (SO2w3)"},
      ])}
    </div>
  `);
}

export function joachimLlambiPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-joachim-llambi-portrait.jpg" alt="Joachim Llambi – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Joachim Llambi</p>
        <p class="krim-portrait-typ">SP2w1 &middot; Self-Preservation Type 2 with One-wing</p>
        <p class="krim-portrait-subtitle">Dance judge, entrepreneur and TV juror, b. 1962 &ndash; Animal correspondence: Hippopotamus</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The hippopotamus who defends its territory against every sloppiness</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>hippopotamus</strong> is the animal of the self-preservation Two &ndash; outwardly round, warm, sometimes even clumsy, yet the moment its territory feels threatened, it reveals a force no one thought possible. Joachim Llambi, born in 1962, was himself an active competitive ballroom and Latin dancer for years before becoming an internationally licensed adjudicator &ndash; since 2006 he has been known as a judge on "Let's Dance" for his mercilessly direct, often feared comments.</p>
          <p class="vb-intro">His territory is not fame or attention, but the craft of dance itself: the moment technique looks sloppy, posture careless, or preparation insufficient, the measured commentator turns into an uncompromising critic whose bluntness has few equals in German television.</p>
        </blockquote>

        <h2 class="vb-section">2. The self-preservation Two: care that is allowed to hurt</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>self-preservation Two (SP2)</strong> secures closeness and significance not through demonstrative caretaking, but through quiet indispensability &ndash; Naranjo called this subtype "privilege." In Llambi this shows in a form that at first glance looks like the opposite of care: his sharpest criticism is almost always aimed at the contestants in whom he himself sees the most potential &ndash; those he is indifferent to rarely feel his full harshness.</p>
          <p class="vb-intro">In numerous interviews he has stressed that the blunt, uncomfortable feedback is itself the real act of care: anyone who genuinely wants to improve needs no flattery, only the honest, sometimes painful truth. Here we see the Two behind the harshness &ndash; not indifference, but a form of care that refuses to settle for comfortable praise.</p>
        </blockquote>

        <h2 class="vb-section">3. The One-wing: the standard that admits no deviation</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>One-wing (w1)</strong> lends the self-preservation Two an incorruptible standard of quality against which everything must be measured. Llambi's judgments are never arbitrary or moody &ndash; they follow the traceable, technical criteria of competitive ballroom dancing, a sport he was active in for decades himself and in which he is internationally accredited as an adjudicator.</p>
          <p class="vb-intro">It is precisely this combination of care and adherence to principle that makes his criticism so hard to dismiss: he does not judge to demonstrate power over the contestants, but because he is convinced there is a correct, learnable way to dance well &ndash; and that it would be unfair to the contestant to deviate from it just to appear likeable in the moment.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and shadow</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The best of the SP2w1 is its ability to <strong>show genuine care even when it is uncomfortable and unpopular</strong> &ndash; Llambi's appreciation for contestants who accept his criticism and visibly improve has been documented across many seasons of "Let's Dance," as has his palpable pride when initial clumsiness turns into real dancing skill.</p>
          <p class="vb-intro">The shadow of the self-preservation Two with a One-wing shows in how easily the line between principled harshness and hurtful sharpness can blur: Llambi has repeatedly had to publicly justify or apologize for individual comments seen as going too far &ndash; a risk that arises when one's own conviction about the "correct" feedback is taken more seriously than the other person's immediate feelings.</p>
        </blockquote>

        <h2 class="vb-section">5. From competitive dancer to entrepreneur to feared judge</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">It is telling for the self-preservation Two that Llambi's security never depended solely on his television presence: alongside his dance career, he built his own insurance brokerage over the years &ndash; a practical, economically independent foundation that allowed him to voice his opinion on "Let's Dance" freely and unfiltered, without depending on audience approval.</p>
          <p class="vb-intro">This material independence is typical for the subtype: the self-preservation Two secures its own footing first, before stepping into a role where conflict and unpopularity are unavoidable &ndash; whoever does not economically depend on applause can afford harsh truths.</p>
        </blockquote>

        <h2 class="vb-section">6. The hippopotamus whose harshness is an act of love</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What makes Llambi unique in German television is the consistency with which he combines care and principle instead of choosing between being nice and being honest &ndash; his criticism is rarely groundless, almost always technically justifiable, and as a rule directed at contestants whose development he genuinely cares about.</p>
          <p class="vb-intro">His archetypal animal, the hippopotamus, sums it up exactly: his seemingly relentless harshness, on closer inspection, is not indifference but a form of care that refuses to make things easy with pleasant words &ndash; and that, contrary to first appearances, remains exactly that: a form of devotion.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/se2", label:"SP2 – The Hippopotamus: Subtype Profile"},
        {route:"lebensmusterkompass/se2", label:"Life Pattern Compass: SP2 – Hippopotamus"},
        {route:"beruehmte-jack-black", label:"Portrait: Jack Black (SP2w1)"},
        {route:"beruehmte-gloria-von-thurn-und-taxis", label:"Portrait: Gloria von Thurn und Taxis (SP2w1)"},
        {route:"beruehmte-soeren-kierkegaard", label:"Portrait: Søren Kierkegaard (SP2w1)"},
      ])}
    </div>
  `);
}

export function johnIoannidisPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-john-ioannidis-portrait.jpg" alt="Prof. Dr. John Ioannidis – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Prof. Dr. John Ioannidis</p>
        <p class="krim-portrait-typ">SO7w6 &middot; Social Type 7 with Six-wing</p>
        <p class="krim-portrait-subtitle">Physician, epidemiologist &amp; research methodologist, born 1965 &ndash; Animal correspondence: Beaver</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Beaver Who Repaired the System Itself</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Beaver</strong> is the animal of Social Type 7 &ndash; an animal that does not build for itself alone, but reshapes entire ecosystems that many others come to depend on. Prof. Dr. John Ioannidis, born in 1965 in New York and raised in Athens, graduated top of his class from the University of Athens medical school in 1990. Rather than settling for a distinguished clinical career, he turned to a question almost no one before him had seriously asked: how reliable is science itself, really?</p>
          <p class="vb-intro">His answer, the 2005 essay "Why Most Published Research Findings Are False," became the most-read article in the history of the journal PLOS &ndash; over three million views. No beaver builds a single dam for itself alone. Ioannidis built an entire system for science's self-correction.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social Seven: Sacrifice for the Larger Cause</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Naranjo called the <strong>Social Seven (SO7)</strong> <em>Sacrifice</em>: unlike the self-preservation Seven, who keeps an eye on her own network and security, the SO7 places a larger, idealistic cause above her own comfort and even her own safety. In 2014, Ioannidis co-founded the Meta-Research Innovation Center (METRICS) at Stanford University with Steven Goodman &ndash; not a personal prestige project, but an institution that builds worldwide networks of meta-researchers, organizes policy working groups, and replicates similar centers in other countries, including METRIC-Berlin.</p>
          <p class="vb-intro">This willingness to sacrifice showed most clearly during the Covid-19 pandemic. When Ioannidis argued publicly as early as March 2020 that the actual fatality rate of Covid-19 might be considerably lower than the estimates of the time, and that some lockdown measures might be overreactions, he met fierce pushback &ndash; from colleagues, from the media, from politics. He could have stayed quiet to protect his spotless scientific reputation. Instead he stood by his numbers, defended his methodology in public debate, and refused to be swayed by the political charge of the topic. Later meta-analyses confirmed his estimates were not outliers, but fell within the range of other independent studies. This shows the SO7 at its most integrous: openly holding one's position for the sake of the scientific matter, even when it comes at real personal cost.</p>
          <p class="vb-intro">This stance &ndash; loyal to the science, not to public opinion or to his own career &ndash; is at the core of what made Ioannidis a morally integrous voice during that time: he consistently appealed to data and methodology rather than political camps, at a time when many others did exactly the opposite.</p>
        </blockquote>

        <h2 class="vb-section">3. The Six-wing: Rigor Instead of Gut Feeling</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Six-wing</strong> gives the Social Seven additional precision, an alert distrust of hasty claims, and a loyalty to verifiable facts rather than to authorities. With over a thousand published papers and more than a hundred thousand citations, Ioannidis is one of the most-cited living scientists &ndash; a sheer volume of meticulous, methodologically vetted work that would be hard to imagine for a pure Seven without this wing.</p>
          <p class="vb-intro">The Six-wing also shows in his underlying stance: he does not distrust science itself, but the uncritical acceptance of individual study results &ndash; exactly the vigilance that marks a Six, here transformed not into fear, but into constructive methodological critique.</p>
        </blockquote>

        <h2 class="vb-section">4. Science as a Shared Structure</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What sets Ioannidis apart from many other prominent scientists is that his entire body of work is oriented toward the collective: he does not merely improve his own research, but the rules by which all research worldwide operates. METRICS trains students, connects scientists across national borders, and provides tools any researcher can use. The beaver does not build for itself &ndash; it reshapes the landscape so an entire ecosystem benefits.</p>
          <p class="vb-intro">His early warnings about methodological weaknesses in nutrition, genetics, and neuroscience research followed the same pattern: not sensationalizing individual studies for attention, but the persistent effort to make the system as a whole more reliable.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and Shadow</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SO7w6 shows in Ioannidis in rare, pure form: he consistently placed scientific integrity above popularity, above political approval, and above his own public reputation. At a time when many scientists yielded to social pressure, he held to what the data actually showed &ndash; even when that was uncomfortable.</p>
          <p class="vb-intro">The shadow of the Seven lies in the risk of scattering across too many topics and projects &ndash; a real temptation with over a thousand publications. But the Six-wing acts here as a corrective: it prevents superficial jumping from topic to topic and upholds the methodical rigor that makes Ioannidis's life's work credible in the first place.</p>
        </blockquote>

        <h2 class="vb-section">6. The Man Who Measured Science Against Itself</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Prof. Dr. John Ioannidis did not settle for doing good research himself &ndash; he took on the more uncomfortable, more important question of whether research itself still delivers on its promises. For that he repeatedly accepted criticism, hostility, and political pushback, without deviating from his methodological line. The beaver with the Six-wing does not build the most spectacular structure &ndash; it builds the one that lasts longest, because it stands on verifiable ground.</p>
          ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
          ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
          ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
        </blockquote>

        ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so7", label:"SO7 – The Beaver: Subtype Profile"},
        {route:"beruehmte-nikola-tesla", label:"Portrait: Nikola Tesla (SP4w5)"},
        {route:"beruehmte-frank-rosell", label:"Portrait: Prof. Dr. Frank Rosell (SO7w6)"},
        {route:"beruehmte-christian-drosten", label:"Portrait: Prof. Dr. Christian Drosten (SO7w6) – the counterpoint in the same crisis"},
        {route:"beruehmte-rupert-spira", label:"Portrait: Rupert Spira (SO7w6)"},
        ])}
      </div>
    </div>
  `);
}

export function margaretRutherfordPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-margaret-rutherford-portrait.jpg" alt="Margaret Rutherford – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Margaret Rutherford</p>
        <p class="krim-portrait-typ">SP9w8 &middot; Self-Preservation Type 9 with Eight-wing</p>
        <p class="krim-portrait-subtitle">Actress, 1892&ndash;1972 &ndash; Animal correspondence: Elephant</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Elephant</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Elephant</strong> is the animal of Type 9 &ndash; weighty, unhurried, with a memory that forgets nothing and a calm that doesn't break even under pressure. Margaret Rutherford was exactly this elephant: a physically commanding, "formidable" stage presence who dominated every scene by mere being, without ever seeming loud or aggressive.</p>
          <p class="vb-intro">As Miss Marple in four film adaptations (1961&ndash;1964) and as Madame Arcati in "Blithe Spirit," she embodied characters who don't work through speed or sharpness, but through unhurried, reassuring steadiness &ndash; with a sudden burst of resolve the moment it's needed.</p>
        </blockquote>

        <h2 class="vb-section">2. Self-Preservation Nine: Appetite as Refuge</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Naranjo called the <strong>Self-Preservation Nine (SP9)</strong> <em>Appetite</em>: security through habit, through settling comfortably into the familiar, through routine as a buffer against a deeper inner emptiness. Rutherford's childhood was marked by catastrophes that seem almost unbearable: her father killed her grandfather and was committed to an asylum; her mother later took her own life while Rutherford was still a child. She was raised by an aunt.</p>
          <p class="vb-intro">Throughout her life she suffered from severe depression, underwent electroconvulsive therapy &ndash; and hid nearly all of it behind a public persona full of warmth and comedic energy. Her marriage to actor Stringer Davis, which she entered only at age 53 and which held until her death, was exactly this kind of reliable, unspectacular routine that gives the SP9 stability where the world itself offers none.</p>
        </blockquote>

        <h2 class="vb-section">3. The Eight-Wing: Strength Behind the Steadiness</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Eight-wing</strong> gives the Self-Preservation Nine a hidden assertiveness barely visible at rest. The <strong>SP9w8</strong> appears comfortable and unhurried &ndash; but possesses a real substance that surfaces exactly when it's needed.</p>
          <p class="vb-intro">In Rutherford this showed in her professional care and firmness of principle: she initially hesitated to take the role of Miss Marple out of respect for Agatha Christie's own vision of the character &ndash; and agreed only after personally consulting the author. Not adaptation at any cost, but a clear, self-assured stance toward her own craft. The same quiet resolve showed when she took in young Gordon Langley Hall and raised him as her own &ndash; a responsibility she carried without fuss, but with full commitment.</p>
        </blockquote>

        <h2 class="vb-section">4. The Passion: Inertia as Self-Forgetting</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The passion of the Nine is called <strong>Inertia</strong> &ndash; not in the sense of laziness, but as a self-forgetting in favor of the familiar and comfortable. In Rutherford this took a particularly striking form: instead of actively fighting her depression or processing it publicly, she rather disappeared into it, submerged it under the same roles, the same ensemble, the same marriage &ndash; a falling-asleep toward her own distress, not a fight against it.</p>
          <p class="vb-intro">The flip side shows in how completely this inertia concealed the actual illness: contemporaries remember almost exclusively the comedic joy, hardly the woman behind it. The Nine can forget herself so thoroughly that others forget her too.</p>
        </blockquote>

        <h2 class="vb-section">5. The Gift: The Carrying Presence</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What Margaret Rutherford gave her audience was a rare combination: the reassuring weight of a woman who threatened no one, paired with a comedic precision that carried every scene without overwhelming it. Her characters often failed against the world around them &ndash; and almost always remained good-natured, never bitter.</p>
          <p class="vb-intro">The gift of the SP9w8 is exactly this carrying presence: someone who has weight without crushing, who radiates calm even while an entirely different battle rages within. The elephant carries its burden without showing it &ndash; and exactly there lies its quietest, greatest strength.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/se9", label:"SP9 – The Elephant: Subtype Profile"},
        {route:"beruehmte-angela-merkel", label:"Portrait: Angela Merkel (SP9w8)"},
        {route:"beruehmte-abida-parveen", label:"Portrait: Abida Parveen (SP9w8)"},
        {route:"beruehmte-hans-dietrich-genscher", label:"Portrait: Hans-Dietrich Genscher (SP9w8)"},
        {route:"beruehmte-kevin-james", label:"Portrait: Kevin James (SP9w8)"},
        {route:"krankheitsportraets-margaret-rutherford", label:"Illness Portrait: Margaret Rutherford (SP9w8) – depression and dementia"},
        {route:"beruehmte-stringer-davis", label:"Portrait: Stringer Davis (SP6w5) – her husband"},
        {route:"beruehmte-charles-laughton", label:"Portrait: Charles Laughton (SP9w8)"},
      ])}
    </div>
  `);
}

export function sergioBambarenPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-sergio-bambaren-portrait.jpg" alt="Sergio Bambarén – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Sergio Bambarén</p>
        <p class="krim-portrait-typ">SO9w8 &middot; Social Type 9 with Eight-wing</p>
        <p class="krim-portrait-subtitle">Author and surfer, born 1960 &ndash; Animal correspondence: Buffalo</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Buffalo That Chose the Herd of the Ocean</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>buffalo</strong> finds its self not as a lone wanderer, but in connection to something larger it belongs to. Sergio Bambarén, born 1960 in Lima, got his first surfboard from his father at age seven – the next day he rode his first wave, a moment he himself describes as "more than magical." After studying chemical engineering at Texas A&M University, he moved into an international corporate career, becoming general manager of a UK-based company in Australia.</p>
          <p class="vb-intro">At age 34, he gave up this secure position entirely to "find the true purpose of his life" – not a gradual exit, but a clean break. On a sabbatical in Portugal, on the beach of Guincho, he encountered a lonely dolphin that inspired his first novel: 'The Dolphin, Story of a Dreamer.'</p>
        </blockquote>

        <h2 class="vb-section">2. The Social Nine: Ambassador of a Shared Longing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Social Nine (SO9)</strong>, per Naranjo, gains her identity by dissolving into a cause larger than herself. In Bambarén this shows throughout his entire body of work: his books speak not of individual ambition, but of the wisdom of the ocean, the power of community, and the shared human longing for a meaningful life – themes aimed at a collective "we," not personal fame.</p>
          <p class="vb-intro">As a speaker, he describes himself as someone who speaks "straight from the heart – and to the heart," with messages about "conscious leadership, impact, and the strength of community" – not his own self at the center, but the connection between speaker and audience, between human and nature.</p>
        </blockquote>

        <h2 class="vb-section">3. The Eight-wing: The Radical Break From a Secure Career</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Eight-wing</strong> gives the social Nine a resolve that rarely stays timid once a decision is made. Instead of gradually working through his dissatisfaction with the corporate world or waiting for a more comfortable exit, Bambarén resigned his position as general manager entirely at age 34 – with no safety net, no concrete plan B, only the certainty that he had to search for something else.</p>
          <p class="vb-intro">This all-or-nothing quality carries through to today: his debut novel was initially self-published before growing into an international bestseller with over ten million copies sold in forty languages – a gamble only taken by someone willing to carry his own work alone if necessary, rather than waiting for a publisher's approval.</p>
        </blockquote>

        <h2 class="vb-section">4. The Work: From Bestseller to the Big Screen</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">'The Dolphin, Story of a Dreamer' was adapted into a film by 20th Century Fox in 2009 and was considered for an Oscar. Since then, Bambarén has published over 25 more books, released in numerous languages and countries – poetic, often parable-like works about the beauty of nature and the search for personal happiness.</p>
          <p class="vb-intro">Today he speaks worldwide as a keynote speaker, weaving his personal life story together with the timeless wisdom of the sea – the same ocean that once gave him the courage for a new beginning becomes the recurring symbol of his entire public message.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and Shadow of the Social Nine with Eight-wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SO9w8 shows in Bambarén in the rare ability to make a radical, existential decision and then turn it into a message millions of people recognize as their own longing – individual boldness in the service of a shared feeling.</p>
          <p class="vb-intro">The shadow of the Nine shows in how his own, very personal gamble almost entirely disappears behind the universal, relatable message in public perception – the person Bambarén deliberately steps back behind the universal "you can find your dream" that he preaches.</p>
        </blockquote>

        <h2 class="vb-section">6. The Dreamer Who Dared the Leap Into the Water</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Sergio Bambarén's path shows the social Nine with Eight-wing in its boldest form: a radical, uncompromising break from a secure career, followed by a life's work devoted entirely to the connection between people, community, and nature. The buffalo doesn't leave the safe pasture lightly – but when it does, it does so completely.</p>
          ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
          ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypes")}
          ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
        </blockquote>

        ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/so9", label:"SO9 – The Buffalo: Subtype Profile"},
        {route:"beruehmte-ronald-reagan", label:"Portrait: Ronald Reagan (SO9w8)"},
        {route:"beruehmte-willy-brandt", label:"Portrait: Willy Brandt (SO9w8)"},
        {route:"beruehmte-carlo-ancelotti", label:"Portrait: Carlo Ancelotti (SO9w8)"},
        ])}
      </div>
    </div>
  `);
}

export function jerryLewisPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-jerry-lewis-portrait.jpg" alt="Jerry Lewis – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Jerry Lewis</p>
        <p class="krim-portrait-typ">SX7w6 &middot; Sexual Type 7 with a Six Wing</p>
        <p class="krim-portrait-subtitle">1926–2017 – American comedian, director, philanthropist – Animal correspondence: Chimpanzee</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Chimpanzee Who Threw Himself Into the Moment</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>chimpanzee</strong> is the animal of the sexual Seven – not spread across many bonds, but capable of throwing itself into a single thing with an intensity that knows no half measures. Jerry Lewis, born Joseph Levitch in 1926 in Newark, New Jersey, grew up largely with relatives while his vaudevillian parents toured – expelled from two schools, he had already developed a record-miming routine as a child, one he threw himself into with total commitment whenever an audience was available.</p>
          <p class="vb-intro">This early pattern – throwing himself completely into a single moment, a single stage, a single bond, rather than spreading his attention thin – carried him through his entire life. The chimpanzee doesn't thrash around at random; it picks a branch, a companion, a moment – and hangs its full weight into it.</p>
        </blockquote>

        <h2 class="vb-section">2. The Sexual Seven: Total Fusion Instead of Spreading Thin</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>sexual Seven (SX7)</strong> seeks not the abundance of many options but complete fusion with a single idea, person, or moment. Naranjo called this subtype <em>Suggestibility</em>: the ability to give oneself so completely to a counterpart that one's own enthusiasm becomes contagious. That is exactly what the ten-year partnership with Dean Martin was – not merely a stage collaboration, but a fusion of two performers into a single figure, "Martin & Lewis." When it broke apart in 1956, Lewis later described an outright breakdown – he "couldn't put one foot in front of the other." It wasn't the loss of a business partner that threw him off course, but the loss of that one, total bond itself.</p>
          <p class="vb-intro">Only when he spontaneously stepped in for Judy Garland and threw himself completely into that one moment did he regain his confidence. From that moment on, Lewis sought an even larger, yearly recurring occasion for exactly this kind of total devotion – and found it from 1966 onward in the Labor Day Telethon for the Muscular Dystrophy Association, to which he devoted himself for 44 years with an intensity that went far beyond ordinary commitment. Over $2.6 billion was raised through "Jerry's Kids" – one single, annually recurring event that he threw himself into completely each time, rather than spreading his energy across the year.</p>
        </blockquote>

        <h2 class="vb-section">3. The Six Wing: Control as Protection Against Losing the Fusion</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Six wing (w6)</strong> gives the sexual Seven a watchful, often counterphobic edge: where a pure SX7 would simply surrender to the next fusion, the SX7w6 additionally secures itself – through control, through vigilance, through open confrontation if needed. In Lewis this showed in his work as a self-declared "total filmmaker": he wrote, directed, produced, and starred simultaneously, and had "unlimited creative control" written into his contracts. To review every take instantly, he developed video-assist technology that later became an industry standard – not out of vanity, but out of fear that the fusion with his own work might slip away into other hands.</p>
          <p class="vb-intro">Even at 90, he still performed. Asked how he wanted posterity to remember him, he answered, in substance, that this didn't interest him at all – what interested him was the recognition, in the moment of performing itself, from the people who were actually there. No legacy, no idea meant to outlast him, but the complete, immediate fusion with the one moment of encounter – the purest form of SX7 suggestibility, sharpened by a Six wing that secured that moment with watchful control.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow of the Sexual Seven</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SX7w6 shows in the sheer impact of his charity work: few individuals in the US have mobilized as much money for a single disease as Lewis did over four decades of telethon work – proof of how much power lies in total devotion to a single, recurring cause.</p>
          <p class="vb-intro">The Seven's fatal flaw is <strong>gluttony</strong> – for the SX7 not as an appetite for many experiences, but as an insatiable hunger for the next total fusion. In Lewis this showed in growing controversy: disability activists, led by the group "Jerry's Orphans," accused him of a rhetoric that framed those affected as pitiable "kids," whose suffering above all magnified his own, all-consuming role as savior – pity as a stage for his own devotion rather than genuine respect for the people he meant to help.</p>
        </blockquote>

        <h2 class="vb-section">5. When the Fusion Was Threatened</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">When Lewis's central, fused role was called into question, that same intensity quickly tipped into control and anger – the Six wing attacks counterphobically rather than withdrawing. During the 1976 Broadway production of "Hellzapoppin," he refused to rehearse with his co-star, and openly clashed with the producer, writer, and cast – the show was cancelled before it reached New York. After a stage fall in 1965, he became dependent on the painkiller Percodan for thirteen years, before getting clean in 1978 – an addiction pattern that fed on his own unchecked intensity.</p>
          <p class="vb-intro">Little of the public devotion remained in private, either: his son Gary publicly accused him of never showing love or care, and suspected a connection between paternal neglect and his brother Joseph's 2009 suicide. The chimpanzee who threw himself completely into stage, film, and telethon often had little fusing power left over for his own family – a pattern not uncommon for the sexual Seven: total devotion belongs to the one moment, the public stage, not necessarily to the people standing closest.</p>
        </blockquote>

        <h2 class="vb-section">6. The Legacy: Total Devotion as a Life's Elixir</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Jerry Lewis died in 2017 at age 91, having sought out the stage and the camera well into old age. What remains is a deeply divided legacy: a comedian whose physical slapstick shaped generations, a benefactor who mobilized billions for research into neuromuscular disease – and a man whose own children publicly accused him of withholding, at home, exactly the total devotion he so freely gave the stage.</p>
          <p class="vb-intro">Here you can see the sexual Seven with a Six wing in its most contradictory form: a fusion with the one moment that was real and effective – and that stayed so insatiable precisely because it could never truly replace a deeper, more lasting bond.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in depth – protective patterns, passions, and the path to essence.", "Who You Really Are – Volume 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and healing paths from therapeutic practice.", "The Hidden Dynamics of the 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared – how the subtypes of the same type differ from one another.", "The 27 Personalities of the Enneagram")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/sx7", label:"SX7 – The Chimpanzee: Subtype Profile"},
        {route:"beruehmte-thomas-gottschalk", label:"Portrait: Thomas Gottschalk (SX7w6)"},
        {route:"beruehmte-morgan-freeman", label:"Portrait: Morgan Freeman (SX7w6)"},
        {route:"beruehmte-leonard-bernstein", label:"Portrait: Leonard Bernstein (SX7w6)"},
        {route:"beruehmte-adriano-celentano", label:"Portrait: Adriano Celentano (SX7w8)"},
        {route:"beruehmte-allie-sherlock", label:"Portrait: Allie Sherlock (SX7w6)"},
        {route:"beruehmte-horst-lichter", label:"Portrait: Horst Lichter (SX7w6)"},
        {route:"beruehmte-volker-rosin", label:"Portrait: Volker Rosin (SX7w6)"},
        {route:"beruehmte-johannes-heesters", label:"Portrait: Johannes Heesters (SX7w6)"},
        {route:"beruehmte-rudi-carrell", label:"Portrait: Rudi Carrell (SX7w6)"},
        {route:"beruehmte-atze-schroeder", label:"Portrait: Atze Schröder (SX7w6)"},
      ])}
    </div>
  `);
}

export function philCollinsPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-phil-collins-portrait.jpg" alt="Phil Collins – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Phil Collins</p>
        <p class="krim-portrait-typ">SP1w9 &middot; Self-Preservation Type 1 with a Nine-Wing</p>
        <p class="krim-portrait-subtitle">Musician, drummer, born 1951 – Animal correspondence: Eagle</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Eagle Who Kept Playing After His Hands No Longer Could</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>eagle</strong> is the animal of the Self-Preservation One: it needs no stage, no admiration – only a post it does not leave. Phil Collins, born in 1951 in Chiswick, London, joined Genesis as drummer in 1970 and also took over vocals in 1975 after Peter Gabriel's departure – not out of ambition for the frontman role, but because the band had no singer without him and someone had to take on the task.</p>
          <p class="vb-intro">Decades later, in 2007, he was diagnosed with nerve damage in his hands that forced him to give up drumming. After a severe fall in 2015 that injured his spine, he could barely stand without support. From 2017 to 2019 he nonetheless toured with the "Not Dead Yet" tour – performing seated, while his son Nic took over on drums. The eagle left its post only once there truly was no other option left.</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation One: Perfection as a Quiet Demand on Oneself</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Self-Preservation One (SP1)</strong> carries its perfectionism not outward, but inward. Naranjo called this subtype <em>Worry</em>: the constant inner question of whether one truly lives up to the task. Collins' production work was famous for exactly this discipline: the distinctive, compressed gated-reverb drum sound on "In the Air Tonight" emerged from months of meticulous studio experimentation with producer Hugh Padgham, not from a spontaneous flash of inspiration.</p>
          <p class="vb-intro">The same inner strictness showed in how he dealt with his own failures as a husband and father. After three failed marriages, Collins spoke with unusual openness in later interviews and in his autobiography "Not Dead Yet" (2016) about his regret over spending too little time with his children because of constant touring – no self-pity, but the same inner accounting the SP1 applies to every achievement of its own.</p>
        </blockquote>

        <h2 class="vb-section">3. The Nine-Wing: Modesty Instead of a Rockstar Facade</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Nine-wing</strong> gives the Self-Preservation One something that is hardly there on its own when the Nine-wing is weakly expressed: a basic reserve that avoids conflict and downplays its own significance. Despite selling over 150 million records worldwide as a solo artist and with Genesis, Collins remained noticeably self-deprecating in interviews – he preferred joking about his own baldness or his reputation as an "uncool" pop star to celebrating his success.</p>
          <p class="vb-intro">This wing also explains why he rarely struck back publicly despite decades of at times harsh criticism of his music from the press. Instead of confrontation, he sought balance – a pattern that also showed in his 2007 return to Genesis for a reunion tour, after the band members had gone separate ways for decades without any open rupture ever being publicly aired.</p>
        </blockquote>

        <h2 class="vb-section">4. The Passion: Anger as Inward Accounting</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The passion of the One is called <strong>anger</strong> – in the SP1w9 it turns not outward, but inward: as an unrelenting standard applied to one's own performance and conduct. His solo debut album "Face Value" (1981), written during his first divorce, is exactly this inward-turned anger set to music – raw, self-critical, without placing the blame solely on his ex-wife.</p>
          <p class="vb-intro">The same harshness toward himself showed professionally: Collins later openly called his own decades-long absence from home his greatest mistake – not a reproach directed at outside circumstances, but his own failing, which he himself never fully forgave.</p>
        </blockquote>

        <h2 class="vb-section">5. The Crisis as a Mirror: Playing On Through Pain</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The SP1w9 has a weak spot: it can downplay its own suffering until the body itself draws the line. After his 2015 fall, Collins could no longer walk without help and had to perform his concerts seated, helped on and off stage with crutches. Rather than cancel the tour, he played "Not Dead Yet" through to 2019 – a title he had chosen himself, with dry humor.</p>
          <p class="vb-intro">From an Enneagram perspective, this is not mere stubbornness, but the pattern's logic at work: for the SP1w9, the commitment made counts for more than one's own comfort. Only once his condition made continuing objectively impossible did he withdraw – not sooner, by his own judgment.</p>
        </blockquote>

        <h2 class="vb-section">6. The Legacy: Reliability Instead of Showmanship</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Phil Collins remains one of the few artists who rank among the most successful of their generation both as a solo musician and as a band member – honored with a Grammy, an Oscar, and a Golden Globe, among others for the Tarzan song "You'll Be in My Heart" (1999). Yet his actual hallmark was never the grand gesture, but quiet reliability: the drummer who became a singer because it was needed, and the musician who kept playing until his own body set the limit.</p>
          <p class="vb-intro">This is the Self-Preservation One with a Nine-wing at its purest: no loud claim to its own greatness, but a lifelong, quiet question of whether one has lived up to one's own task – and an equally quiet willingness to sacrifice one's own body for it.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in depth – protective patterns, passions, and the path to essence.", "Who You Really Are – Volume 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and healing paths from therapeutic practice.", "The Hidden Dynamics of the 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared – how the subtypes of the same type differ from one another.", "The 27 Personalities of the Enneagram")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/se1", label:"SP1 – The Eagle: Subtype Profile"},
        {route:"beruehmte-queen-elizabeth-ii", label:"Portrait: Queen Elizabeth II (SP1w9)"},
        {route:"beruehmte-sting", label:"Portrait: Sting (SP1w9)"},
        {route:"beruehmte-harald-v", label:"Portrait: King Harald V (SP1w9)"},
        {route:"krankheitsportraets-phil-collins", label:"Illness Portrait: Phil Collins (SP1w9)"},
        {route:"beruehmte-dietrich-mateschitz", label:"Portrait: Dietrich Mateschitz (SP1w9)"},
        {route:"beruehmte-tim-cook", label:"Portrait: Tim Cook (SP1w9)"},
      ])}
    </div>
  `);
}

export function gritStrassenbergerPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-grit-strassenberger-portrait.jpg" alt="Prof. Dr. Grit Straßenberger" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Prof. Dr. Grit Straßenberger</p>
        <p class="krim-portrait-typ">SO6w5 &middot; Social Type 6 with Five-wing</p>
        <p class="krim-portrait-subtitle">Political scientist, born 1970 &ndash; Animal correspondence: Meerkat</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Meerkat Whose Life Theme Is the Question of Trustworthy Authority</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>meerkat</strong> is the animal of the social Six – a watchful, intelligent animal that seeks security not alone, but through a reliable system of mutual warning and clear roles. In this Compass, the meerkat's gaze is described as "cool, watchful, skeptical, cerebral, critically appraising" – a description that strikingly matches what shows in photos of Grit Straßenberger: an outward-facing composure behind which lies a probing, skeptical gaze.</p>
          <p class="vb-intro">Straßenberger, born in 1970 in Berlin, is Professor of Political Theory and the History of Ideas at the University of Bonn. Her scholarly life theme, which she has pursued for decades, can be summed up in a single question: when is authority legitimate and worth protecting – and when does it become a danger? Few questions could lie closer to the core of the social Six.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social Six: An Entire Scholarly Life Devoted to the Question of Trustworthy Authority</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>social Six (SO6)</strong> seeks security not through distrust of all authority, but through carefully distinguishing which authority can be trusted and which cannot – doubt is not acted out, but converted into certainty once the examination is complete. Straßenberger's 2013 habilitation thesis bears the programmatic title <em>"Political Leadership: On a Dilemma of Modern Democratic Theory"</em> – the central dilemma of how much leadership a democracy needs without endangering itself is not a side theme but the load-bearing qualification work of her entire academic career.</p>
          <p class="vb-intro">Her scholarly essay <em>"Authority in Democracy: On the Republican Reception of the Roman Concept of Auctoritas in Hannah Arendt"</em> deepens exactly the same question. And in her own reading of the critical Arendt complete edition she co-edits, she explicitly emphasizes that for Arendt "authority and freedom were no contradiction" and that Arendt did not believe in "unlimited co-determination" in democracies – a pointed position showing that, for the SO6, freedom needs a reliable, legitimized structure, or it tips into chaos or into false, dangerous authority.</p>
        </blockquote>

        <h2 class="vb-section">3. The Five-Wing: Systematizing Rather Than Creating Anew</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Five-wing (w5)</strong> gives the social Six a sober, analytical baseline – security arises through precise, factual insight, not through warmth or charismatic presence. Unlike Hannah Arendt herself, who is listed in this Compass as SO5w4 and whose work often coined bold, original new concepts, Straßenberger works more as a commentator, an organizer, a systematizer within an already established canon – as co-editor of the critical Arendt complete edition, as author of an Arendt biography, as a member of several scientific advisory boards (the Bonn Academy, the Bonn Center for Reconciliation Research).</p>
          <p class="vb-intro">This institutional anchoring runs through her entire career: doctoral fellow of the Heinrich Böll Foundation, doctorate in 2004 under Herfried Münkler, habilitation in 2013 at Humboldt University, a professorship in Bonn ever since – a career that unfolds consistently within recognized, established institutions, never as a free intellectual operating outside the system.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow of the Social Six with Five-Wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SO6w5 shows in the ability to work through one of the hardest questions in democratic theory – how much leadership is necessary and how much is dangerous – with scholarly precision and institutional reliability, rather than simplifying it ideologically. This very differentiation is what makes her research valuable, especially at a time when trust in authority and institutions is being publicly renegotiated.</p>
          <p class="vb-intro">The shadow of the social Six with Five-wing lies in the risk of cultivating skepticism for so long that it hardens into certainty before an genuinely open examination has taken place – the meerkat's cool, critically appraising gaze quality, behind which cautious scrutiny hides rather than open curiosity. As with many SO6w5s, public personal visibility also remains low: security is sought through the institution and the established body of work, not through personal presence in the spotlight.</p>
        </blockquote>

        <h2 class="vb-section">5. The Meerkat Standing Guard Over Authority Itself</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What Straßenberger gives the academic public is a precise, institutionally grounded answer to a question no democracy can ever finally resolve: whom can we trust, and how do we protect legitimate authority from its own erosion? This is exactly the principle a social Six knows from the inside, because she lives by it herself.</p>
          <p class="vb-intro">In the end, an image remains that could hardly fit this Compass better: a scholar whose archetypal animal is the watchful meerkat, who has devoted her entire scholarly life to standing guard over the question of which authority a community can bear – and which endangers it.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so6", label:"SO6 – The Meerkat: Subtype Profile"},
        {route:"beruehmte-marta-manser", label:"Portrait: Prof. Dr. Marta Manser (SO6w5)"},
        {route:"beruehmte-hannah-arendt", label:"Portrait: Hannah Arendt (SO5w4)"},
        {route:"beruehmte-immanuel-kant", label:"Portrait: Immanuel Kant (SO6w5)"},
        {route:"beruehmte-anne-applebaum", label:"Portrait: Anne Applebaum (SO6w7)"},
        {route:"beruehmte-herfried-muenkler", label:"Portrait: Herfried Münkler (SO6w7) – her doctoral advisor"},
      ])}
    </div>
  `);
}

export function katieCouricPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-katie-couric-portrait.jpg" alt="Katie Couric" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Katie Couric</p>
        <p class="krim-portrait-typ">SP6w7 · Self-Preservation Type 6 with a Seven-Wing</p>
        <p class="krim-portrait-subtitle">Journalist & TV Host, b. 1957 &ndash; "Today Show," "CBS Evening News" &ndash; Animal correspondence: Rabbit</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Rabbit Who Broadcast Her Own Colonoscopy</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>rabbit</strong> is the animal of the self-preservation Six &ndash; an animal that seeks security not through confrontation, but through concrete, forward-looking caution in its own immediate surroundings. Katie Couric, born in 1957, spent 15 years as co-host of the "Today Show" before becoming, in 2006, the first woman ever to solo-anchor an American evening news broadcast &ndash; "CBS Evening News."</p>
          <p class="vb-intro">In 1998, her husband Jay Monahan died of colon cancer at just 42, diagnosed only after the disease had already advanced &ndash; nine months after diagnosis, he was gone. Couric turned that concrete, existential shock not into withdrawal, but into one of the most famous prevention campaigns in American television history: on March 7, 2000, she had a colonoscopy performed live on "Today," on camera. Screening rates in the US rose by more than 20 percent afterward &ndash; a phenomenon that became known as the "Katie Couric effect."</p>
        </blockquote>

        <h2 class="vb-section">2. The Self-Preservation Six: Security Through Concrete Prevention</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Naranjo described the self-preservation Six through the theme of <em>security through concrete, practical precaution</em>: fear isn't processed abstractly, but translated into tangible protective measures &ndash; in one's own body, one's own household, one's own immediate environment. This shows in pure form in Couric: out of the private, fatal experience with colon cancer came not just her own screening, but the co-founding of the National Colorectal Cancer Research Alliance in March 2000 &ndash; a lasting, institutional structure for cancer prevention, not just a one-time public appearance.</p>
          <p class="vb-intro">In 2022, after her own breast cancer diagnosis, she reacted with the same movement: active public education for early detection, rather than private processing behind closed doors. For the SP6, security doesn't come from avoiding danger, but from precisely understanding it and actively guarding against it.</p>
        </blockquote>

        <h2 class="vb-section">3. The Seven-Wing: Fear as an Invitation to Take the Risk</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Seven-wing</strong> gives the self-preservation Six a quality that goes beyond pure caution: the ability to read one's own fear not as an obstacle, but as a signpost. Couric herself put it this way: "Anxiety is a glimpse of your own daring." Her own advice for success is simply: "Be fearless. Have the courage to take risks. Go where there are no guarantees."</p>
          <p class="vb-intro">This exact combination explains how a publicly broadcast colonoscopy became, not a taboo-breaking shock, but a warm, almost entertaining television moment: observers describe her as "intelligent and serious, but with a grinning, girl-next-door quality." The Six's caution, through the Seven-wing, gains an accessible, light surface without losing the underlying seriousness beneath it.</p>
        </blockquote>

        <h2 class="vb-section">4. Light and Shadow of the Self-Preservation Six with a Seven-Wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SP6w7 shows in Couric's ability to turn one of the deepest personal losses into a structural, decades-effective prevention movement that measurably saved lives &ndash; not as an abstract message, but as a concrete, self-modeled act on live camera.</p>
          <p class="vb-intro">The shadow of the SP6 shows in how she describes her own development: she herself says she evolved "from a journalist with a personality to a TV personality" &ndash; a self-criticism that points to the risk that the Seven-wing's warm accessibility could eventually cover over the Six's serious journalistic substance instead of carrying it.</p>
        </blockquote>

        <h2 class="vb-section">5. The Rabbit Who Turned Its Own Fear into Prevention for Others</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Six's healing path leads from the question <em>Can I trust the world?</em> to the insight <em>I already carry security within myself.</em> Couric's own reframing of fear &ndash; not as a warning of danger, but as a sign of a worthwhile, courageous action &ndash; shows exactly this path: her deepest fear (dying of the same disease that killed her husband) was not repressed, but translated into a public, life-saving act.</p>
          <p class="vb-intro">A revealing comparison within the same subtype is <a href="javascript:void(0)" data-route="beruehmte-beatrice-chebet">Beatrice Chebet</a> (SP6w7): she too shows the same combination of concrete, physical precaution and a warm, accessible public presence. More in the <a href="javascript:void(0)" data-route="beruehmte-beatrice-chebet">portrait of Beatrice Chebet</a>.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/se6", label:"SP6 – The Rabbit: Subtype Profile"},
        {route:"beruehmte-beatrice-chebet", label:"Portrait: Beatrice Chebet (SP6w7)"},
        {route:"krankheitsportraets-woody-allen", label:"Illness Portrait: Woody Allen (SP6w7)"},
        {route:"beruehmte-ellen-degeneres", label:"Portrait: Ellen DeGeneres (SP6w5) – same core type, different wing"},
        {route:"beruehmte-heiko-maas", label:"Portrait: Heiko Maas (SP6w7)"},
        {route:"beruehmte-gerald-hoerhan", label:"Portrait: Gerald H\u00f6rhan (SP6w7)"},
      ])}
    </div>
  `);
}

export function michelFoucaultPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-michel-foucault-portrait.jpg" alt="Michel Foucault" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Michel Foucault</p>
        <p class="krim-portrait-typ">SX1w9 &middot; Sexual Type 1 with Nine-Wing &middot; Contratype of One</p>
        <p class="krim-portrait-subtitle">French philosopher, 1926–1984 – Animal equivalent: Black Mamba</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Black Mamba Who Dissected Institutions</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Michel Foucault was born in 1926 in Poitiers, the son of a respected surgeon who expected him to study medicine as well. Foucault refused and studied philosophy and psychology at the École Normale Supérieure instead – a degree in philosophy in 1948, in psychology in 1950, a diploma in psychopathology in 1952. Teaching posts in Uppsala, Warsaw, and Hamburg followed, before he became professor of the history of systems of thought at the Collège de France, France's most prestigious institution, in 1970.</p>
          <p class="vb-intro">The <strong>black mamba</strong> is the animal of the sexual One – fast, precise, lethal when it feels provoked, never indifferent. That's exactly what describes Foucault's intellectual method: he didn't attack in passing, but dissected with surgical precision which institutions – psychiatry, prison, medicine, sexual morality – actually exercised power under the guise of reason. Whoever fell within his analytical crosshairs rarely emerged unscathed.</p>
        </blockquote>

        <h2 class="vb-section">2. The Sexual One: Zeal Instead of Cool Principle</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>sexual One (SX1)</strong> is the One's countertype – the subtype that looks least like controlled adherence to principle, yet lives it most intensely. Naranjo called this subtype <em>Zeal</em>: a burning urge to separate the genuine from the false, less filtered and more uncompromising than in the other One subtypes. In Foucault this showed up not as detached academic critique but as radical, often polemically sharpened confrontation with entire disciplines – psychiatry and the penal system weren't discussed in his work so much as exposed.</p>
          <p class="vb-intro">The same zeal ran through his private life. About his 25-year relationship with Daniel Defert, he said three years before his death: "I live in a state of passion for someone … a permanent state, which has no other reason to end than itself, and to which I am completely devoted." That's not dutiful companionship, but the absolute, almost religious devotion to the one connection typical of SX1 – including the jealousy Defert himself later confirmed as part of it.</p>
        </blockquote>

        <h2 class="vb-section">3. The Nine-Wing: Centuries Instead of a Single Case</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Nine-wing (w9)</strong> brings the sexual One a peculiar breadth: instead of fixating on a single opponent or a single injustice, the anger widens into a panoramic, centuries-spanning inquiry. Foucault's works trace shifts in discourse across 300 or 400 years – not a pointed attack, but a slow, persistent expansion of the one underlying suspicion onto ever-new historical periods and social domains.</p>
          <p class="vb-intro">His annual lectures at the Collège de France show the same breadth – open to the public, attended by thousands of listeners year after year: not a narrow, exclusive circle of students, but a broad, almost impersonal audience to whom he laid out his research in sweeping strokes, year after year. The One supplies the fire of outrage; the Nine-wing supplies the stamina to carry it across decades and thousands of archival pages.</p>
        </blockquote>

        <h2 class="vb-section">4. The Actual Achievement: Power as a Productive, Not Merely Repressive Force</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Foucault's real intellectual achievement is the genealogical method he developed. Through concrete historical case studies – madness in ›Madness and Civilization‹, prison in ›Discipline and Punish‹, sexuality in ›The History of Sexuality‹ – he showed that power doesn't merely repress but is productive: it first creates what counts as "normal," "sick," or "criminal," through discourses and institutions that disguise themselves as neutral or scientific.</p>
          <p class="vb-intro">His concept of ›panopticism‹ (internalized self-surveillance, modeled on Bentham's prison architecture) and of ›biopower‹ (power that no longer rules over death but over life itself) has fundamentally reshaped sociology, history, criminology, and gender studies to this day – a rare case of a single thinker realigning several disciplines at once.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and Shadow of the Sexual One with Nine-Wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SX1w9 shows in Foucault's ability to turn his outrage over concealed mechanisms of power into decades of methodically relentless research that actually changed things – his work with the Prisons Information Group contributed directly to concrete reforms of the French penal system.</p>
          <p class="vb-intro">The One's fatal flaw is <strong>anger</strong> – least filtered in the sexual One. In his younger years, this intensity drove Foucault to two suicide attempts: when the uncompromising inner standard couldn't be directed outward, at institutions, it turned against himself. His fascination with limit-experiences – drugs, practiced sadomasochism, the deliberate pursuit of physical and psychological extremes – shows the same lack of compromise: where a more moderate One respects boundaries, the SX1 seeks the absolute, all-consuming experience.</p>
        </blockquote>

        <h2 class="vb-section">6. The Healing Path: From Pure Truth to the Care of the Self</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The One's healing path leads from the conviction <em>Only what is absolutely correct counts</em> to the insight <em>I am allowed to be imperfect and still good.</em> Remarkably, this exact movement can be traced in Foucault's final years: the third volume of ›The History of Sexuality‹, ›The Care of the Self‹, turns away from relentless institutional critique toward ancient ethics of self-care and the aesthetic shaping of one's own life – no longer exposing the one pure truth, but fashioning one's own, imperfect life as a work of art.</p>
          <p class="vb-intro">He died in 1984 from complications of AIDS, shortly after this final work appeared. A revealing comparison within the same subtype is <a href="javascript:void(0)" data-route="beruehmte-klaus-kinski">Klaus Kinski</a> (SX1w9): he too shows the same uncompromising, all-or-nothing zeal – lived out on screen in Kinski's case, in the archive and at the desk in Foucault's. More in the <a href="javascript:void(0)" data-route="beruehmte-klaus-kinski">portrait of Klaus Kinski</a>.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in depth – protective patterns, passions, and the path to essence.", "Who You Really Are – Volume 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "The Hidden Dynamics of the 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared – how the subtypes of the same type differ from one another.", "The 27 Personalities of the Enneagram")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/sx1", label:"SX1 – The Black Mamba: Subtype Profile"},
        {route:"beruehmte-klaus-kinski", label:"Portrait: Klaus Kinski (SX1w9)"},
        {route:"beruehmte-marie-agnes-strack-zimmermann", label:"Portrait: Marie-Agnes Strack-Zimmermann (SX1w9)"},
        {route:"beruehmte-gunther-von-hagens", label:"Portrait: Gunther von Hagens (SX1w9)"},
        {route:"beruehmte-volker-gerhardt", label:"Portrait: Prof. Dr. Volker Gerhardt (SO1w9) – philosopher of the same core type, different instinct"},
        {route:"beruehmte-joseph-beuys", label:"Portrait: Joseph Beuys (SX1w9)"},
        {route:"beruehmte-robert-greene", label:"Portrait: Robert Greene (SX1w9)"},
      ])}
    </div>
  `);
}

export function floydMayweatherPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-floyd-mayweather-portrait.jpg" alt="Floyd Mayweather Jr. – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Floyd Mayweather Jr.</p>
        <p class="krim-portrait-typ">SO2w3 &middot; Social Type 2 with Three-wing</p>
        <p class="krim-portrait-subtitle">Boxer, b. 1977 in Grand Rapids, Michigan &ndash; Animal correspondence: Golden Retriever</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Golden Retriever Who Called Himself "Money"</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>golden retriever</strong> is the animal counterpart of the social Two: warm, proud, oriented toward connection — an animal that doesn't just receive affection but actively organizes it. Floyd Mayweather Jr. was born in 1977 in Grand Rapids, Michigan, into a childhood shaped by poverty and family instability: his mother struggled with drug dependency, and his father and trainer, Floyd Mayweather Sr., spent five years in prison for drug trafficking. Raised between his mother and grandmother, it was his grandmother who actively supported his early passion for boxing.</p>
          <p class="vb-intro">With 50 wins in 50 professional fights across five weight classes, he ended his career undefeated — one of the rarest records in the history of boxing. But the name under which he became world-famous wasn't "the undefeated one" — it was "Money Mayweather," a self-chosen brand aimed from the start at relationship with the audience, not just athletic achievement.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social Two: Winning Belonging Through Active Care</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>social Two (SO2)</strong> seeks its place in the group not through quiet adaptation but through actively earned indispensability — Naranjo called this expression <em>Ambition</em>: the drive to become the central, irreplaceable figure of a social network through care and generosity. In Mayweather this shows in "The Money Team" — a massive entourage of employees, business partners, and confidants he funded, giving them annual salaries of up to $150,000 alongside bonus gifts like Rolex watches and Mercedes-Benz cars.</p>
          <p class="vb-intro">His generosity reached far beyond his own circle: when his former trainer Genaro "Chicanito" Hernández died, Mayweather covered all funeral costs without asking questions. He repeatedly sponsored Thanksgiving turkey giveaways for people in need, rescued a Golden Gloves tournament in his home state of Michigan from a serious budget shortfall, and repeatedly handed out cash on impulse to people in need in Las Vegas. Not incidental charity, but a consistent pattern: closeness and loyalty are actively purchased and cultivated, not waited for.</p>
        </blockquote>

        <h2 class="vb-section">3. Craft Substance: The Philly Shell as Its Own Art Form</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Behind the "Money Mayweather" brand lies a boxing achievement that even experts consider extraordinary. Mayweather perfected the "Philly Shell" defense he learned from his father — a guard stance with a lowered lead hand, a torso turned sideways, and the shoulder used as chin protection — and added his own footwork, angling, and reflex drills, to the point that experts classify his version as its own further development of the classic technique, not a mere copy.</p>
          <p class="vb-intro">The result: a boxer who, over twenty professional years, carried noticeably few scars on his face because he systematically let punches miss rather than absorbing them. This defense was never meant to be purely passive — every missed punch from an opponent immediately opened a window for a precise counter. Five world titles across five different weight classes are the result of decades of technical refinement, not mere self-confidence.</p>
        </blockquote>

        <h2 class="vb-section">4. The Three-Wing: The Brand as an Amplifier of Relationship</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Three-wing (w3)</strong> translates the relationship-oriented SO2 energy into visible, publicity-driven staging. Mayweather built himself and his circle into a brand — "The Money Team" and "TBE" (The Best Ever) became standalone lifestyle labels generating income beyond boxing purses. His biggest fight, against Manny Pacquiao in 2015, was marketed worldwide as the "Fight of the Century" — a staging that even outshone the sporting value of the bout itself.</p>
          <p class="vb-intro">Unlike a pure SO3 self-display, the relational dimension stays central for Mayweather: the demonstrative wealth — betting winnings, cars, bundles of cash, publicly flaunted — doesn't just serve his own image cultivation, but is directly reinvested into care for his circle. The "Money" brand exists so that others can share in it.</p>
        </blockquote>

        <h2 class="vb-section">5. The Flip Side: Loyalty as a Substitute for the Lost Family</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In 2000, Mayweather fired his own father as his manager, and shortly after as his trainer too, replacing him with his uncle Roger Mayweather — a break that continued rather than healed the early family instability of his childhood. The SO2 often compensates for exactly this kind of loss of attachment by creating a self-made, controllable substitute network: his own, financially dependent "Money Team," in which loyalty isn't organically grown but structurally secured.</p>
          <p class="vb-intro">The shadow side of this pattern showed in 2011, when Mayweather pleaded guilty to domestic violence against the mother of his children and was sentenced to 90 days in jail. The social Two, when its claim to control over its own relationships is threatened or questioned, can turn into exactly the kind of violence that, in its constructive form, it seeks to prevent through care.</p>
        </blockquote>

        <h2 class="vb-section">6. The Legacy: Undefeated in the Ring, Indispensable to His Circle</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Floyd Mayweather Jr. remains one of the few modern boxers to end an entire career undefeated — an athletic achievement he inseparably tied to a self-created social economy of giving and being bound to others. Hardly any other top athlete has so consistently turned his own success into a shared project of a large, financially dependent circle.</p>
          <p class="vb-intro">A revealing comparison is <a href="javascript:void(0)" data-route="beruehmte-usain-bolt">Usain Bolt</a> (SO2w3) — he too combines extraordinary athletic dominance with a deliberately cultivated, warm public presence. More in the <a href="javascript:void(0)" data-route="beruehmte-usain-bolt">portrait of Usain Bolt</a>.</p>
          ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in depth – protective patterns, passions, and the path to essence.", "Who You Really Are – Volume 1")}
          ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "The Hidden Dynamics of the 27 Subtypes")}
          ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared – how the subtypes of the same type differ from one another.", "The 27 Personalities of the Enneagram")}
        </blockquote>

      </div>
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so2", label:"SO2 – The Golden Retriever: Subtype Profile"},
        {route:"lebensmusterkompass/so2", label:"Life Pattern Compass: SO2 – Golden Retriever"},
        {route:"beruehmte-usain-bolt", label:"Portrait: Usain Bolt (SO2w3)"},
        {route:"beruehmte-usher", label:"Portrait: Usher (SO2w3)"},
        {route:"beruehmte-vitali-klitschko", label:"Boxer portrait: Vitali Klitschko (SP7w8)"},
        {route:"beruehmte-muhammad-ali", label:"Boxer portrait: Muhammad Ali (SO2w1)"},
        {route:"beruehmte-don-king", label:"Boxing: Don King (SP7w8)"},
        {route:"beruehmte-wladimir-klitschko", label:"Boxer portrait: Wladimir Klitschko (SP1w9)"},
        {route:"beruehmte-henry-maske", label:"Boxer portrait: Henry Maske (SP1w9)"},
        {route:"beruehmte-mike-tyson", label:"Boxer portrait: Mike Tyson (SP7w8)"},
        {route:"beruehmte-max-schmeling", label:"Boxer portrait: Max Schmeling (SP1w9)"},
      ])}
    </div>
  `);
}

export function madsMikkelsenPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-mads-mikkelsen-portrait.jpg" alt="Mads Mikkelsen" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Mads Mikkelsen</p>
        <p class="krim-portrait-typ">SX9w1 &middot; Sexual Type 9 with a One Wing</p>
        <p class="krim-portrait-subtitle">b. 1965 – Danish actor, Hannibal Lecter, Le Chiffre, Cannes Best Actor – Animal correspondence: Sloth</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Sloth</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>sloth</strong> is the animal of the sexual Nine – an animal that fully connects with the one branch it sits on, rather than constantly searching for a better one. Mads Mikkelsen, born in 1965 in the working-class Copenhagen neighborhood of Østerbro as the son of a bank clerk and a pharmacy assistant, spent nearly a decade not as an actor but as a gymnast and dancer before he ever stepped in front of a camera. Those years of disciplined physical training still shape every one of his roles today.</p>
          <p class="vb-intro">Only through dance training at the Danish National School of Performing Arts did he find his way to acting – not an early, loud calling to the stage, but a gradual growing-into a medium where his physical discipline could express itself in a new way. That calm, unspectacular transition is typical of the sloth: it doesn't change branches out of ambition, but because a new, more fitting connection has arisen.</p>
        </blockquote>

        <h2 class="vb-section">2. The actual achievement: minimalism as craft</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What sets Mikkelsen apart from many of his fellow actors is a radically economical style of performance: almost no superfluous gesture, almost no demonstrative facial expression, but a physical precision that comes directly from his dancer and gymnast background. As Le Chiffre in "Casino Royale" (2006), a single bleeding tear duct was enough to convey menace, without grand outbursts of anger; as Hannibal Lecter in the NBC series of the same name (2013–2015), he built horror almost entirely through stillness, pacing, and eye direction rather than volume.</p>
          <p class="vb-intro">For "The Hunt" (Jagten, 2012), in which he played a kindergarten teacher wrongly accused of pedophilia, he received the Best Actor award at Cannes – a role that works almost entirely through suppressed, inward-directed despair rather than big outbursts. This ability to convey maximum inner intensity with minimal outer means is not a quirk but decades of trained craft – physical discipline turned into acting precision.</p>
        </blockquote>

        <h2 class="vb-section">3. The sexual Nine: magnetism instead of volume</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>sexual Nine (SX9)</strong> is, according to Naranjo, the subtype of <em>Union</em>: the longing not to spread oneself thin across the surface, but to become fully absorbed in the one encounter, the one connection. In Mikkelsen this shows in a screen presence critics repeatedly describe as "hypnotic" or "magnetic," even though he rarely raises his voice – a calm intensity that draws the audience closer instead of overwhelming them with volume.</p>
          <p class="vb-intro">Privately, he has lived with choreographer Hanne Jacobsen since 1987, with whom he has two children – a connection stable and barely discussed publicly for decades, exactly matching the SX9 pattern: few bonds, but ones that run very deep, rather than a broad, surface-level network of relationships.</p>
        </blockquote>

        <h2 class="vb-section">4. The One wing: discipline as foundation</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>One wing (w1)</strong> shows in Mikkelsen through the almost ascetic discipline with which he treats his body as an instrument – years as a competitive gymnast and dancer before any acting career began, and a still tightly controlled, precise physicality that allows him unusually physical roles, from Viking warrior to stunt-heavy action films.</p>
          <p class="vb-intro">His public demeanor carries the same quiet, unshakeable order: Mikkelsen is known for being conspicuously reserved toward the usual Hollywood circus, continues to live in Denmark rather than Los Angeles, and consistently keeps his private life out of the public eye. Not a loud principle, but a self-imposed, calmly maintained boundary – exactly the One-note that gives the sloth a firm inner structure without losing the Nine's pure ease.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and shadow of the sexual Nine</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SX9w1 shows in Mikkelsen's ability to turn radical restraint into a distinctive acting language of his own – in an industry that often rewards big gestures, his stillness itself became his signature, from Hannibal Lecter to the famous, almost dance-like closing scene in "Another Round" (Druk, 2020), which made his original dance training publicly visible once more.</p>
          <p class="vb-intro">The darker side shows in the flip side of that restraint: someone who so consistently stays out of the public spotlight risks allowing real closeness only once it no longer threatens his own, carefully guarded order. The same discipline that makes his roles so powerful can, in private life, also be experienced as distance – a price the sloth pays for its complete connection to the one, chosen branch.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in depth – protection patterns, passions, and the path to essence.", "Who You Really Are – Volume 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "The Hidden Dynamics of the 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared – how subtypes of the same type differ from one another.", "The 27 Personalities of the Enneagram")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/sx9", label:"SX9 – The Sloth: Subtype profile"},
        {route:"beruehmte-viggo-mortensen", label:"Portrait: Viggo Mortensen (SX9w1)"},
        {route:"beruehmte-keanu-reeves", label:"Portrait: Keanu Reeves (SX9w1)"},
        {route:"beruehmte-kris-marshall", label:"Portrait: Kris Marshall (SX9w1)"},
        {route:"beruehmte-sophie-marceau", label:"Portrait: Sophie Marceau (SX9w1)"},
        {route:"beruehmte-richy-mueller", label:"Portrait: Richy M\u00fcller (SX9w1)"},
      ])}
    </div>
  `);
}

export function ursulaLyonPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-ursula-lyon-portrait.jpg" alt="Ursula Lyon – Portrait" class="krim-portrait-img" loading="lazy" onerror="this.onerror=null;this.src='/assets/portraits/beruehmte-ursula-lyon-portrait.jpg'" />
        </div>
        <p class="krim-portrait-name">Ursula Lyon</p>
        <p class="krim-portrait-typ">SP1w2 &middot; Self-Preservation Type 1 with Two-wing</p>
        <p class="krim-portrait-subtitle">Yoga and meditation teacher, 'Grande Dame of Buddhism' in the German-speaking world, born 1928 &ndash; Animal correspondence: Eagle</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The eagle that rose higher with the years</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>eagle</strong> is the animal counterpart of the self-preservation One: a creature that observes long and patiently, allocates its strength carefully and reaches its heights not through noise but through steadiness. Ursula Lyon, born in Cologne in 1928 as Ursula Hülsemann, grew up in the Bergisches Land, moved to Hamburg at the age of ten and spent the war years with her grandparents before taking her Abitur (school-leaving exam) in Osnabrück in 1947. Her wish to study medicine and become a pediatrician could not be realized; she became a nurse instead and later trained further in massage and therapeutic gymnastics – a path that stayed with the care of people all her life.</p>
          <p class="vb-intro">From 1952 to 1964 she lived in São Paulo, Brazil, where she married the Austrian-American jurist Jesse Lyon and had two daughters; it was there that she also came to know yoga. After returning to Germany she gave yoga classes, first in small private groups, later at adult education centers, and trained further in autogenic training. In the early 1980s she moved to Vienna with her husband, where she lives and teaches.</p>
        </blockquote>

        <h2 class="vb-section">2. The self-preservation One: care as a way of life</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Naranjo called the <strong>self-preservation One (SP1)</strong> the subtype of 'Worry': a mostly quiet inner question of whether one truly lives up to one's own standard. Unlike the social or sexual One, this attitude is not directed at improving the world but at conducting one's own life with care, reliability and honesty. In Lyon this shows throughout her path: nursing training, physiotherapy, the persistent practice of yoga and meditation over decades – all ways of keeping one's own body and mind in order and passing that order on.</p>
          <p class="vb-intro">From this care grew a clearly structured practice system of her own: <strong>Sampada Yoga</strong>. The name stands for the binding together of healing elements for the blessing and inner happiness of those who practice. In it, Lyon combines yoga, non-denominational Vipassana meditation (insight meditation), the teaching of Theravada Buddhism – the oldest surviving school tradition – and rituals into a 'healing life strategy' that includes body, mind and heart alike.</p>
        </blockquote>

        <h2 class="vb-section">3. The Two-wing: warmth, humor and service to others</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Two-wing (w2)</strong> lends the One a warm, attentive note: the high standard is placed in the service of others and conveyed with warmth. Lyon is regarded as a particularly lively, unpretentious and humorous teacher; she is affectionately called 'Buddha-Oma' ('Buddha Granny'). Keeping heart and mind open to humor and enthusiasm while continuing to develop kindness and compassion is, in her own words, the ground on which a humanly good, sustainable life can be built.</p>
          <p class="vb-intro">Her own teachers included Christopher Titmuss and Ruth Denison, with whom she took part in retreats. In 1985 she met Ayya Khema, the first Western woman to become a Theravada nun, and remained her student until Khema's death in 1997. Ayya Khema authorized her to teach. Here the Two-wing shows in its best form: what she had received herself she passed on – reliably, over decades, without fuss.</p>
        </blockquote>

        <h2 class="vb-section">4. The actual achievement: communities that last</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Lyon's merit lies not only in teaching but in building lasting structures. Together with her husband Jesse Lyon she played a substantial part in founding the Buddhist centers in Vienna and Scheibbs, the Peace Pagoda in Vienna and the Austrian Buddhist Religious Society. She is founder and leader of two communities, the Sampada Sangha and the Gingko Sangha, and has led meditation and yoga groups for decades in which people learned to deal with life's difficulties more easily.</p>
          <p class="vb-intro">In 2023, for her 95th birthday, the book 'Von Buddha berührt' ('Touched by the Buddha') appeared, recorded by Marianne Merbeck-Khouri; it follows her life stations from Cologne via Hamburg and São Paulo to Vienna. On 8 March 2024 she received the internationally significant Outstanding Women in Buddhism Award (OWBA), which her granddaughter Kimberley Lyon accepted for her in Taiwan. She is regarded as one of the oldest still-teaching Buddhists in the world.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and shadow: old age as continuation, not withdrawal</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light of the SP1w2 shows especially clearly in Lyon's old age: for her, age is not a time of withdrawal but a continuation of devotion. That she still taught, spoke to people and held conversations well beyond ninety bears witness to a vitality that springs not from busyness but from inner collectedness. In early October 2026, aged 98, she was interviewed as part of Mathias Berner's 'Herbst der Heilung' ('Autumn of Healing'), whose theme is 'Von der Erstarrung in die Lebendigkeit' ('From Rigidity into Aliveness') and thus into life force – two years earlier, aged 96, she had already been a guest there. Someone who is asked twice, two years apart, about aliveness, and both times is herself the liveliest contribution, needs no further explanation. A radio feature of the Austrian broadcaster ORF (Ö1) from January 2025 was titled 'Ich möchte lebendig sterben' ('I want to die alive') – a sentence that sums up her attitude: to lead life awake, attentive and open-hearted to the last breath.</p>
          <p class="vb-intro">On her 95th birthday she thanked for the gift of time. The reason to speak of farewell, she said, was not a terminal illness but the certainty of a foreseeable, if uncertain, end; she wanted to express her love, joy and gratitude in good time to those who had crossed her path. That, too, is One-care at its ripest: leaving nothing unspoken behind. A shadow can hardly be found in the public record; the strictness toward oneself typical of the One seems to have transformed over the decades into gentleness and humor.</p>
        </blockquote>

        <h2 class="vb-section">6. The path of healing: from strictness to lightness</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The One's path of healing leads from the inner conviction of having to do everything right to a serenity that also accepts the imperfect. The direction of growth leads to the Seven: to cheerfulness, lightness and enthusiasm. Lyon embodies this movement impressively: disciplined practice did not turn into a rigid rulebook but into a source of cheerfulness. She makes visible that discipline and lightness do not exclude one another but can deepen each other over a long life.</p>
          <p class="vb-intro"><strong>The most recent contribution: perfection as an illusion.</strong> In her latest conversation, broadcast as part of the 'Herbst der Heilung' ('Autumn of Healing'), Lyon named her core insight explicitly and impressively: through Buddhism, the Buddha's teaching, she had learned that life cannot be perfect. It strives toward perfection, she said, but if it ever reached it, it would be dead; life is alive precisely through its imperfection, through highs and lows. One must therefore accept life however it comes. In this she sees, by her own account, the reason why she has lived so long and has remained so alive despite her great age.</p>
          <p class="vb-intro">Read through the Enneagram, this is remarkable: whether or not Ursula Lyon knows the model of the One, she has recognized her own theme through life experience. Behind the One's fixation works the inner perfectionist, the conviction that everything must be perfect. Lyon has seen through this conviction as an illusion: everything changes, nothing can be perfect. In doing so she has transcended her own fixation, not by fighting it but through insight and acceptance. That is the high art of her life, which she has accomplished with mastery over decades – and what makes this woman so impressive and so authentic.</p>
        </blockquote>

        <h2 class="vb-section">7. A role model for coming generations</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">A woman who, after war, emigration and several new beginnings, found her life's task and pursued it faithfully for decades; who developed a method, founded communities and still touches people well past ninety: Ursula Lyon shows what is possible in a long life when care, kindness and humor work together. The eagle that never grew louder but always rose higher.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, defense strategies, and healing paths from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles in comparison – how the subtypes of the same type differ from one another.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${bookTip("enneagramm-zoo", "27 Animal Portraits – each Subtype animal with character, biology and Enneagram connection.", "Enneagramm-Zoo")}
      ${bookTip("archetypen-der-tiere-im-enneagramm", "The archetypal animals of the 9 types as an inner map – images that work instantly.", "Archetypen der Tiere im Enneagramm")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/se1", label:"SP1 – The Eagle: Subtype Profile"},
        {route:"lebensmusterkompass/se1", label:"Life Pattern Compass: SP1 – Eagle"},
        {route:"beruehmte-marie-kondo", label:"Portrait: Marie Kondo (SP1w2)"},
        {route:"beruehmte-udo-juergens", label:"Portrait: Udo Jürgens (SP1w2)"},
        {route:"beruehmte-dan-brown", label:"Portrait: Dan Brown (SP1w2)"},
      ])}
    </div>
  `);
}

export function katharinaDieGrossePortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-katharina-die-grosse-portrait.jpg" alt="Catherine the Great – portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Catherine the Great</p>
        <p class="krim-portrait-typ">SO3w2 &middot; Social Type 3 with a Two-wing</p>
        <p class="krim-portrait-subtitle">Empress of Russia, 1729&ndash;1796 &ndash; animal correspondence: Cheetah</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Cheetah: How a Provincial Princess Made Herself Empress</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>cheetah</strong> doesn't wait for permission to shine – it seizes the one decisive moment the instant it appears. Sophie Auguste Friederike of Anhalt-Zerbst, born in 1729, the daughter of a minor German prince, arrived at the Russian court in 1744 at age fifteen to marry the designated heir, Peter. She had no hereditary claim whatsoever to the Russian throne – everything she later achieved she owed to a position she built herself, systematically.</p>
          <p class="vb-intro">She learned Russian with fanatical determination, converted to the Orthodox Church and took the name Yekaterina, and studied the mentality of court and people to play the role of Russian ruler to perfection – an eighteen-year preparation period inside a marriage she herself later described as agonizing, which she came to interpret as a deliberate hardening of her own character. In 1762 she helped engineer the coup that deposed her luckless husband, Peter III, and ascended the throne herself.</p>
        </blockquote>

        <h2 class="vb-section">2. The social Three: the state as a stage before all of Europe</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>social Three (SO3)</strong> asks not only <em>Have I accomplished something?</em> but <em>Do I embody the image society expects of me?</em> – recognition is not a side effect, but the actual fuel. Catherine answered that question with a decades-long correspondence with the great philosophers of the Enlightenment: from 1763 until Voltaire's death in 1778, she exchanged letters with him regularly, earning her an intellectual reputation across Europe – Voltaire is said to have even coined her epithet "the Great."</p>
          <p class="vb-intro">Her court was deliberately built to be lavish enough to outshine Versailles, and her military successes, such as the annexation of Crimea in 1783, were celebrated as elaborately staged public triumphs rather than merely administered. The social Three builds the stage on which her accomplishment must be seen by the entire community – for Catherine, that community was not only Russia, but educated Europe as a whole.</p>
        </blockquote>

        <h2 class="vb-section">3. The Two-wing: power through sustained personal closeness</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Two-wing</strong> gives the social Three a warm, relationship-oriented note – recognition is secured not through cool distance, but through personal attention and lasting bonds. Catherine's more than twenty documented lovers were far more than romantic episodes: through Grigori Orlov, for instance, she gained the decisive link to the military for the 1762 coup – a strategic alliance paired with genuine, long-standing personal closeness.</p>
          <p class="vb-intro">Telling is how she treated her former lovers: none was ever pursued or disadvantaged after the relationship ended, most received generous gifts and often remained influential. Grigori Potemkin, for instance, remained her closest political confidant and de facto co-ruler until his death in 1791, long after their romantic relationship had ended. The SO3w2 seeks confirmation not in distanced authority, but in the direct, lasting personal bond with those she gathers around her.</p>
        </blockquote>

        <h2 class="vb-section">4. The substance: legal reform, education, and founding the Hermitage</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Mere self-presentation does not explain why Catherine is still regarded as one of the most significant rulers in European history. In 1767 she convened the Legislative Commission and presented it with the "Nakaz," a guide for a new legal code grounded in Enlightenment ideas – the document was translated into several European languages and circulated far beyond Russia, even though the commission ultimately disbanded without producing a finished law code.</p>
          <p class="vb-intro">In 1764 she founded the Smolny Institute, one of the first state-sponsored educational institutions for women in Europe, followed by twenty more institutes for girls from less wealthy families. That same year, her purchase of a private painting collection laid the foundation for the Hermitage – today the State Hermitage Museum in St. Petersburg, one of the largest and most significant art museums in the world –, which grew from that private collection into one of the world's most significant cultural institutions. In 1775 her Statute on Provincial Administration reorganized Russia's entire administrative structure into provinces and districts with elected officials and local courts – a professionally grounded administrative reform that went far beyond symbolic grandeur.</p>
        </blockquote>

        <h2 class="vb-section">5. Light and shadow of the social Three</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In its light, Catherine shows the capacity to modernize an empire from a position with no hereditary claim whatsoever, to connect Russia's intellectual life with Europe, and to create, with the Hermitage, a cultural legacy that endures today. The Legislative Commission and the Statute on Provincial Administration show that real, professionally grounded reform work stood behind the glittering facade.</p>
          <p class="vb-intro">The shadow side of the SO3w2 shows in how the same drive for visible splendor and European recognition carried real social costs: serfdom was not eased under Catherine but rather tightened through concessions to the nobility – the Pugachev Rebellion of 1773 to 1775, one of the largest peasant uprisings in Russian history, was the direct consequence of this policy. The three partitions of Poland, in which Russia participated under her rule, visibly expanded the empire but cost Poland-Lithuania its state independence.</p>
        </blockquote>

        <h2 class="vb-section">6. The healing path: from the stage to real connection</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Three's healing path leads from self-deception to authenticity – from the question <em>Do I successfully embody the image others expect of me?</em> to the realization <em>I am valuable even without constant confirmation from an audience.</em> For the SO3w2, this means no longer using one's own achievement merely as a means to admiration, but valuing it for what it actually accomplishes.</p>
          <p class="vb-intro">That Catherine never dropped her former lovers but preserved trust, influence, and personal closeness with them well beyond the end of the relationship – above all Potemkin, who remained her closest political partner until his death – reads as an approach to this path: a capacity for real, lasting bonds that went beyond mere outward performance.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so3", label:"SO3 – The Cheetah: subtype profile"},
        {route:"lebensmusterkompass/so3", label:"Life Pattern Compass: SO3 – Cheetah"},
        {route:"beruehmte-ludwig-xiv", label:"Portrait: Louis XIV (SO3w2) – the Sun King"},
        {route:"beruehmte-klemens-von-metternich", label:"Portrait: Klemens von Metternich (SO3w2)"},
        {route:"beruehmte-cristiano-ronaldo", label:"Portrait: Cristiano Ronaldo (SO3w2)"},
      ])}
    </div>
  `);
}

export function rosaLuxemburgPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-rosa-luxemburg-portrait.jpg" alt="Rosa Luxemburg – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Rosa Luxemburg</p>
        <p class="krim-portrait-typ">SO1w9 &middot; Social Type 1 with Nine-wing</p>
        <p class="krim-portrait-subtitle">Marxist theorist and revolutionary, 1871&ndash;1919 &ndash; Animal correspondence: Goose</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Goose that flew in formation</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Goose</strong> never flies alone &ndash; it organizes in formation, holds its line, takes turns at the lead so the whole group makes progress. That is the principle of the Social One: the drive toward correctness is not lived in isolation but bound to a larger order &ndash; a movement, a party, a class. Rosa Luxemburg was born in 1871 in Zamość, then under Russian occupation (today Poland), the youngest of five children in a Jewish merchant family. A hip ailment mistreated in childhood left her limping for life; as a woman, a Jew, and a Polish native in Germany, she moved from early on in a position of multiple social marginalization.</p>
          <p class="vb-intro">In 1898 she earned a doctorate in political science in Zurich &ndash; one of the few universities that admitted women at the time &ndash; and that same year moved to Berlin, where within a few years she rose to become one of the leading theorists of German Social Democracy (SPD), despite being a woman and a foreigner who would ordinarily have been granted scarcely any voice in the party.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social One: adherence to principle even against her own side</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Social One (SO1)</strong> directs its perfectionism not at private integrity but at correcting collective structures &ndash; and holds to that standard even when it strikes her own allies. In 1914 the SPD's Reichstag faction voted for war credits and thus for entry into the First World War; Luxemburg publicly and permanently broke with the party she had served for nearly two decades, because she could not accept this betrayal of the party's own principle &ndash; international working-class solidarity instead of national warmongering. For her anti-war agitation she sat in prison almost continuously between 1915 and 1918.</p>
          <p class="vb-intro">She showed the same incorruptibility toward her own revolutionary allies in 1918: in her essay "The Russian Revolution," she supported the Bolsheviks' goals but sharply criticized their suppression of press and assembly freedom &ndash; coining the still-quoted line: "Freedom is always and exclusively the freedom of the one who thinks differently." That is the Social One in its purest form: a recognized wrong is named, even when committed by one's own cause.</p>
        </blockquote>

        <h2 class="vb-section">3. The Nine-wing: merging instead of personal accusation</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Nine-wing</strong> shows up in Luxemburg not as restrained language &ndash; her political writings were sharp and uncompromising &ndash; but as a tendency to dissolve her own person into the collective rather than putting herself forward. Companions and biographers describe how she repeatedly subordinated personal needs to party unity and theoretical consistency; her central theoretical disagreement with Lenin was precisely her trust in the "spontaneity of the masses" over strict top-down party control &ndash; organic collective harmony rather than imposed individual control, a classic Nine-wing value.</p>
          <p class="vb-intro">This pattern shows especially clearly in her famous prison letters to Sophie Liebknecht (1916&ndash;1918): in them she describes, at length, a bird she watched through her cell window, or a beaten buffalo in the prison yard whose pain she felt as her own &ndash; a diffuse, merging empathy with suffering in general, not the individually targeted attention toward one specific person that would be typical of a Two-wing. Even in the painful breakup with her longtime political and personal partner Leo Jogiches, she avoided open personal confrontation and instead processed the rupture through her work.</p>
        </blockquote>

        <h2 class="vb-section">4. The substance: an independent Marxist theorist</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What set Rosa Luxemburg apart was not just revolutionary commitment but independent, methodologically ambitious economic theory. In "The Accumulation of Capital" (1913), she attempted to close a gap in Marx's own reproduction schemas: she argued that capitalist economies could sustain long-term growth only through the continued expansion into non-capitalist territories (colonies, agrarian societies) &ndash; a theory of imperialism as an economic necessity of capitalism itself, still debated in economic history today, however controversial it remained among specialists.</p>
          <p class="vb-intro">In December 1918/January 1919, together with Karl Liebknecht, she founded the Spartacus League and the Communist Party of Germany (KPD) &ndash; an attempt to turn theoretical work into an independent revolutionary organization separate from the SPD. Her sharp legal and economic argumentation, paired with a gift for political writing, made her one of the most feared opponents of the political right of her time.</p>
        </blockquote>

        <h2 class="vb-section">5. Parallel within the same subtype: Navi Pillay</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Among the portraits in this compass, <a href="#beruehmte-navi-pillay">Navi Pillay (SO1w9)</a> offers a revealing parallel: both women overcame multiple forms of social marginalization (Pillay as a non-white woman in apartheid South Africa, Luxemburg as a Jewish, Polish-born woman in Imperial Germany) through uncompromising theoretical-legal precision work that ultimately spared neither her own allies nor powerful institutions. Both showed the Nine-wing's characteristic renunciation of personal accusation in favor of matter-of-fact argument aimed at the larger whole &ndash; in Pillay's case a dry legal reporting tone even at the most politically explosive moments, in Luxemburg's case a merging solidarity with the suffering that never centered on her own person.</p>
        </blockquote>

        <h2 class="vb-section">6. Light and shadow of the Social One</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In its light, Luxemburg shows the ability to name a development she judged wrong even when it strikes her own movement, her own party, or her own closest allies &ndash; a rare intellectual independence that earned her as many enemies as admirers in her lifetime. Her willingness to go to prison repeatedly for her convictions rather than moderate her course shows the consistency with which the One lives its principles.</p>
          <p class="vb-intro">The One's besetting pattern is <strong>anger</strong> &ndash; in the SO1w9 channeled into tireless theoretical and organizational corrective work, rarely visible as open personal sharpness toward individuals. The shadow of this pattern shows in how the same incorruptibility that made her a moral authority also isolated her in the end: on 15 January 1919, after the Spartacist uprising was crushed, she was murdered together with Karl Liebknecht by Freikorps soldiers, her body thrown into the Landwehr Canal &ndash; she died for the principle she would not abandon even at mortal risk.</p>
        </blockquote>

        <h2 class="vb-section">7. Legacy</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Rosa Luxemburg was only 47 when she died, yet her theoretical and political writing still shapes socialist and Marxist thought today, far beyond the immediate political camps that invoke her. Her line about the freedom of the one who thinks differently is still quoted today against authoritarian co-optation from every political direction &ndash; a legacy that shows the Social One with a Nine-wing in its purest form: adherence to principle that is not exhausted in personal accusation, but lived as an uncompromising commitment to the cause itself, to the very last consequence.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so1", label:"SO1 – The Goose: subtype profile"},
        {route:"lebensmusterkompass/so1", label:"Life Pattern Compass: SO1 – Goose"},
        {route:"beruehmte-navi-pillay", label:"Portrait: Navi Pillay (SO1w9) – also uncompromising theoretical-legal precision work against multiple social marginalization"},
      ])}
    </div>
  `);
}

export function heikoMaasPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-heiko-maas-portrait.jpg" alt="Heiko Maas – portrait" class="krim-portrait-img" loading="lazy" onerror="this.onerror=null;this.src='/assets/portraits/beruehmte-heiko-maas-portrait.jpg'" />
        </div>
        <p class="krim-portrait-name">Heiko Maas</p>
        <p class="krim-portrait-typ">SP6w7 &middot; Self-Preservation Type 6 with a Seven-wing</p>
        <p class="krim-portrait-subtitle">German politician and lawyer, b. 1966 &ndash; Federal Minister of Justice 2013&ndash;2018, Foreign Minister 2018&ndash;2021 &ndash; Animal correspondence: Rabbit</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Rabbit: the eldest of three sons from Saarlouis</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>rabbit</strong> knows every exit of its burrow and chooses the path on which nothing can happen to it. Heiko Maas was born on 19 September 1966 in Saarlouis, the eldest of three sons of a career soldier and a seamstress. The family was shaped by Catholicism; he was an altar server and active for several years in Catholic youth work. In 1987 he took his Abitur at the Realgymnasium in Völklingen and then worked for a year as a production assistant at the Ford plant in Saarlouis. He is a member of the IG Metall union.</p>
          <p class="vb-intro">In 1989 he began studying law in Saarbrücken and joined the SPD in the same year. He passed the first state law examination in 1993 and the second in 1996. A church, a union, a party, a study of rules: whoever lines up these stations sees someone who looks for support in orders larger than himself.</p>
        </blockquote>

        <h2 class="vb-section">2. The self-preservation Six: security through belonging and rules</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Six lives with the fear that something could go wrong, and secures itself. Claudio Naranjo called the <strong>self-preservation Six (SP6)</strong> the subtype of &lsquo;warmth&rsquo;: it seeks security not in strength or control of the world but in reliable bonds, in people and structures one can count on. Where other Sixes spot danger early, it wants above all to know who stands by it.</p>
          <p class="vb-intro">Maas&rsquo; career reads like a series of such bonds. At 26 he became chairman of the Saar Jusos (the SPD&rsquo;s youth wing) in 1992; in 1994 he sat in the state parliament, sponsored by Oskar Lafontaine and Reinhard Klimmt. When Lafontaine switched to the Left Party in 2004, he left him, as the taz wrote in 2009, &lsquo;standing in the rain&rsquo; before an election. Maas later said, it is reported, that he had too often seen people abandoned who relied on Lafontaine. For a Six this is the classic blow: the authority one leaned on fails, and one has to learn to give support oneself. Maas stayed 18 years chairman of the SPD Saar (2000 to 2018), 13 years leader of the opposition in the state parliament and a member of the party executive until 2021. That is the reliability of a Six who never leaves their group.</p>
          <p class="vb-intro">The choice of profession fits too. The lawyer holds to rules that apply to everyone. In 1999 he waived a transition allowance that was due to him under the rules of the time and called those rules in urgent need of change. As Federal Minister of Justice he moved on data retention from scepticism in January 2014 to one of the strongest SPD supporters in 2015: an example of the Six that seeks security through safeguards. And on sport he says himself how he works off aggression: &lsquo;When I want to work off aggression, I do sport.&rsquo; The taz portrayed him in 2009 under the title &lsquo;Hart gegen sich selbst&rsquo; (&lsquo;Hard on himself&rsquo;) and meant jogging and triathlon: the Six&rsquo;s hardness is not directed at others but at itself.</p>
        </blockquote>

        <h2 class="vb-section">3. The Seven-wing: the &lsquo;new man&rsquo; and the lighter side</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Seven-wing (w7)</strong> brings the Six mobility, adaptation to the modern and the tendency not only to carry the worry but to give it a lighter form. In Maas this is noticeable in appearances that do not fit the image of the distanced lawyer. In the 2009 state election campaign the SPD staged him as &lsquo;the new man&rsquo;, with stubble and an open shirt, which the taz judged daring because he had belonged to the political class for 15 years. In 2016 the magazine &lsquo;GQ&rsquo; named him &lsquo;Best Dressed&rsquo;, he runs triathlon and is a fan of Hamburger SV.</p>
          <p class="vb-intro">A Six with a weaker Seven-wing might have limited itself to safeguarding. In Maas there is a trace of pleasure in effect, in the question of how he is seen from outside. This can be linked to the Seven-wing and to the Six that compensates its uncertainty through the image it presents, without admitting it.</p>
        </blockquote>

        <h2 class="vb-section">4. The substance: laws, diplomacy and the question of Auschwitz</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In his inaugural speech as foreign minister on 14 March 2018 Maas said a sentence that has been tied to his name ever since: &lsquo;I went into politics because of Auschwitz&rsquo; (&lsquo;Ich bin wegen Auschwitz in die Politik gegangen&rsquo;). He did not become a politician, he said, because of Willy Brandt, the peace movement or the environment movement. On his first trip to Israel he later explained that he had received no answers to his questions about the Holocaust at school and therefore looked into his own family history. He had searched for a resistance fighter in the family and found only followers, and from that asked what he himself could contribute. A Six that looks for support and does not find it in the history of parents and grandparents makes stance its own task.</p>
          <p class="vb-intro">As Federal Minister of Justice and Consumer Protection (2013 to 2018) he was responsible for the Network Enforcement Act (2017), meant to act against hate online and criticised as a rushed measure, the offence of data receiving (§ 202d of the criminal code), a reform of the murder qualifiers and the statutory 30 percent women&rsquo;s quota for supervisory boards of listed companies. In 2015 he dismissed Federal Prosecutor General Harald Range, the federal government&rsquo;s chief prosecutor, after the latter had opened a treason investigation against journalists of the blog netzpolitik.org, saying that trust had been lastingly disturbed. Range then accused politicians of interference.</p>
          <p class="vb-intro">As foreign minister (2018 to 2021) he, among other things, supported the German bid for a UN Security Council seat in 2019/20, accused the Syrian regime and Russia in February 2020 of violating humanitarian law in Idlib, and supported arming Bundeswehr drones. After the chaotic withdrawal from Afghanistan in summer 2021 he offered Olaf Scholz his resignation, which Scholz did not accept. This too fits the type: the Six takes responsibility when the order it stands for does not hold.</p>
        </blockquote>

        <h2 class="vb-section">5. Parallel in the same subtype: Woody Allen, Katie Couric, Raúl Aguayo-Krauthausen and Beatrice Chebet</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Several SP6w7s stand among the portraits in this Compass, and the comparison shows how differently the same safeguarding can look. <a href="#beruehmte-woody-allen">Woody Allen (SP6w7)</a> turned his fear into punchlines and stayed for decades in the same New York territory. <a href="#beruehmte-katie-couric">Katie Couric (SP6w7)</a> turned her own experience with cancer into lasting prevention. <a href="#beruehmte-raul-aguayo-krauthausen">Raúl Aguayo-Krauthausen (SP6w7)</a> created a mapped, verifiable security with Wheelmap. <a href="#beruehmte-beatrice-chebet">Beatrice Chebet (SP6w7)</a> finds support in the community of runners.</p>
          <p class="vb-intro">Maas&rsquo; path is closest to that of Aguayo-Krauthausen: security that arises from rules and structures. Where Aguayo-Krauthausen builds a map, Maas writes laws, and both distrust vague assurances. Unlike Allen, who turns his fear into language, Maas lets it pass into paragraphs, meetings and stance, and unlike Chebet he seeks his community in institutions: party, union, church, state.</p>
        </blockquote>

        <h2 class="vb-section">6. Light and shadow of the self-preservation Six with a Seven-wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light lies in reliability: Maas stayed for decades with the same party, the same region and the same role, if in changing offices. He took responsibility, offered his resignation after Afghanistan and makes stance the justification of his politics.</p>
          <p class="vb-intro">The shadow of the Six is susceptibility to outside supports. The switch on data retention, the Network Enforcement Act as a rushed measure and the 2015 dismissal of Federal Prosecutor General Range show how quickly a Six makes decisions when it wants to establish security, and how much criticism it takes for it. The appointment as chairman of the supervisory board of Stahl-Holding-Saar in October 2025 was also read by critics as providing for a party man; the Saarland CDU leader Stephan Toscani spoke of &lsquo;party-book politics and nepotism in pure form&rsquo;. Whoever seeks security in belonging easily falls under the suspicion that the belonging itself provided the post. That is the view of critics.</p>
        </blockquote>

        <h2 class="vb-section">7. Status: back in Saarland</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">According to the available information (as of 22 October 2026) Heiko Maas left the Bundestag at the end of 2022 and works as a lawyer at GSK Stockmann. He is president of the Verband der Saarhütten (association of Saar steelworks), since 2024 president of the German Poland Institute and since October 2025 chairman of the supervisory boards of Stahl-Holding-Saar, Saarstahl and Dillinger Hütte. No newer reports from 2026 are available.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/se6", label:"SP6 – The Rabbit: Subtype Profile"},
        {route:"lebensmusterkompass/se6", label:"Life Pattern Compass: SP6 – Rabbit"},
        {route:"beruehmte-woody-allen", label:"Portrait: Woody Allen (SP6w7) – same subtype and wing"},
        {route:"beruehmte-katie-couric", label:"Portrait: Katie Couric (SP6w7)"},
        {route:"beruehmte-raul-aguayo-krauthausen", label:"Portrait: Raúl Aguayo-Krauthausen (SP6w7)"},
        {route:"beruehmte-beatrice-chebet", label:"Portrait: Beatrice Chebet (SP6w7)"},
        {route:"beruehmte-gerald-hoerhan", label:"Portrait: Gerald H\u00f6rhan (SP6w7)"},
        {route:"beruehmte-kevin-kuehnert", label:"Portrait: Kevin K\u00fchnert (SP6w7)"},
      ])}
    </div>
  `);
}

export function isabellGerschkePortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-isabell-gerschke-portrait.jpg" alt="Isabell Gerschke – portrait" class="krim-portrait-img" loading="lazy" onerror="this.onerror=null;this.src='/assets/portraits/beruehmte-isabell-gerschke-portrait.jpg'" />
        </div>
        <p class="krim-portrait-name">Isabell Gerschke</p>
        <p class="krim-portrait-typ">SX7w6 &middot; Sexual Type 7 with a Six-wing</p>
        <p class="krim-portrait-subtitle">German actress, b. 1979 &ndash; Polizeiruf 110, In aller Freundschaft &ndash; Animal correspondence: Chimpanzee</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Chimpanzee: the girl from the schoolyard</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>chimpanzee</strong> lives in movement, in togetherness and in the joy of trying out something new. Isabell Gerschke was born on 5 June 1979 in Potsdam and grew up there as the daughter of a teacher and a craftsman. She came to acting by chance: &lsquo;I came to acting at the age of twelve, shortly after the opening of the Wall.&rsquo; A film scout approached her in the schoolyard, she went to the casting out of curiosity and was immediately enthusiastic. Her first film &lsquo;Unser Haus&rsquo; (&lsquo;Our House&rsquo;) was made in 1991.</p>
          <p class="vb-intro">Her real passion had been there earlier: &lsquo;I have been dancing since I was five years old and have always kept it up.&rsquo; She became known in 1996 as Laura in &lsquo;Crash Kids&rsquo;.</p>
        </blockquote>

        <h2 class="vb-section">2. The sexual Seven: enthusiasm that jumps in completely</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Seven seeks experience that is fun and keeps options open. Claudio Naranjo called the <strong>sexual Seven (SX7)</strong> the subtype of &lsquo;suggestibility&rsquo; (being swayed by fascination): it is kindled by an idea, a role or a person and goes in with full intensity. In Gerschke this shows in the enthusiasm with which, at twelve, she at once jumped into the casting and into film life: she often decides from the gut and trusts her instinct. She concedes that in very emotional situations the view of the facts can be lost.</p>
          <p class="vb-intro">She identifies strongly with her roles and sees much of her own experience in every character. The dark sides of people attract her in particular. She feels strongly connected to the women she has played because life is, in her view, rarely clear-cut. She likes being spontaneous, calls herself open to new experiences and sees detours as learning processes.</p>
        </blockquote>

        <h2 class="vb-section">3. The Six-wing: ensemble, home town, down-to-earth</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Six-wing (w6)</strong> gives the Seven loyalty and the need for a reliable framework. A Seven with a weaker Six-wing might scatter more; Gerschke stays loyal to her city and her ensembles. For over three decades she has worked in television, in series such as &lsquo;Polizeiruf 110&rsquo;, &lsquo;Heiter bis tödlich: Akte Ex&rsquo; and &lsquo;In aller Freundschaft&rsquo; (&lsquo;In All Friendship&rsquo;), that is, in formats with a fixed team and a fixed setting. She still lives in Potsdam, teaches dance to teenagers there and is patron of the initiative &lsquo;Kultür Potsdam&rsquo;, which campaigns for cultural participation in her home town.</p>
          <p class="vb-intro">Her relationship to the public fits the Six as well: she keeps her private life largely out of it, reportedly has no Instagram account, and says: &lsquo;My work should be in the foreground&rsquo; (original German: &lsquo;Im Vordergrund sollte meine Arbeit stehen&rsquo;). She describes her life as &lsquo;very down-to-earth&rsquo;.</p>
        </blockquote>

        <h2 class="vb-section">4. The substance: actress, dancer, singer</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Gerschke combines three forms of expression. As an actress she has played leading and guest roles since childhood: from 2010 to 2013 she was Chief Inspector Nora Lindner in &lsquo;Polizeiruf 110&rsquo; (episodes 43 to 50), from 2012 to 2016 Inspector Kristina Katzer in &lsquo;Heiter bis tödlich: Akte Ex&rsquo; (23 episodes), and since June 2020 the gynaecologist Dr. Ina Schulte in &lsquo;In aller Freundschaft&rsquo;. Added to this are guest roles in &lsquo;Tatort&rsquo;, &lsquo;Ein Fall für zwei&rsquo; and &lsquo;Wilsberg&rsquo; as well as films such as &lsquo;Mädchen über Bord&rsquo; (&lsquo;Girls Overboard&rsquo;, 2005).</p>
          <p class="vb-intro">For singing and dance she went her own ways: in 1999 she studied pop singing at the Musicians Institute in Hollywood, and from 2001 to 2003 followed a stage dance training at Danceworks in Berlin. According to her own website she writes songs, produces her own music and works as a coach.</p>
        </blockquote>

        <h2 class="vb-section">5. Parallel in the same subtype: Peters, Spilling Ødegaard and van Tongeren</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Among the SX7w6s in this Compass are several from the stage and from dance. <a href="#beruehmte-caroline-peters">Caroline Peters (SX7w6)</a> lives the rapture of transformation, like Gerschke, who gets absorbed in roles and finds the dark sides appealing. <a href="#beruehmte-helene-spilling-odegaard">Helene Spilling Ødegaard (SX7w6)</a> was seized by dance as a child and threw herself in, like Gerschke, who has danced since the age of five. <a href="#beruehmte-wietske-van-tongeren">Wietske van Tongeren (SX7w6)</a> falls in love with new pieces and finds support in the ensemble, like Gerschke in her series teams.</p>
          <p class="vb-intro">The difference: Spilling Ødegaard and van Tongeren are absorbed in a single art form; Gerschke spreads her enthusiasm over acting, dance, singing and teaching.</p>
        </blockquote>

        <h2 class="vb-section">6. Light and shadow of the sexual Seven with a Six-wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light lies in curiosity and devotion: a person who went to the casting out of curiosity, still dances and passes the enthusiasm on to teenagers. Her self-description is honest too: detours are learning processes.</p>
          <p class="vb-intro">The shadow of the Seven lies in the gut feeling she mentions herself: with strong emotions the view of the facts is easily lost. Added to that is the spread over many fields, which the Six-wing balances through down-to-earthness and loyalty to her city.</p>
        </blockquote>

        <h2 class="vb-section">7. Status: actress in Potsdam</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">According to the available information (as of 23 October 2026) Isabell Gerschke lives in Potsdam. In &lsquo;In aller Freundschaft&rsquo; she plays Dr. Ina Schulte; whether her departure from the series is final cannot be clearly taken from the sources.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/sx7", label:"SX7 – The Chimpanzee: Subtype Profile"},
        {route:"lebensmusterkompass/sx7", label:"Life Pattern Compass: SX7 – Chimpanzee"},
        {route:"beruehmte-caroline-peters", label:"Portrait: Caroline Peters (SX7w6)"},
        {route:"beruehmte-helene-spilling-odegaard", label:"Portrait: Helene Spilling Ødegaard (SX7w6)"},
        {route:"beruehmte-wietske-van-tongeren", label:"Portrait: Wietske van Tongeren (SX7w6)"},
      ])}
    </div>
  `);
}


export function viggoMortensenPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-viggo-mortensen-portrait.jpg" alt="Viggo Mortensen – portrait" class="krim-portrait-img" loading="lazy" onerror="this.onerror=null;this.src='/assets/portraits/beruehmte-viggo-mortensen-portrait.jpg'" />
        </div>
        <p class="krim-portrait-name">Viggo Mortensen</p>
        <p class="krim-portrait-typ">SX9w1 &middot; Sexual Type 9 with One-wing</p>
        <p class="krim-portrait-subtitle">American-Danish actor and artist, b. 1958 &ndash; Animal correspondence: Sloth</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Sloth: the man who is at home everywhere</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>sloth</strong> moves slowly and merges with its surroundings. Viggo Peter Mortensen Jr. was born on 20 October 1958 in New York City to an American mother, Grace Gamble Atkinson, and a Danish father, Viggo Peter Mortensen Sr. In 1961 the family moved to Venezuela, then to Denmark and finally settled in Argentina, where he became fluent in Spanish. After his parents&rsquo; divorce, when he was eleven, he returned to the US with his mother in 1969 and grew up in upstate New York.</p>
          <p class="vb-intro">In 1976 he graduated from Watertown High School, and in 1980 he earned a bachelor&rsquo;s degree in Spanish studies and government at St. Lawrence University. He then lived in the UK, Spain and Denmark, where he drove trucks and sold flowers. In 1982 he returned to the US to become an actor. He holds American, Canadian and Danish citizenship and speaks English, Spanish and Danish.</p>
        </blockquote>

        <h2 class="vb-section">2. The sexual Nine: merging with role and place</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Nine seeks connection and peace, and Claudio Naranjo described the <strong>sexual Nine (SX9)</strong> as the subtype of union: merging with a person, a cause or a place is at the centre. In Mortensen this shows in his devotion to his roles and places. For &lsquo;Thirteen Lives&rsquo; (2022) he had the British cave diver Rick Stanton personally teach him cave diving. Since 2009 he has been with the Spanish actress Ariadna Gil, the two live in Madrid, and he also has a property in Sandpoint, Idaho.</p>
          <p class="vb-intro">The merging also shows in his biography: someone who lived in four countries as a child learns to adapt and to find a footing anywhere. Mortensen lives in three languages and has been a member of the Catalan organisation Òmnium Cultural since 2018. He supports football clubs in several countries, among them San Lorenzo de Almagro in Argentina, Fulham and Real Madrid.</p>
        </blockquote>

        <h2 class="vb-section">3. The One-wing: principles and quality</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>One-wing (w1)</strong> gives the Nine loyalty to principles, precision and the demand to do it right. In Mortensen it shows in his political and artistic engagement: he volunteered for Jesse Jackson&rsquo;s presidential campaign in 1988 and endorsed Bernie Sanders in 2016, later Jill Stein. In an open letter he explained why he could not support Hillary Clinton. He signed open letters on Gaza (2020, 2023) and Ukraine aid (2024) and criticised Javier Milei&rsquo;s government in 2024.</p>
          <p class="vb-intro">The One-wing also shows in the care of his work: Mortensen writes, paints, photographs and publishes, and in his projects he is often actor, writer, director and composer in one. The core type Nine opens itself to the person, the One-wing asks whether it feels right.</p>
        </blockquote>

        <h2 class="vb-section">4. The substance: the late breakthrough and a territory of his own</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Mortensen&rsquo;s path was slow. In 1985 he made his debut in Peter Weir&rsquo;s &lsquo;Witness&rsquo; as an Amish farmer, and in the nineties he played supporting roles, among them in &lsquo;The Portrait of a Lady&rsquo; (1996), &lsquo;G.I. Jane&rsquo; (1997) and &lsquo;A Perfect Murder&rsquo; (1998). Only in 2001, in his early forties, did Aragorn in &lsquo;The Lord of the Rings&rsquo; bring him the breakthrough, as a last-minute replacement for Stuart Townsend. Afterwards he worked with David Cronenberg on &lsquo;A History of Violence&rsquo; (2005), &lsquo;Eastern Promises&rsquo; (2007), &lsquo;A Dangerous Method&rsquo; (2011) and &lsquo;Crimes of the Future&rsquo; (2022). For &lsquo;Eastern Promises&rsquo;, &lsquo;Captain Fantastic&rsquo; (2016) and &lsquo;Green Book&rsquo; (2018) he was nominated for the Oscar for Best Actor each time.</p>
          <p class="vb-intro">He created his own territory with the publishing house Perceval Press, in which he publishes poetry, photographs and paintings, and with his directing work: in 2020 he made his directorial debut with &lsquo;Falling&rsquo;, based on dementia in his family, and wrote, produced and scored the film as well, and in 2023 came the Western &lsquo;The Dead Don&rsquo;t Hurt&rsquo;. He also worked musically with the guitarist Buckethead.</p>
        </blockquote>

        <h2 class="vb-section">5. Parallel in the same subtype: Peter Maffay and Bruce Springsteen</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Among the SX9w1s in this Compass are also people who have held their bond to a cause over decades. The closest affinity is with <a href="#beruehmte-mads-mikkelsen">Mads Mikkelsen (SX9w1)</a>: both are actors with northern European roots who build their presence on restraint rather than volume, and for both the role has a great deal to do with devotion and merging. <a href="#beruehmte-peter-maffay">Peter Maffay (SX9w1)</a> binds himself to music and to a social cause he has carried for decades. <a href="#beruehmte-bruce-springsteen">Bruce Springsteen (SX9w1)</a> stays true to his audience and origins and carries both into his work.</p>
          <p class="vb-intro">The difference: Maffay and Springsteen stay with one medium, Mortensen moves between film, poetry, painting, photography and music. What they share: a slow, faithful expansion instead of a plan.</p>
        </blockquote>

        <h2 class="vb-section">6. Light and shadow of the sexual Nine with a One-wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light lies in the ability to commit fully to something and in loyalty to people, places and convictions. Someone who carries four countries, three languages and several art forms within them brings a great deal of understanding for others.</p>
          <p class="vb-intro">The shadow of this combination is the danger that merging blurs one&rsquo;s own boundaries and the One-wing sharpens the judgement of others. His open letters and political choices show how clearly he takes a stand, even when he meets opposition.</p>
        </blockquote>

        <h2 class="vb-section">7. Status: actor, director, publisher</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">According to the available information (as of 23 October 2026) Viggo Mortensen is 68 years old and continues to work as an actor and director. According to the source, which new projects will appear is partly unconfirmed. Honours include an honorary doctorate from St. Lawrence University (2006), the Gold Medal of León (2006) and the Knight&rsquo;s Cross of the Order of the Dannebrog (2010).</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/sx9", label:"SX9 – The Sloth: Subtype Profile"},
        {route:"lebensmusterkompass/sx9", label:"Life Pattern Compass: SX9 – Sloth"},
        {route:"beruehmte-peter-maffay", label:"Portrait: Peter Maffay (SX9w1)"},
        {route:"beruehmte-bruce-springsteen", label:"Portrait: Bruce Springsteen (SX9w1)"},
        {route:"beruehmte-mads-mikkelsen", label:"Portrait: Mads Mikkelsen (SX9w1)"},
        {route:"beruehmte-willie-nelson", label:"Portrait: Willie Nelson (SX9w1)"},
        {route:"beruehmte-dominik-krause", label:"Portrait: Dominik Krause (SX9w1)"},
        {route:"beruehmte-gary-cooper", label:"Portrait: Gary Cooper (SX9w1)"},
        {route:"beruehmte-james-stewart", label:"Portrait: James Stewart (SX9w1)"},
      ])}
    </div>
  `);
}

export function henryMaskePortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-henry-maske-portrait.jpg" alt="Henry Maske – portrait" class="krim-portrait-img" loading="lazy" onerror="this.onerror=null;this.src='/assets/portraits/beruehmte-henry-maske-portrait.jpg'" />
        </div>
        <p class="krim-portrait-name">Henry Maske</p>
        <p class="krim-portrait-typ">SP1w9 &middot; Self-Preservation Type 1 with Nine-wing</p>
        <p class="krim-portrait-subtitle">German former boxing world champion and Olympic champion, b. 1964 &ndash; Animal correspondence: Eagle</p>
      </div>
      <div class="page-content">
        <h2 class="vb-section">1. The Eagle: from the boy from Jüterbog to Olympic champion</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">An <strong>eagle</strong> circles the terrain for a long time and does not let itself be rattled before it strikes. Henry Maske was born on 6 January 1964 in Treuenbrietzen in the GDR. At seven he started boxing in Jüterbog, later he trained in Ludwigsfelde and at ASK Vorwärts Frankfurt (Oder) under Manfred Wolke. He was an officer of the National People&rsquo;s Army. In his own words he comes from a household in which there was not much.</p>
          <p class="vb-intro">He became GDR champion five times (1983, 1985 to 1988), European champion in 1985, 1987 and 1989, and won Olympic gold in Seoul in 1988 in the middleweight division. In 1986 he was world championship runner-up in Reno, in 1989 he won the world title in the light heavyweight division in Moscow. His amateur record: 163 wins in 181 fights.</p>
        </blockquote>

        <h2 class="vb-section">2. The self-preservation One: the demand on himself</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The One looks for what is right and suffers from the imperfect. In the <strong>self-preservation One (SP1)</strong> this standard points mainly inward: it measures itself against what it ought to achieve, and the quiet worry of not measuring up turns into training, planning and self-control. In Maske this is a life theme. In an interview with Sports Illustrated of 24 April 2026 he says: &lsquo;Ich war kein Naturtalent&rsquo; (I was not a natural talent). That is why he needed discipline and endurance, and the mental breakthroughs under his trainer shaped him most.</p>
          <p class="vb-intro">He names honesty with himself, consistency and holding on to his own standards as values. Whoever deliberately disappoints or betrays him gets no second chance. This is the strictness of the One, directed first at itself and then applying the same measure to others.</p>
        </blockquote>

        <h2 class="vb-section">3. The Nine-wing: the calm gentleman</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Nine-wing (w9)</strong> lets the One appear calmer and friendlier, with quiet reserve. In Maske it shows in his reputation as &lsquo;the gentleman&rsquo;: as a professional he appeared in such a way that he became known for his composed manner, with a defensive, controlled style. He himself says he did not play a role: decency, respect and a calm way of dealing with others had been natural to him.</p>
          <p class="vb-intro">The One sets the standard, and the Nine-wing gives it the composure to live it without noise.</p>
        </blockquote>

        <h2 class="vb-section">4. The substance: gentleman in the ring</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In 1990 Maske turned professional with the promoter Wilfried Sauerland; his debut was on 9 May 1990 in London. The nickname &lsquo;Der Gentleman&rsquo; stood for his composed manner and his defensive counter-punching style, and he became a national figure and a driver of the boxing boom of the early 1990s on RTL. In March 1993 he won the IBF light heavyweight title in Düsseldorf by unanimous decision against Charles Williams. He defended it several times until 1996, among them twice against Graciano Rocchigiani in 1995: the first fight ended with a narrow, contested decision, the second in Munich with a clear win.</p>
          <p class="vb-intro">On 23 November 1996 he lost the title on points to Virgil Hill in Munich, in a fight the sources describe as controversial. He had announced beforehand that he would retire afterwards. In 2006 he announced a comeback for a single fight, the rematch with Hill. On 31 March 2007 he won it on points after twelve rounds and retired for good at once. The comeback had been viewed with skepticism by experts and the public.</p>
        </blockquote>

        <h2 class="vb-section">5. Parallel in the same subtype: Wladimir Klitschko and Magnus Carlsen</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro"><a href="#beruehmte-wladimir-klitschko">Wladimir Klitschko (SP1w9)</a> shares with Maske the type and the boxing: both build on control and preparation, both became Olympic champions and both went through setbacks with stance. The difference lies in tone: Maske was the calm gentleman, Klitschko answered a provoker with irony.</p>
          <p class="vb-intro"><a href="#beruehmte-magnus-carlsen">Magnus Carlsen (SP1w9)</a> shares with him the demand to avoid mistakes and the calm under pressure.</p>
        </blockquote>

        <h2 class="vb-section">6. Light and shadow of the self-preservation One with Nine-wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">He comes across as credible: someone who lives the same demeanor in the ring and afterwards is experienced as reliable. Maske says on this that recognition is pleasant but also a burden because it raises expectations, and that the spotlight does not only have positive sides.</p>
          <p class="vb-intro">The price of consistency is the strictness that gives no second chance, and the high demand on himself that grows under observation. A gentleman image can also confine, because every deviation from it counts as a mistake.</p>
        </blockquote>

        <h2 class="vb-section">7. Where things stand: entrepreneur, patron and gentleman emeritus</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In 1999 Maske founded the Henry Maske Fonds, which helps disadvantaged young people. He was a McDonald&rsquo;s franchisee until 2019 and has been patron of a Ronald McDonald House in Essen since 2005. In 2008 he was announced for the lead role in the film &lsquo;Max Schmeling&rsquo; (directed by Uwe Boll). He received the Federal Cross of Merit (2001), the Golden Sports Pyramid and induction into the Hall of Fame of German Sport (2012) as well as a place on the Munich Olympic Walk of Stars (2013). He is 62 years old (as of 24 October 2026), married to Manuela and lives in Overath near Cologne.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/se1", label:"SP1 – The Eagle: Subtype Profile"},
        {route:"lebensmusterkompass/se1", label:"Life Pattern Compass: SP1 – Eagle"},
        {route:"beruehmte-wladimir-klitschko", label:"Boxer portrait: Wladimir Klitschko (SP1w9)"},
        {route:"beruehmte-vitali-klitschko", label:"Boxer portrait: Vitali Klitschko (SP7w8)"},
        {route:"beruehmte-muhammad-ali", label:"Boxer portrait: Muhammad Ali (SO2w1)"},
        {route:"beruehmte-floyd-mayweather", label:"Boxer portrait: Floyd Mayweather Jr. (SO2w3)"},
        {route:"beruehmte-don-king", label:"Boxing: Don King (SP7w8)"},
        {route:"beruehmte-magnus-carlsen", label:"Portrait: Magnus Carlsen (SP1w9)"},
        {route:"beruehmte-mike-tyson", label:"Boxer portrait: Mike Tyson (SP7w8)"},
        {route:"beruehmte-max-schmeling", label:"Boxer portrait: Max Schmeling (SP1w9)"},
      ])}
    </div>
  `);
}

export function bruceLeePortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-bruce-lee-portrait.jpg" alt="Bruce Lee – portrait" class="krim-portrait-img" loading="lazy" onerror="this.onerror=null;this.src='/assets/portraits/beruehmte-bruce-lee-portrait.jpg'" />
        </div>
        <p class="krim-portrait-name">Bruce Lee</p>
        <p class="krim-portrait-typ">SO3w4 &middot; Social Type 3 with Four-wing</p>
        <p class="krim-portrait-subtitle">Actor and martial arts teacher, 1940&ndash;1973 &ndash; Animal correspondence: Cheetah</p>
      </div>
      <div class="page-content">
        <h2 class="vb-section">1. The Cheetah: the Hong Kong child who wanted to be faster</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">A <strong>cheetah</strong> lives on speed and on the moment when everything comes together. Bruce Lee was born on 27 November 1940 in San Francisco as Lee Jun Fan. His father Lee Hoi Chuen was a well-known Cantonese opera star, his mother Grace Lee was of German-Chinese descent. The family returned to Hong Kong, and already at the age of six, in 1946, he stood in front of the camera in his first film role.</p>
          <p class="vb-intro">As a teenager he sought out fights on the street. At 13 he began studying Wing Chun kung fu with Yip Man in order to defend himself. Boxing followed and, according to Britannica, the 1958 Hong Kong cha-cha championship, a sign of rhythm and body control. In 1959 he went to the USA.</p>
        </blockquote>

        <h2 class="vb-section">2. The social Three: standing as the first lead of his kind</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The social Three directs its doing toward the community, which Claudio Naranjo called prestige. In Lee, skill and visibility interlock: in 1964 he appeared at the karate tournament in Long Beach, and this appearance led to the role of Kato in &lsquo;The Green Hornet&rsquo; (1966&ndash;1967). In Hollywood he afterwards stayed limited to supporting roles for a long time and went back to Hong Kong.</p>
          <p class="vb-intro">There he became a star: &lsquo;The Big Boss&rsquo; (1971) became the most successful film in Hong Kong cinema history, &lsquo;Fist of Fury&rsquo; (1972) and &lsquo;Way of the Dragon&rsquo; (1972), which he also directed, broke further records. &lsquo;Enter the Dragon&rsquo; (1973) grossed, according to EBSCO, over 200 million US dollars worldwide.</p>
        </blockquote>

        <h2 class="vb-section">3. The Four-wing: philosophy and personal expression</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Don Richard Riso and Russ Hudson call the Three with a Four-wing &lsquo;The Professional&rsquo;. The <strong>Four-wing (w4)</strong> gives the Three individuality and depth. In Lee it shows in his study of philosophy at the University of Washington and in how he understood his art: not as a fixed style but as a way to express one&rsquo;s own person honestly.</p>
          <p class="vb-intro">A saying often attributed to him sums it up: &lsquo;Absorb what is useful, discard what is useless, and add what is specifically your own.&rsquo;</p>
        </blockquote>

        <h2 class="vb-section">4. The substance: Jeet Kune Do, speed and economy of movement</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Lee&rsquo;s achievement was concrete. In 1964 he founded the Jun Fan Gung Fu Institute in Oakland with James Lee and developed from it Jeet Kune Do (&lsquo;the way of the intercepting fist&rsquo;), which combines elements of Wing Chun, boxing, fencing and taekwondo. His principle was economy: short, direct movements, intercepting the attack instead of playing it out, and consistent training of speed and body.</p>
          <p class="vb-intro">This fits the cheetah image of the social Three: talent alone was not enough, he made his skill usable through a method of his own that he had thought through. The screen fighter who had stood in front of the camera as a child brought cinema a new body language and became a role model for many Asian Americans because he stood against racist stereotypes.</p>
        </blockquote>

        <h2 class="vb-section">5. Parallel in the same subtype: Sean Connery and Leon Goretzka</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro"><a href="#beruehmte-sean-connery">Sean Connery (SO3w4)</a> shares with Lee the path from simple circumstances to cinema icon whose body and presence became a brand. <a href="#beruehmte-leon-goretzka">Leon Goretzka (SO3w4)</a> shares with him the body as a tool and the will to peak form.</p>
          <p class="vb-intro">The difference: Lee linked this with a formulated teaching that reached beyond film.</p>
        </blockquote>

        <h2 class="vb-section">6. Light and shadow of the social Three with Four-wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Bright is the combination of discipline and thought: whoever takes body and philosophy this seriously and forms a method from it creates something that lasts. Worldwide fame came within a few years, and he carried it lightly.</p>
          <p class="vb-intro">The shadow side of the Three is the pressure that high visibility and a high standard create. Lee suffered a back injury in 1970, and in May 1973 he had a blackout followed by a medical check-up. On 20 July 1973 he died in Hong Kong at the age of 32; the official cause of death was given as cerebral edema. There are different accounts of the trigger, among them a reaction to a painkiller. More cannot be said with certainty here.</p>
        </blockquote>

        <h2 class="vb-section">7. Where things stand: legacy</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Lee has been dead since 1973 and remains a cultural icon and the face of Hong Kong cinema. In 1964 he married Linda Emery, whom he had met in his kung fu class, and left behind the children Brandon and Shannon. His last completed film was &lsquo;Enter the Dragon&rsquo;; &lsquo;The Game of Death&rsquo; was unfinished in his lifetime (released 1978).</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/so3", label:"SO3 – The Cheetah: Subtype Profile"},
        {route:"lebensmusterkompass/so3", label:"Life Pattern Compass: SO3 – Cheetah"},
        {route:"beruehmte-sean-connery", label:"Portrait: Sean Connery (SO3w4)"},
        {route:"beruehmte-leon-goretzka", label:"Portrait: Leon Goretzka (SO3w4)"},
        {route:"beruehmte-sven-platte", label:"Portrait: Sven Platte (SO3w4)"},
        {route:"krankheitsportraets-bruce-lee", label:"Illness Portrait: Bruce Lee (SO3w4) – cerebral edema and death 1973"},
        {route:"beruehmte-steve-mcqueen", label:"Portrait: Steve McQueen (SX6w7) – friend and pallbearer"},
            ])}
    </div>
  `);
}

export function sulliPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-sulli-portrait.jpg" alt="Sulli – portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Sulli</p>
        <p class="krim-portrait-typ">SP3w4 &middot; Self-Preservation Type 3 with a Four wing &middot; Countertype of the Three</p>
        <p class="krim-portrait-subtitle">South Korean singer and actress (Choi Jin-ri), 1994&ndash;2019 &ndash; animal counterpart: raccoon</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The raccoon: a girl who moved to Seoul alone</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>raccoon</strong> feels everything out with its own paws and relies on what it has understood itself. Sulli was born Choi Jin-ri on 29 March 1994 in Busan. In 2004, in fourth grade, she moved to Seoul on her own to attend the MTM Academy, a theatre school. She received her stage name at SM Entertainment; she herself later explained it as ‘pear blossoms in the snow’.</p>
          <p class="vb-intro">At eleven she made her debut in 2005 in the SBS drama ‘Ballad of Seodong’ as the young Princess Seonhwa of Silla. Roles followed in ‘Drama City’, the film ‘Vacation’ (2006) and ‘Punch Lady’ (2007), her first substantial role. Someone who stands on her own feet that early learns to secure herself long before anyone else does it for her.</p>
        </blockquote>

        <h2 class="vb-section">2. The self-preservation Three: security, but not through gloss</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The Enneagram teacher Claudio Naranjo called this subtype ‘Security’ and singled it out as the countertype of the Three: the Three's energy remains, but it seeks less the polished outer effect than what holds. In Sulli this can be linked to her public handling of the idol image, which is carefully cultivated in South Korea. She showed herself unmade-up on social media, reportedly went without a bra on purpose and said she wanted to make ‘people's prejudices disappear’ (‘I wanted people's prejudices to disappear’, according to English Wikipedia).</p>
          <p class="vb-intro">One would expect a Three to optimize the image; Sulli put it at risk. Behind this one can detect the urge to feel safe by no longer playing what others want to see. That remains a reading: the sources call her ‘unconventional’ and say nothing about a subtype.</p>
        </blockquote>

        <h2 class="vb-section">3. The Four wing: individuality, depth, authenticity</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Four wing (w4)</strong> makes the Three more reflective, more individual and more sensitive to what is genuine behind the image. In Sulli one can recognize the side that was not satisfied with the polished role and wanted to show a face of her own, without make-up and without the expected idol image (see section 2). That she stepped away from show business in 2014 because she was exhausted by malicious comments and rumors, including false pregnancy rumors (according to Wikipedia), can be read in the same way: she did not play down the hurt but made it visible. The same individuality shows in the way she responded to abuse in 2019 as host of the JTBC2 show ‘The Night of Hate Comments’: so cheerfully that she was called ‘the nuclear bomb of hate comments’.</p>
          <p class="vb-intro">From the show comes her sentence: ‘I wish people would look at me and think, ‘Well, someone like that exists!’ Accept the difference.’</p>
        </blockquote>

        <h2 class="vb-section">4. The work: child actress, f(x), a voice of her own</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">On 5 September 2009 Sulli debuted with the group f(x) and the single ‘La Cha Ta’. The group had four Korean number-one singles and was the first K-pop act to perform at SXSW. As an actress she won the New Star Award at the 2012 SBS Drama Awards for ‘To the Beautiful You’; for the role she cut 60 centimeters of her hair. ‘The Pirates’ and ‘Fashion King’ followed (both 2014).</p>
          <p class="vb-intro">After the break she officially left f(x) in August 2015 and turned to acting and advertising. In 2017 she played in the neo-noir thriller ‘Real’ opposite Kim Soo-hyun; that year she was the most Googled person in South Korea. In June 2019 her first single album ‘Goblin’ appeared, whose tracks she co-wrote and co-produced according to Wikipedia. She was cast as the lead in the second season of the Netflix series ‘Persona’ when she died.</p>
        </blockquote>

        <h2 class="vb-section">5. Parallels in the same subtype: Norah Jones and Billie Lourd</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">With <a href="#beruehmte-norah-jones">Norah Jones (SP3w4)</a> Sulli shares music as a profession, but Jones deliberately withdrew from the spotlight while Sulli stood in its glare. <a href="#beruehmte-billie-lourd">Billie Lourd (SP3w4)</a>, an actress and the daughter of Carrie Fisher, works her way into her own place role by role and shows how the same constellation finds its own path.</p>
          <p class="vb-intro">That all three women stood in the spotlight even though the subtype actually seeks inconspicuous substance is itself part of the pattern: the raccoon is not always allowed into the role that suits it.</p>
        </blockquote>

        <h2 class="vb-section">6. The end and what followed</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Sulli died in mid-October 2019 (sources give 13 or 14 October) in Seongnam at the age of 25. The police treated it as a suicide and found no signs of foul play. By her own account she had lived with panic disorder and social anxiety since childhood (October 2018), and according to Wikipedia she was suffering from severe depression before her death. Several media linked her death to the cyberbullying she faced; the causes of a suicide are always complex, and a single trigger cannot be named with certainty.</p>
          <p class="vb-intro">A broad debate on hate comments followed in South Korea: there were petitions for tougher penalties and a real-name system (the discussion around a proposal called the ‘Sulli Act’), and the internet company Kakao switched off comments under entertainment news for a year. In 2023 the documentary ‘Dear Jinri’ was released as part of ‘Persona: Sulli’ on Netflix.</p>
        </blockquote>

        <h2 class="vb-section">7. What remains: being different may be visible</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The self-preservation Three with a Four wing carries a great deal as long as she can recognize herself in what she shows. Someone who, like Sulli, is public and at the same time refuses to fulfill the expected image often pays a high price. What would heal this subtype is the experience that support does not first arise through stance but already lies in mere existence. Her sentence ‘Accept the difference’ remains a quiet task for everyone who watches.</p>
          <p class="vb-intro"><strong>Note:</strong> If you are in an emotional crisis or thinking about suicide, help is available around the clock and free of charge. In the US call or text 988; elsewhere see findahelpline.com.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/se3", label:"SP3 – The Raccoon: subtype profile"},
        {route:"beruehmte-norah-jones", label:"Portrait: Norah Jones (SP3w4)"},
        {route:"beruehmte-billie-lourd", label:"Portrait: Billie Lourd (SP3w4)"},
        {route:"lebensmusterkompass", label:"Life Pattern Compass"},
      ])}
    </div>
  `);
}

export function yvesSaintLaurentPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-yves-saint-laurent-portrait.jpg" alt="Yves Saint Laurent – portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Yves Saint Laurent</p>
        <p class="krim-portrait-typ">SX1w2 &middot; Sexual Type 1 with a Two wing</p>
        <p class="krim-portrait-subtitle">French fashion designer, 1936&ndash;2008 &ndash; ‘Le Smoking’, Mondrian dress, Rive Gauche &ndash; animal counterpart: black mamba</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The black mamba: the boy with the miniature theatre</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>black mamba</strong> seems to rest within itself and is directed at the finest detail. Yves Saint Laurent was born on 1 August 1936 in Oran, Algeria, the eldest of three children of French parents. At a strict Catholic school he was bullied because he was seen as unmasculine. He built miniature theatres, designed costumes and at 13 copied out and illustrated books; in 1949 and 1950 he wrote two children's books.</p>
          <p class="vb-intro">In 1953 he won third prize in a young designers' competition in Paris, and first prize in 1954. In 1955 he graduated top of his class from the school of the Parisian couture guild. Michel de Brunhoff introduced him to Christian Dior, who hired him on the spot.</p>
        </blockquote>

        <h2 class="vb-section">2. The sexual One: strictness for the one craft</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Dr. Claudio Naranjo called the sexual One <em>zeal</em>, the countertype of the One: the strictness is directed not at the rules of the community but with great intensity at a single task. In Saint Laurent this can be linked to fashion, to which he devoted himself completely. In 1957 Dior died, and the then 21-year-old became head designer of the house. In 1958 he showed the ‘Trapeze’ line, in 1960 a controversial ‘Beat Look’ collection, his last for Dior.</p>
          <p class="vb-intro">In August 1960, during his military service in the Algerian War, he suffered a breakdown and was admitted to a clinic, where he was treated with electroshock. He himself traced his later mental health problems and addictions to this period. He sued Dior for breach of contract and won. The photo shows thick, black, angular glasses, strong, swept-up wavy hair and a forehead with horizontal lines. The gaze goes seriously and slightly sideways past the camera, the mouth is firmly closed.</p>
        </blockquote>

        <h2 class="vb-section">3. The Two wing: clothes for others and a partnership</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Two wing (w2)</strong> gives the One attentiveness. In Saint Laurent it shows in the question of how clothing serves others. In 1966 he presented ‘Le Smoking’, a tuxedo for women, and opened the first Rive Gauche boutique with prêt-à-porter (ready-to-wear); in 1968 followed the first Rive Gauche shop in the US on Madison Avenue, in 1969 his first men's ready-to-wear collection. He founded the house in 1961 with his partner Pierre Bergé. The romantic relationship ended in 1976, the business partnership remained.</p>
          <p class="vb-intro">In 1966 he travelled to Marrakech for the first time and later said: ‘Everything was black before Marrakech.’ He kept a chihuahua named Hazel and a succession of French bulldogs named Moujik.</p>
        </blockquote>

        <h2 class="vb-section">4. The substance: the cut that showed women differently</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">In 1962 he showed his first collection on Rue Spontini; in 1965 followed the Mondrian collection, in 1966 ‘Le Smoking’. His spring collection of 1971, with references to the 1940s, was highly controversial, and he briefly threatened to end haute couture (handmade made-to-measure fashion). In 1976 followed the ‘Russian Peasant’ collection, in 1978 the ‘Broadway Suit’, credited with popularising padded shoulders. In the 1980s he concentrated on couture. In 1987, after the Black Monday stock market crash, he handed ready-to-wear to assistants; in 1993 the company was sold to Sanofi, and in 2002 he stopped.</p>
          <p class="vb-intro">He received the CFDA International Fashion Award in 1982 and in 1983 became the first living fashion designer to have a solo exhibition at the Metropolitan Museum of Art. In 1985 followed the ‘Oscar de la mode’ (‘Fashion Oscar’), in 1999 the CFDA Lifetime Achievement Award. In 2001 he became Commander and in 2007 Grand Officer of the Legion of Honour. In 2004 he founded a foundation in Paris with Bergé, and in 2017 museums opened in Paris and Marrakech.</p>
        </blockquote>

        <h2 class="vb-section">5. Parallels in the same subtype: Michèle Lamy and Annie Lennox</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro"><a href="#beruehmte-michele-lamy">Michèle Lamy (SX1w2)</a> likewise works in fashion and, like Saint Laurent, lives a very personal style with consistency. <a href="#beruehmte-annie-lennox">Annie Lennox (SX1w2)</a> shows how an unmistakable image and a clear stance can belong together.</p>
        </blockquote>

        <h2 class="vb-section">6. Vulnerability: the burden behind the glamour</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">From the mid-1970s alcohol and drug use increased; at some shows he needed the support of models to walk the runway. In 1973 and 1974 he had a brief affair with Jacques de Bascher, which Bergé ended. Places gave him support: from 1974 he acquired several houses in Morocco, including the Majorelle Garden in 1980, and in 1983 he bought the Château Gabriel near Deauville. These details are historically documented and are not a judgement on his type.</p>
        </blockquote>

        <h2 class="vb-section">7. The end and what remains</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Saint Laurent died on 1 June 2008 at the age of 71 in his home in Paris of brain cancer. A few days earlier he and Bergé had entered a civil partnership (PACS). His ashes were scattered in the Majorelle Garden in Marrakech.</p>
          <p class="vb-intro">For the sexual One with a Two wing the path lies in not confusing strictness towards one's own work with strictness towards oneself, and in attention being possible without achievement. In Saint Laurent this can be linked to the places where he found peace, such as Marrakech.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/sx1", label:"SX1 – The black mamba: subtype profile"},
        {route:"beruehmte-michele-lamy", label:"Portrait: Michèle Lamy (SX1w2)"},
        {route:"beruehmte-annie-lennox", label:"Portrait: Annie Lennox (SX1w2)"},
        {route:"lebensmusterkompass", label:"Life Pattern Compass"},
      ])}
    </div>
  `);
}

export function tomHardyPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-tom-hardy-portrait.jpg" alt="Tom Hardy – portrait" class="krim-portrait-img" loading="lazy" onerror="this.onerror=null;this.src='/assets/portraits/beruehmte-tom-hardy-portrait.jpg'" />
        </div>
        <p class="krim-portrait-name">Tom Hardy</p>
        <p class="krim-portrait-typ">SX6w7 &middot; Sexual Type 6 with Seven-wing</p>
        <p class="krim-portrait-subtitle">British actor, producer and musician, b. 1977 &ndash; Animal correspondence: Wolf</p>
      </div>
      <div class="page-content">
        <h2 class="vb-section">1. The Wolf: the loner from East Sheen who looked for footing in the crowd</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">A <strong>wolf</strong> tests every closeness before surrendering to it, and stays loyal afterwards. Edward Thomas Hardy was born on 15 September 1977 in Hammersmith, London, and grew up as an only child in East Sheen. His father, Edward &lsquo;Chips&rsquo; Hardy, is a novelist and comedy writer, his mother, Anne Hardy, an artist. He attended Reed&rsquo;s School among others and later the Drama Centre London.</p>
          <p class="vb-intro">His youth was hard. Hardy has said publicly that as a young man he drank heavily and used crack; in 2003 he went into rehab. By then he had roles in &lsquo;Band of Brothers&rsquo; and the war film &lsquo;Black Hawk Down&rsquo; (both 2001) behind him. Anyone who numbs fear early instead of naming it has to work out a different way of handling it later; in Hardy it became discipline.</p>
        </blockquote>

        <h2 class="vb-section">2. The sexual Six: the body as the answer to fear</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Dr. Claudio Naranjo described the sexual Six as the countertype of the Six: it answers insecurity with toughness, courage and attack. In Hardy this pattern is visible in his work. In &lsquo;Bronson&rsquo; (2008) he plays the notorious British prisoner Charles Bronson with a built-up body and theatrical violence, in &lsquo;Warrior&rsquo; (2011) a fighter in a mixed-martial-arts tournament, in &lsquo;The Dark Knight Rises&rsquo; (2012) the villain Bane, whose face almost disappears behind a mask so that body and voice have to carry everything.</p>
          <p class="vb-intro">Outside the screen too he seeks direct combat: for years he has trained Brazilian jiu-jitsu, won competitions, including the UMAC Open in 2022, and has held the brown belt since 2026. Anyone who meets fear by exposing himself, one round after another, to an opponent&rsquo;s hold has made it a craft.</p>
        </blockquote>

        <h2 class="vb-section">3. The Seven-wing: play, music and dogs</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Seven-wing (w7)</strong> brings love of play, wordplay and variety into the Six&rsquo;s watchfulness. Hardy performs as a rapper under the name Frankie Pulitzer, recorded a mixtape as early as 1999 that only appeared in 2018, and has worked with the hip-hop group Czarface since 2016; in August 2026 the joint album &lsquo;Czarface Meets Frankie Pulitzer&rsquo; came out. He plays gangsters, kings and aliens with the same pleasure in transformation.</p>
          <p class="vb-intro">His affection for dogs is well known; he publicly mourned his rescue dog Woodstock, who died in June 2017. By his own account he said at New York Comic Con in 2024 that he is autistic. This portrait gives that only as his own statement and draws no further conclusions from it.</p>
        </blockquote>

        <h2 class="vb-section">4. The substance: the actor who builds whole characters with body and voice</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What makes Hardy unmistakable is the ability to build a character from the outside in. In &lsquo;Locke&rsquo; (2013) he carries an entire film alone in a car, with only voice and face. In &lsquo;Legend&rsquo; (2015) he plays both Kray twins, the calculating Reggie and the unpredictable Ronnie, and makes them credible side by side in the same frame. As Alfie Solomons in &lsquo;Peaky Blinders&rsquo; (2014&ndash;2022) he shapes from mumbling and sudden friendliness a gangster boss who becomes dangerous mainly through language. For &lsquo;The Revenant&rsquo; (2015) he received an Oscar nomination for best supporting actor.</p>
          <p class="vb-intro">With &lsquo;Taboo&rsquo; (2017) he created the series together with his father and the writer Steven Knight, co-produced it and played the lead. On &lsquo;Venom&rsquo; (2018) and its sequel he contributed to the story. For his services to drama he was appointed Commander of the Order of the British Empire (CBE) in 2018.</p>
        </blockquote>

        <h2 class="vb-section">5. Parallel in the same subtype: Steve McQueen and Alec Baldwin</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro"><a href="#beruehmte-steve-mcqueen">Steve McQueen (SX6w7)</a> turned a childhood without protection into toughness as a shield and found support in racing and a circle of friends; in Hardy the jiu-jitsu mats and the collaboration with Nolan, Knight and his father take that role. <a href="#beruehmte-alec-baldwin">Alec Baldwin (SX6w7)</a> shares the mix of force and humor that gives the Six with Seven-wing access to big roles.</p>
          <p class="vb-intro">The difference: McQueen stayed distrustful of closeness all his life, while Hardy has opened up in relationships and family. In 2014 he married the actress Charlotte Riley; the two have two sons, and he also has an older son from an earlier relationship.</p>
        </blockquote>

        <h2 class="vb-section">6. Light and shadow of the sexual Six with Seven-wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Bright are loyalty and commitment to the vulnerable. Hardy has been an ambassador of The Prince&rsquo;s Trust (now The King&rsquo;s Trust), which helps young people into work, since 2010, and with his wife a patron of Bowel Cancer UK since 2012. He is also lead ambassador of the REORG Brazilian Jiu-Jitsu Foundation. Someone who knows from within what an abyss feels like can help concretely here.</p>
          <p class="vb-intro">The shadow side of the Six with Seven-wing lies in flight forward: numbing instead of naming fear, tempo instead of standing still. His history of addiction is the most visible form of it; what he made of it is shown by his later path. This portrait records what he has said himself and interprets no further.</p>
        </blockquote>

        <h2 class="vb-section">7. Where things stand: gangsters in London and New York</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Tom Hardy is (as of 3 November 2026) 49 years old. In 2024 &lsquo;Venom: The Last Dance&rsquo; ended the Venom series. In 2025 he appeared in Guy Ritchie&rsquo;s series &lsquo;MobLand&rsquo; (Paramount+) and in the Netflix film &lsquo;Havoc&rsquo;. For the future, among others, a film about the war photographer Don McCullin and a Shackleton film are named; both are so far announcements.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in their depth – defense patterns, passions, and the path to essence.", "Wer du wirklich bist – Band 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and paths to healing from therapeutic practice.", "Die verborgene Dynamik der 27 Subtypen")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 personalities, 27 inner logics &ndash; the handbook for precise self- and other-awareness in the Enneagram.", "Die 27 Persönlichkeiten des Enneagramms")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All famous personalities"},
        {route:"subtype/sx6", label:"SX6 – The Wolf: Subtype Profile"},
        {route:"lebensmusterkompass/sx6", label:"Life Pattern Compass: SX6 – Wolf"},
        {route:"beruehmte-steve-mcqueen", label:"Portrait: Steve McQueen (SX6w7)"},
        {route:"beruehmte-alec-baldwin", label:"Portrait: Alec Baldwin (SX6w7)"},
      ])}
    </div>
  `);
}

export function marisaBurgerPortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-marisa-burger-portrait.jpg" alt="Marisa Burger – Portrait" class="krim-portrait-img" loading="lazy" onerror="this.onerror=null;this.src='/assets/portraits/beruehmte-marisa-burger-portrait.jpg'" />
        </div>
        <p class="krim-portrait-name">Marisa Burger</p>
        <p class="krim-portrait-typ">SX3w2 &middot; Sexual Type 3 with a Two-Wing</p>
        <p class="krim-portrait-subtitle">Actress and audiobook narrator, b. 1973 in Altötting &ndash; Animal correspondence: Peacock</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Peacock from Upper Bavaria: Impact Through Warmth</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>peacock</strong> unfolds its fan because pleasing belongs to its nature. Marisa Burger was born on 10 July 1973 in Altötting. According to her agency, she trained in Munich at the Neue Münchener Schauspielschule (New Munich Drama School) and later continued her studies at the Mozarteum in Salzburg; the years differ between sources and are deliberately not given here.</p>
          <p class="vb-intro">Her early years belonged to the stage: engagements at the Münchner Volkstheater and the Metropol-Theater in Munich, including, according to reports, Thomas Vinterberg&rsquo;s ›Das Fest‹ (›The Celebration‹). Her career thus began in the theatre, not on television, and closeness to the audience remained important to her later on.</p>
        </blockquote>

        <h2 class="vb-section">2. The Sexual Three: Attraction as a Life Theme</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Claudio Naranjo called the sexual Three the subtype of <em>masculinity/femininity</em>: here a person&rsquo;s sense of worth depends strongly on how one comes across as a woman or man, desirable, lovable, admired: it is the subtype that wants to embody the ideal woman or ideal man. The Three&rsquo;s passion, vanity (the need to shine in the mirror of others), has its stage here. Unlike the self-preservation or social Three, this subtype works not primarily on money or rank but on attractiveness.</p>
          <p class="vb-intro">In Burger&rsquo;s case this shows as a mix of friendliness, polish and extroversion: she always appears neat, radiant and warmly exuberant, and wants to please. Frau Stockl, who is friendly to everyone, does everything for others and likes to dress well, is the ideal stage for this. The gaze quality also confirms this typing: Burger has radiant eyes, an openly shining, winning look as is typical of the Three, not the soft, caring, pleading look of the Two. Against a sexual Six speaks that pleasing and impact are in the foreground, not defence against fear through strength. It fits that in interviews she herself speaks of early insecurity about appearance and recognition: according to media reports she suffered from anorexia in her youth and processed it in her book ›Vergiss nie, wie dein Herz am Anfang war‹ (›Never Forget How Your Heart Was at the Beginning‹). For the sexual Three, the ideal body image is an especially sensitive field.</p>
        </blockquote>

        <h2 class="vb-section">3. The Two-Wing: The Good Soul</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Two-wing (w2)</strong> makes the Three warmer, more relationship-oriented and less coolly goal-driven. It wants not only to be admired but to be needed and liked. That shows in the role for which Burger became known: from 2002 she played the secretary Miriam Stockl in the ZDF series ›Die Rosenheim-Cops‹ (›The Rosenheim Cops‹), the good, talkative, always attentive soul of the police station who picks up everything and has something kind to say to everyone. The character lives from cordiality, not from toughness.</p>
        </blockquote>

        <h2 class="vb-section">4. The Substance: A Supporting Character Who Became a Cult Figure</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What distinguishes Burger is the instinct for keeping a supporting role alive over almost a quarter of a century. Frau Stockl is no investigator but the woman at the edge of the plot, and yet she became one of the series&rsquo; best-loved characters. This succeeds through timing, Bavarian warmth and the art of showing a whole attitude in small scenes, a glance, a sentence, a remark on the side. Added to this is her work as an audiobook narrator: here the voice alone, without costume and camera, carries warmth and atmosphere.</p>
          <p class="vb-intro">After years in the same role this is also a craft achievement: keeping a character fresh over so long a time without letting it become routine is not given to everyone.</p>
          <p class="vb-intro">In 2017, together with her series colleagues <a href="javascript:void(0)" data-route="beruehmte-alexander-duda">Alexander Duda</a> and <a href="javascript:void(0)" data-route="beruehmte-max-mueller">Max Müller</a>, she received the Bavarian State Medal for Internal Security (›Stern der Sicherheit‹, ›Star of Security‹).</p>
        </blockquote>

        <h2 class="vb-section">5. The Farewell: Courage to Change Roles</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Burger left the series after almost a quarter of a century. According to media reports, the farewell episode airs on 24 November 2026 on ZDF; the character leaves the series alive. On the last day of shooting, she told the newspaper Abendzeitung, tears were shed. For a sexual Three with a Two-wing, such a step is remarkable: giving up a beloved role means exchanging the secure affection of a large audience for the unknown. She returns to the stage and, since 27 February 2026, has been appearing in places including Hamburg and Berlin in ›Kleine Verbrechen unter Liebenden‹ (›Small Crimes Among Lovers‹).</p>
        </blockquote>

        <h2 class="vb-section">6. Light and Shadow of the Sexual Three with a Two-Wing</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The light lies in the cordiality and in an openness that also shows what is difficult, such as the book about anorexia, with which she wanted to encourage others affected. The shadow lies in the Three&rsquo;s vanity: tying one&rsquo;s own worth too strongly to the audience&rsquo;s affection and overriding one&rsquo;s own limits for it.</p>
        </blockquote>

        <h2 class="vb-section">7. Parallels in the Same Subtype: Christina Plate and Iris Berben</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro"><a href="javascript:void(0)" data-route="beruehmte-christina-plate">Christina Plate</a> (SX3w2) stands particularly close: she too has been a familiar face of German television series for decades, turning presence into a profession. <a href="javascript:void(0)" data-route="beruehmte-iris-berben">Iris Berben</a> (SX3w2) shows the same attraction in a different form: as a grande dame who consciously redefines her impact with age.</p>
        </blockquote>

        <h2 class="vb-section">8. Status in November 2026</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Burger has been married for the second time since 2015 and is working in the theatre again. The ensemble also includes <a href="javascript:void(0)" data-route="beruehmte-igor-jeftic">Igor Jeftić</a> as Chief Inspector Sven Hansen. Burger is a sexual Three with a Two-wing (SX3w2), as her life story and public presence show in the Enneagram profiling system of David L. Rathmer. Training dates differ between sources and are therefore deliberately left open.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in depth – protective patterns, passions, and the path to essence.", "Who You Really Are – Volume 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and healing paths from therapeutic practice.", "The Hidden Dynamics of the 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared – how the subtypes of the same type differ from one another.", "The 27 Personalities of the Enneagram")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/sx3", label:"SX3 – The Peacock: Subtype Profile"},
        {route:"lebensmusterkompass/sx3", label:"Life Pattern Compass: SX3 – Peacock"},
        {route:"beruehmte-christina-plate", label:"Portrait: Christina Plate (SX3w2)"},
        {route:"beruehmte-iris-berben", label:"Portrait: Iris Berben (SX3w2)"},
        {route:"beruehmte-alexander-duda", label:"Portrait: Alexander Duda (SE2w1)"},
        {route:"beruehmte-max-mueller", label:"Portrait: Max Müller (SE6w7)"},
        {route:"beruehmte-igor-jeftic", label:"Portrait: Igor Jeftić (SO1w2)"},
        {route:"beruehmte-axel-prahl", label:"Portrait: Axel Prahl (SP9w8) – Detective Thiel in the Münster Tatort"},
      ])}
    </div>
  `);
}

export function markWaschkePortraitPage() {
  return shell(`
    <div class="page-container">
      ${pageHeader("Famous Personalities")}
      <div id="js-back-target" data-route="beruehmte-persoenlichkeiten" style="display:none;"></div>
      <div class="krim-portrait-wrap">
        <div class="krim-portrait-frame">
          <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/portraits/beruehmte-mark-waschke-portrait.jpg" alt="Mark Waschke – Portrait" class="krim-portrait-img" loading="lazy" />
        </div>
        <p class="krim-portrait-name">Mark Waschke</p>
        <p class="krim-portrait-typ">SO1w2 &middot; Social Type 1 with a Two-Wing</p>
        <p class="krim-portrait-subtitle">Actor, b. 1972 in Wattenscheid &ndash; Animal correspondence: Goose</p>
      </div>
      <div class="page-content">

        <h2 class="vb-section">1. The Goose: Keeping Watch for the Whole</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>goose</strong> keeps watch for the community and raises the alarm when something falls out of order. Mark Waschke was born on 10 March 1972 in Wattenscheid, today a district of Bochum. According to biographies he first acted in the local children&rsquo;s theater and later in an amateur group. In 1991 he moved to Berlin and began studying philosophy, which he abandoned for acting.</p>
          <p class="vb-intro">He trained at the Ernst Busch Academy of Dramatic Arts in Berlin and belonged to the ensemble of the Berlin Schaubühne from 1999 to 2008, where he still appears on stage. A broad audience knows him as Detective Robert Karow in the Berlin &lsquo;Tatort&rsquo;, a role he has played since 2015, first alongside Meret Becker, later with Corinna Harfouch.</p>
        </blockquote>

        <h2 class="vb-section">2. The Social One: the Standard for the Community</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">Claudio Naranjo named the social One &lsquo;non-adaptability&rsquo;, meaning loyalty to one&rsquo;s own standard even against the current of the group. The social One asks not only what is right but what should apply to everyone. This attitude can be recognized in Waschke&rsquo;s Karow, an investigator who measures rules and people by his own strict standard and shows little concern for being liked. When the character launched in 2015, the FAZ described him as arrogant and hard to approach.</p>
          <p class="vb-intro">Waschke&rsquo;s own approach to the role also fits this pattern: as he said in an interview with web.de, he thought very carefully about whether to accept it more than ten years ago, because in Germany one is afterwards seen mainly as the &lsquo;Tatort&rsquo; detective. This is the thoroughness of the One, who decides only after careful examination.</p>
        </blockquote>

        <h2 class="vb-section">3. The Two-Wing: Warmth in the Ensemble</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The <strong>Two-wing (w2)</strong> softens the One&rsquo;s strictness through attention to the other person. In Waschke this shows in ensemble work, on stage as in the duo of the Berlin &lsquo;Tatort&rsquo;. About Meret Becker&rsquo;s departure he said in the same interview that he regretted it very much but could understand it, because for her an era had ended. This sentence combines attachment with respect for the other&rsquo;s decision, as is typical for a One with a Two-wing.</p>
        </blockquote>

        <h2 class="vb-section">4. The Work: Schaubühne, Film, &lsquo;Tatort&rsquo;</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">For his lead role in Juraj Herz&rsquo;s drama &lsquo;Habermann&rsquo; (2010), Waschke won the Bavarian Film Award for best actor. Alongside it stand TV films and cinema productions, including &lsquo;Tatort&rsquo; episodes even before Karow, and his work at the Schaubühne, from &lsquo;Unter Eis&rsquo; (2004) to &lsquo;Die Affen&rsquo; (2020). Since 2010 he has also voiced the investigator Nadir Taraki in &lsquo;Radio Tatort&rsquo;. The Stuttgarter Zeitung calls identity a core theme of his work, in the role of Karow as in his private life.</p>
        </blockquote>

        <h2 class="vb-section">5. Anger as Strength: the Passion of the One</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">The passion of the One is <strong>anger</strong>, often suppressed and disguised as a demand on oneself and others. Waschke handles it unusually openly: in January 2023, according to t-online, he said he experiences even anger as something positive and that feelings cannot be switched off. This corresponds to the One&rsquo;s path of healing, not to suppress anger but to perceive it as energy that then no longer needs to be directed against others.</p>
        </blockquote>

        <h2 class="vb-section">6. Parallels in the Same Subtype: Michael Fassbender and Igor Jeftić</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro"><a href="javascript:void(0)" data-route="beruehmte-michael-fassbender">Michael Fassbender (SO1w2)</a> shares subtype and wing, an actor who builds his roles with great precision and discipline. <a href="javascript:void(0)" data-route="beruehmte-igor-jeftic">Igor Jeftić (SO1w2)</a> shares, as a television actor, the same pattern of reliable work guided by an inner standard. In Waschke the stage is added, where the goose&rsquo;s watchfulness is translated into acting.</p>
        </blockquote>

        <h2 class="vb-section">7. What Remains: an Actor with a Standard</h2>
        <blockquote class="vb-blockquote">
          <p class="vb-intro">What remains is an actor who holds his standard between theater and television and carries an uncomfortable character in a popular series. The typing is based on the life story and on the Enneagram profiling system of David L. Rathmer, not on knowledge of his inner life.</p>
        </blockquote>

      </div>
      ${bookTip("wer-du-wirklich-bist-band-1", "The nine types in depth – protective patterns, passions, and the path to essence.", "Who You Really Are – Volume 1")}
      ${bookTip("die-verborgene-dynamik-der-27-subtypen", "27 subtypes: passions, protective strategies, and healing paths from therapeutic practice.", "The Hidden Dynamics of the 27 Subtypes")}
      ${bookTip("die-27-persoenlichkeiten-des-enneagramms", "27 character profiles compared – how the subtypes of the same type differ from one another.", "The 27 Personalities of the Enneagram")}
      ${relatedLinks([
        {route:"beruehmte-persoenlichkeiten", label:"All Famous Personalities"},
        {route:"subtype/so1", label:"SO1 – The Goose: Subtype Profile"},
        {route:"beruehmte-michael-fassbender", label:"Portrait: Michael Fassbender (SO1w2)"},
        {route:"beruehmte-igor-jeftic", label:"Portrait: Igor Jeftić (SO1w2)"},
        {route:"lebensmusterkompass", label:"Life Pattern Compass"},
      ])}
    </div>
  `);
}
