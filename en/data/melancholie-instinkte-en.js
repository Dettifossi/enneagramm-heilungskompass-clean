const { shell, pageHeader, relatedLinks } = window.__kh;

export function melancholieInstinktePage() {
  return shell(`
    ${pageHeader("wissen")}
    <section class="narrow">
      <button class="ghost-link" data-route="wissen" style="margin-bottom:1rem;">← Back to Knowledge</button>
      <p class="eyebrow">Knowledge · Subtypes</p>
      <h1 class="h1--tip">Where Heaviness Lives: Melancholy and the Three Instincts</h1>
      <p class="lead-small">When people think of sadness in the Enneagram, many think of type Four first. A look at the instincts shows that melancholy also depends on what a person mainly watches: their own safety, the whole, or one other person.</p>

      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;background:rgba(180,120,0,0.07);border-left:3px solid var(--gold);padding:1rem 1.2rem;border-radius:8px;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Important note</h2>
        <p class="vb-intro" style="margin-bottom:0;">These thoughts are an interpretation for self-observation, not a diagnosis and not a research finding. Anyone can become deeply sad, whatever their type or subtype. If low mood persists, please seek medical or psychotherapeutic help. In a crisis, contact a local crisis line or the emergency services.</p>
      </div>

      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Self-preservation: heaviness that keeps busy</h2>
        <p class="vb-intro">Someone led by the self-preservation instinct (SP) looks first at what is close: body, sleep, food, money, home and the rhythm of the day. This gives support. When something hurts, the next task is still waiting, and while doing it a person stops brooding for a while.</p>
        <p class="vb-intro" style="margin-top:.8rem;">That is also where the quiet side of this melancholy lies. It says little. It shows itself in a tired body, in shallow sleep, in worry about supplies and the bank account, or in someone who keeps functioning and no longer allows themselves anything. Others often notice late, and sometimes the person does too.</p>
        <p class="vb-intro" style="margin-top:.8rem;">SP people certainly know despair, above all when withdrawal turns into cold isolation. Relief often begins where someone lets the feeling speak alongside the necessary things: one sentence to a trusted person that is not about appointments.</p>
      </div>

      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Social: the price of the wide view</h2>
        <p class="vb-intro">There is a melancholy in the Enneagram that does not complain loudly but lies over everything like a fine mist: a quiet, basic heaviness that is often not where one looks for it. Listen closely and you notice that the heaviest, most stubborn wistfulness not rarely lives in the social subtypes.</p>
        <p class="vb-intro" style="margin-top:.8rem;">Claudio Naranjo described the 27 subtypes and so opened our eyes to how differently the same type lives, depending on which instinct leads. The social dimension turns to the web of status, belonging, culture and unspoken morals. It sharpens the mind and easily overstretches and intellectualises it.</p>
        <p class="vb-intro" style="margin-top:.8rem;">Whoever keeps scanning the big picture, picks up undertones in groups, measures ideals against reality and keeps historical ruptures in mind, builds without meaning to a huge screen for pain. The social subtype thinks in terms of 'we', and exactly this makes them so vulnerable.</p>
        <p class="vb-intro" style="margin-top:.8rem;">They carry their own disappointments and also what others leave unsaid, the failure of communities, the fading of what once seemed possible. Whoever reflects so much finds an echo of their own in every crack of the world. The mind becomes a seismograph that registers the faintest tremor, and sometimes it mistakes responsibility for the whole with personal guilt.</p>
        <p class="vb-intro" style="margin-top:.8rem;">Follow this thread to its end and the heaviness does not only turn into exhaustion: it also holds a hidden greatness. It is the price of a wakefulness that does not look away, of a conscience that is not content with cheap answers, and of a tenderness towards what passes. It can often breathe again only when the enormous 'we' shrinks for a moment to a human scale: an honest conversation, the ground under one's feet, and the permission not to answer for the whole universe.</p>
      </div>

      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Sexual: heaviness that strikes like lightning</h2>
        <p class="vb-intro">The sexual instinct, also called the one-to-one instinct, turns attention to the other person: attraction, friction, closeness and the spark in the room. It means more than eroticism. It is a search for intensity.</p>
        <p class="vb-intro" style="margin-top:.8rem;">The sadness of these people usually has a face and a name. It flares up at a rejection, at a relationship gone cold, at someone who does not answer as hoped. Then it burns as a longing to merge, or tips into anger, jealousy and defiance, so that nobody suspects the grief underneath.</p>
        <p class="vb-intro" style="margin-top:.8rem;">It can be fierce and change quickly. Calm is more likely when the longing does not hang on one person alone and aliveness finds other places too: work, a creation, movement, music.</p>
      </div>

      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">What the three share</h2>
        <p class="vb-intro">In all three cases the melancholy guards something precious: for SP people a safe life, for social subtypes belonging and the common good, for sexual subtypes a living connection. Where it seems threatened or has been lost, things grow heavy.</p>
        <p class="vb-intro" style="margin-top:.8rem;">This leads to a simple question for self-observation: what am I actually grieving, and where do I look for support? Often what helps is what the leading instinct overlooks: conversation for the SP person, one's own body and the next small step for the social one, a calm everyday life for the sexual one.</p>
      </div>

      ${relatedLinks([
        {route:"wissen", label:"Back to Knowledge"},
        {route:"bedeutung-27-subtypen", label:"Meaning of the 27 Subtypes"},
        {route:"enneagramm-instinkt", label:"Enneagram and Instinct"}
      ])}
    </section>
  `);
}
