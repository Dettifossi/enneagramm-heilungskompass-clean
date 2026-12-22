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
    titel: "Type 1: Anger and the wound of imperfection",
    mittel: "Platinum metallicum",
    wunde: "Behind the One’s moral anger and resentment there often lies the deep experience of not being “right” or not “good enough”. Or the One finds a world in which what is noble and pure is distorted again and again.",
    bild: "In its most acute form, Platinum places itself above the world, cool and untouchable. Inner distance and a cutting sense of loftiness appear as soon as vulnerability or inadequacy threaten.",
    sp: "Here the theme shows strongly through worry and precise self-control. Order, cleanliness and correctness in one’s own sphere of life are meant to avoid mistakes and points of attack. When it tips over under pressure, a dogged, unyielding severity arises towards oneself and those closest. The cool superiority often stays hidden behind tense worry.",
    so: "In the social channel the Platinum pattern emerges particularly openly: as an unapproachable intellectual or moral superiority over grievances, customs or the “imperfect” majority. The resentment is aimed at whatever appears faulty, superficial or inferior in a group or in society.",
    sx: "In the sexual subtype the dynamic grows hotter and more demanding. The claim to purity, rightness and perfection is directed at the close relationship and the partner. If the other person disappoints the inner standard, resentment can turn into sharp devaluation or rejection. In this way the One preserves its inner untouchability.",
    frage: "Where is severity meant to protect against the feeling of not being good enough oneself?"
  },
  {
    titel: "Type 2: Pride and the wound of abandonment",
    mittel: "Hyoscyamus niger",
    wunde: "The Two’s pride often rests on giving, helping and fulfilling other people’s wishes. Beneath it there is frequently the primal fear of not being loved, not being seen or being left behind when there is nothing to give in return or no appreciation.",
    bild: "When the proud facade breaks under strong pressure, Hyoscyamus lays bare the unprotected neediness: jealousy, panic about loss, mistrust and an urgent, sometimes boundary-crossing struggle for affection.",
    sp: "At first there is a soft attitude directed at protection and provision, which secures support through care and adaptation. If closeness and safety begin to waver, the fear of loss can turn into a clinging, touchy or wounded holding on to familiar affection.",
    so: "Here much revolves around visibility, influence, generosity and the need to be indispensable and valued among others. If this position is overlooked or questioned, the Hyoscyamus tension shows as wounded pride, jealousy of rivals or exaggerated courting of attention.",
    sx: "The pattern condenses onto the relationship between two people and onto attraction. The courting of exclusive closeness is passionate and often dramatic. When rejection or the loss of the special position threatens, jealousy, possessiveness and impulsive, boundary-crossing reactions can break through with particular force.",
    frage: "What happens when the giving is not returned?"
  },
  {
    titel: "Type 3: Vanity and the wound of insignificance",
    mittel: "Tarentula hispanica",
    wunde: "In the Enneagram, vanity means identifying with the outer image, the role and the effect one has. Beneath it there is often the fear of being worthless or invisible without performance, success or visibility.",
    bild: "Tarentula mirrors a restless, unsettled drivenness: a feverish need to keep moving and a flight from inner emptiness and standstill.",
    sp: "Here it shows less as loud self-presentation. The Three is tirelessly capable, works efficiently and ticks off tasks in order to secure safety and the ability to function. Under strong pressure it can hardly bear breaks, and its own worth stays tied to constant doing.",
    so: "The restless acceleration shows clearly in the striving for prestige, status, recognition and success in society. The Tarentula pattern appears as a driven need to keep up and stay ahead. The feeling of losing connection or visibility triggers deep unrest.",
    sx: "The dynamic is directed at radiance, attractiveness, charisma and the resonance in the other’s eyes. At its most acute, an agitated, sometimes restless adaptation arises to whatever fascinates and excites, so as not to lose effect and attraction.",
    frage: "What becomes noticeable when there is nothing left to achieve?"
  },
  {
    titel: "Type 4: Envy and the wound of loss",
    mittel: "Ignatia amara",
    wunde: "The Four’s envy is rooted in the painful feeling that a natural fullness or belonging falls to others, while in one’s own experience something essential is missing or has been lost. Estrangement grows out of this.",
    bild: "Ignatia meets the deep, often silent pain of the soul over disappointment and loss, the break between inner ideal and outer reality, and sudden swings between longing, grief and defence.",
    sp: "The wound often shows as a stoic, tenacious self-sufficiency: lack or pain is endured in silence, without complaining to others. Under heavy strain Ignatia appears as an inner heaviness, silent sorrow and a deep holding on to what seems unattainable or lost.",
    so: "The painful sensitivity comes out in comparison with the group, often coloured by shame, by the feeling of being different or not enough, and by quiet sadness. The pain of not belonging is deeply internalised and often experienced as a sign of special depth.",
    sx: "Here the theme becomes more dramatic, more direct and richer in conflict. The longing for complete merging and the painful disappointment lie close together. At its most acute, strong mood swings, reproach or the struggle to be truly and unconditionally seen appear.",
    frage: "What seems to be missing, and since when?"
  },
  {
    titel: "Type 5: Avarice and the wound of being overwhelmed",
    mittel: "Stramonium",
    wunde: "The Five’s avarice concerns time, energy, feeling and inner reserves of strength. Behind it there is often the experience that closeness, demands or an unpredictable world can overtax or overwhelm one’s own self.",
    bild: "Stramonium makes visible the deep, archaic fear of darkness, of being alone and unprotected in a world experienced as threatening or chaotic, when distance no longer protects.",
    sp: "The theme shows most directly in withdrawal into one’s own protected space, in the sparing use of energy and in clear boundaries against outside demands. If this protective wall is breached, the fear of being flooded and defenceless emerges with particular strength.",
    so: "The social Five protects itself more through observation, reserve and intellectual or professional distance from the expectations of the group. If this inner order begins to waver, a deep uncertainty shows: how to hold one’s own in a bewildering social world without losing oneself.",
    sx: "The Five wishes for intense, at the same time very sensitive and limited closeness to one chosen person. The Stramonium dynamic expresses itself in the tension between the longing for a safe space full of light and trust and the fear of being taken over or overwhelmed in a close bond.",
    frage: "What becomes too much, and where does the withdrawal go then?"
  },
  {
    titel: "Type 6: Fear and the wound of losing one’s hold",
    mittel: "Opium",
    wunde: "The Six’s fear is fed by the search for orientation, reliability and support. The underlying trauma is often connected with sudden insecurity, shaken trust, betrayal or the feeling of standing alone.",
    bild: "When an overwhelming fright or shock overruns the inner vigilance, Opium describes the switch into rigidity, numbness and protective disconnection.",
    sp: "In the foreground is the search for warmth, protection, reliable bonds and tangible safety. If this security suddenly falls away or a threat escalates, Opium can come forward as shock-like rigidity and inner numbness, so that the pain does not have to be felt fully.",
    so: "The social Six orients itself strongly by rules, duties, loyalty to the group and clear points of reference in order to tame uncertainty. After a deep breach of trust or when overtaxed by contradictory demands, it can tip into a mechanical, as if numbed, carrying on.",
    sx: "The fear often appears in reverse, testing and challenging, in order to meet insecurity with strength and confrontation. When this defence too reaches its limit, Opium forms the deep opposite pole: sudden paralysis or inner shutdown.",
    frage: "What does this person hold on to, and what happens when that support breaks away?"
  },
  {
    titel: "Type 7: Gluttony and the wound of confinement",
    mittel: "Belladonna",
    wunde: "Gluttony here means the insatiable search for new stimuli, possibilities and experiences. Beneath it there is often a shrinking from narrowness, commitment, pain or inner emptiness.",
    bild: "At its most acute, Belladonna shows a heated, unchecked escalation: strong inner excitement and overdrive, in which impulses flare up violently and every limit is experienced as too tight.",
    sp: "The theme expresses itself through the hunger for enjoyment, good food in abundance, mobility and practical advantages, in order to keep narrowness or lack at a distance. In extreme phases this can become a restless, overheated grabbing at stimuli as soon as routines are felt as shackles.",
    so: "The social Seven often combines its openness and wealth of ideas with community, idealism or the wish to inspire others and take them along. If rigid rules or disappointments make the space too narrow, impatience and a heated revolt against the limitation can show.",
    sx: "The Belladonna intensity shows openly as glowing enthusiasm, fascination and forward drive. Limits and stubborn realities are quickly leapt over as long as the rush of the new possibility carries, until disillusionment or exhaustion suddenly sets in.",
    frage: "What is not to be felt while the next thing is already beckoning?"
  },
  {
    titel: "Type 8: Lust and the wound of powerlessness",
    mittel: "Veratrum album",
    wunde: "Lust, also called excess, means the pressing surplus of intensity, strength and directness. Beneath it there are often injuries to one’s self-determination, powerlessness, violated boundaries or the experience of having been at someone’s mercy.",
    bild: "Veratrum album mirrors the crisis of power, rank and control, especially where a strong claim to strength, leadership or standing meets sudden loss, exhaustion or humiliation.",
    sp: "The strength is directed at material independence, self-reliance and the defence of one’s own territory. If the ability to act or the material basis is threatened, the Veratrum dynamic can come forward as a deep shock and a desperate struggle for control.",
    so: "The social Eight often shows itself as a protecting, leading or loyal force among its own people. If it experiences betrayal there, being stripped of power or the loss of influence and rank, the Veratrum resonance becomes especially clear: the familiar role of leader and protector collapses painfully.",
    sx: "The dynamic expresses itself in uncompromising directness, passion and the wish for full presence and influence in close contact. When powerlessness, rejection or loss of control threaten in the relationship, the tension strikes through sharply and deeply.",
    frage: "When did strength become necessary in order not to be at someone’s mercy?"
  },
  {
    titel: "Type 9: Sloth and the wound of not counting",
    mittel: "Cannabis indica",
    wunde: "The Nine’s sloth is a forgetting of oneself in the soul: it puts its own impulse aside in order to keep the peace. Behind this there is often the experience that one’s own needs carried little weight or that conflict was experienced as separating.",
    bild: "On the level of deep loss of boundaries, Cannabis indica shows how limits, the sense of time and the contour of one’s own self become blurred, up to far-reaching self-dissolution or rapture.",
    sp: "Often it is cosy routines, food, rest or familiar procedures that gently dampen one’s own impulse and avoid inner friction. In an extreme form this can become a sluggish, as if numbed, heaviness in which one’s own desire can hardly be felt any more.",
    so: "The social Nine often shows itself through belonging, joining in, harmonious fitting in and tireless activity for the community. Behind this busyness the Cannabis-like self-forgetting may lie: a silent losing of oneself in the expectations and movements of the group.",
    sx: "In the foreground is the longing for deep connection and merging. At its most acute, the boundary between one’s own self and the partner can flow away so far that one’s own wishes, anger or separateness are hardly perceived as one’s own.",
    frage: "Where has one’s own wish been lost in going along?"
  }
];

const typAbschnitt = (t, i) => abschnitt(t.titel, `
        <p class="vb-intro" style="margin-bottom:.8rem;"><strong>Remedy picture: ${t.mittel}</strong></p>
        ${p(`<strong>Passion and core wound.</strong> ${t.wunde}`)}
        ${p(`<strong>When compensation no longer holds.</strong> ${t.bild}`)}
        <h3 style="${H3}">Self-preservation (SP${i + 1})</h3>
        ${p(t.sp)}
        <h3 style="${H3}">Social (SO${i + 1})</h3>
        ${p(t.so)}
        <h3 style="${H3}">Sexual (SX${i + 1})</h3>
        ${p(t.sx)}
        <p class="vb-intro" style="margin-bottom:0;font-style:italic;">A quiet question for case work: ${t.frage}</p>`);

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
      <button class="ghost-link" data-route="praxistipps-heilpraktiker" style="margin-bottom:1rem;">← Back to practice tips</button>
      <p class="eyebrow">Tools · Practice tips from a naturopath</p>
      <h1 class="h1--tip">Deep Passion, Primal Trauma and Decompensated Resonance: A Homeopathic-Enneagram Synthesis for Types 1 to 9 in the Mirror of the Instinctual Variants (SP, SO, SX)</h1>
      <p class="lead-small">Many Enneagram correlations start from visible behaviour, defence strategies or conscious motives. This tip looks one layer deeper: at the passion of the Enneagram type, at the wound beneath it and at nine homeopathic remedy pictures that come into resonance when a person is deeply shaken.</p>

      <div class="psycho-img-wrap" style="margin-top:1rem;">
        <img src="../assets/schaubilder/tiefe-leidenschaft-resonanz/tiefe-leidenschaft-resonanz.jpg" alt="Nine standing stones in a half circle on a mountain meadow in the morning light, a small pond in front of them. On a flat rock lie a brown bottle, a pestle and a pale stone." class="psycho-img" loading="lazy" />
      </div>

      ${abschnitt("Important note", `<p class="vb-intro" style="margin-bottom:0;">This tip belongs to case work. It is not a guide to self-treatment and does not replace medical, psychotherapeutic or naturopathic treatment. Please do not take the remedies named here on your own. Which remedy is suitable is decided by the individual person, not by the Enneagram type alone.</p>`, GOLD)}

      ${abschnitt("Passion, primal trauma and remedy picture", `
        ${p("A correlation falls short when it pins a person to a fixed role or an outward feature. In the Enneagram the <strong>passion</strong> is the unconscious, pressing state of tension out of which defence and adaptation are organised.")}
        ${p("Beneath it there often lies a <strong>primal trauma</strong>, an existential core wound: an early or deeply laid experience of powerlessness, separation, shame, abandonment, confinement or loss of control. Against this the personality builds its system of protection.")}
        <p class="vb-intro" style="margin-bottom:0;">In homeopathy the meaning of a <strong>remedy picture</strong> often shows when the usual compensations no longer hold. When a person enters an acute crisis or is flooded, when their order collapses (they <strong>decompensate</strong>), patterns come forward that remain hidden or contained in everyday life.</p>`)}

      ${abschnitt("The three instinctual channels", `
        ${p("How the deep dynamic shows itself depends on the instinctual channel through which it runs.")}
        <ul class="vb-intro" style="margin:0;padding-left:1.2rem;">
          <li style="margin-bottom:.5rem;"><strong>Self-preservation (SP):</strong> physical integrity, supplies, withdrawal, safety, habits and the protection of one’s own space.</li>
          <li style="margin-bottom:.5rem;"><strong>Social (SO):</strong> belonging, rank, visibility, moral or cultural placement, recognition and roles in the community.</li>
          <li><strong>Sexual (SX):</strong> immediate resonance, intensity, attraction, crossing of boundaries or merging. It reacts especially strongly to closeness, friction and the loss of intensity.</li>
        </ul>`)}

      ${TYPEN.map(typAbschnitt).join("")}

      ${abschnitt("What the instinctual variants make visible", `
        ${p("On the level of passion and primal trauma, a homeopathic resonance picture touches a shared core. It takes on its concrete form in life only through the instinctual channel.")}
        ${p("<strong>SP</strong> anchors the theme in protection, supplies, habits and the question of whether one remains safe and unharmed: from the precise worry of SP1 through the withdrawal of SP5 and the shock rigidity of SP6 to the cosy dampening of SP9.")}
        ${p("<strong>SO</strong> moves the focal point to status, belonging, placement and visibility: from the lofty distance of SO1 through the restless status drive of SO3 and the silent grief of SO4 to the crisis of power and rank of SO8.")}
        <p class="vb-intro" style="margin-bottom:0;"><strong>SX</strong> sharpens the dynamic into attraction, crossing of boundaries and merging: from the jealous closeness of SX2 through the glowing intensity of SX7 to the boundary-dissolving merging of SX9.</p>`)}

      ${abschnitt("For case work", `
        ${p("The model connects the depth of the Enneagram (passion, core wound, instinctual variant) with what the homeopathic materia medica describes about exceptional states and reactions. It is meant as a frame of orientation, not as a scheme. According to the principle of similars in homeopathy, the simile, what counts is the similarity between the remedy picture and the individual person.")}
        <ul class="vb-intro" style="margin:0;padding-left:1.2rem;">
          <li style="margin-bottom:.5rem;">First listen: what holds in everyday life, and what no longer holds right now?</li>
          <li style="margin-bottom:.5rem;">Then look at passion and core wound without fixing the person to a type too quickly.</li>
          <li style="margin-bottom:.5rem;">Note the instinctual channel: SP, SO or SX.</li>
          <li>Only then examine the remedy picture against the whole individual picture.</li>
        </ul>`, GOLD)}

      <div style="margin-top:2rem;">
        ${klapp("Further reading by Detlef Rathmer", `
            ${bookTip("enneagramm-homoeopathie-band-1", "The foundation of Enneagram homeopathy – how personality type and remedy selection are connected.", "Enneagramm-Homöopathie – Band 1")}
            <div style="margin-top:.8rem;">${bookTip("enneagramm-homoeopathie-band-2", "Deepening and expansion: the 27 subtypes and their homeopathic remedies.", "Enneagramm-Homöopathie – Band 2")}</div>
            <div style="margin-top:.8rem;">${bookTip("leidenschaft-und-heilung", "27 subtypes – passions, virtues and paths of healing from therapeutic practice.", "Leidenschaft und Heilung")}</div>`)}
      </div>

      <div style="margin-top:1rem;">
        ${klapp("Matching apps by Detlef Rathmer", `
            ${app("enneagram-repertory", "Rathmer’s Enneagram Homeopathy Repertory", "Repertorisation software for Enneagram homeopathy.")}
            ${app("understanding-healing-app", "Understanding Healing", "Paths to healing, type by type.")}`)}
      </div>

      ${relatedLinks([
        {route:"praxistipps-heilpraktiker", label:"All practice tips"},
        {route:"praxistipps-heilpraktiker/zwei-wege-ego-selbsterkenntnis", label:"Two Paths with the Enneagram"},
        {route:"praxistipps-heilpraktiker/tugenden-alchemistischer-weg", label:"The Virtues of the Enneagram"},
      ])}
    </section>
  `);
}
