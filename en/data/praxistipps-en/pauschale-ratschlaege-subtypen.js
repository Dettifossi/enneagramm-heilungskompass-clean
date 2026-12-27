const { shell, pageHeader, relatedLinks, bookTip } = window.__kh;

export function pauschaleRatschlaegePage() {
  return shell(`
    ${pageHeader("praxistipps-heilpraktiker")}
    <section class="narrow">
      <button class="ghost-link" data-route="praxistipps-heilpraktiker" style="margin-bottom:1rem;">← Back to practical tips</button>
      <p class="eyebrow">Tools · Practical tips from the Heilpraktiker</p>
      <h1 class="h1--tip">Why Blanket Advice Often Fails: Intensified Type, Normal Type and Countertype</h1>
      <p class="lead-small">Advice that helps one person can lead the next one deeper into their pattern, even when both share the same Enneagram type. An overview of all nine types and their 27 subtypes.</p>
      <div class="psycho-img-wrap" style="margin-top:1rem;"><img src="../assets/praxistipps/pauschale-ratschlaege-subtypen-2.jpg" alt="Many people walking, sitting and talking in the morning sun on a stone square with a circle and star pattern" style="width:100%;border-radius:12px;" /></div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;background:rgba(180,120,0,0.07);border-left:3px solid var(--gold);padding:1rem 1.2rem;border-radius:8px;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Important note</h2>
        <p class="vb-intro" style="margin-bottom:0;">These descriptions are meant for self-observation. They are not a diagnosis and do not replace treatment by a doctor, Heilpraktiker or psychotherapist. With lasting low mood, anxiety or overload, the conversation belongs in professional hands.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">1. The well-meant advice</h2>
        <p class="vb-intro" style="margin-top:.8rem;">Anyone who knows the Enneagram likes to derive advice directly from the passion, the basic entanglement of a type. The Nine should get moving, the Six should be braver, the Four should not sink so deep into suffering. It sounds logical and yet often misses in practice.</p>
        <p class="vb-intro" style="margin-top:.8rem;margin-bottom:0;">The reason lies in the three instinctual variants of each basic type: self-preservation (SP), social (SO) and sexual (SX). The leading instinct helps decide where the passion plays out and how it appears to others. Three people of the same type can therefore come across very differently and need different things.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">2. Three forms of the passion</h2>
        <div style="display:grid;gap:.8rem;margin-top:.8rem;"><div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;"><strong>Intensified type</strong><p style="margin:.4rem 0 0;font-size:.92rem;color:var(--muted);line-height:1.6;">Shows the passion of the type most clearly and directly. Advice that asks for even more of the usual pours oil on the fire.</p></div><div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;"><strong>Normal type</strong><p style="margin:.4rem 0 0;font-size:.92rem;color:var(--muted);line-height:1.6;">Lives the passion in a familiar form that often runs smoothly in daily life. Because it looks so normal, it easily goes unnoticed.</p></div><div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;"><strong>Countertype</strong><p style="margin:.4rem 0 0;font-size:.92rem;color:var(--muted);line-height:1.6;">Goes against the usual direction of their own passion and then often looks like the opposite of the type. Advising this person to fight it even harder strengthens what already exhausts them.</p></div></div>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">3. All nine types, all 27 subtypes</h2>
        <p class="vb-intro">Tap a type. Each subtype has a short description, the well-meant advice, a more helpful way and a question for self-observation.</p>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Type 1 · Anger and resentment</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">The One wants things to be right. The anger seldom shows as open rage, mostly as tension, criticism and a strict inner standard.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SP1 · self-preservation</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normal type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">The anger turns inward and becomes worry: is everything right, in order, safe? Mistakes in daily life, with the body or with money leave little rest. Outwardly this person often seems friendly and conscientious, while inside the taskmaster keeps working.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Give yourself more structure.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Leave one small mess until tomorrow on purpose. Give the body a break even while the list still has open points.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What happens if this is not perfect today?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO1 · social</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Intensified type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">The anger becomes a standard for the community: there is a right way, and one wants to live it as an example. It shows as bearing, zeal for reform and knowing better, often stated quite calmly.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Be even more consistent.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Loosen the demand to be faultless, laugh now and then at your own need to be right, and let another way count.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Do I have to correct this, or may it stay as it is?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX1 · sexual</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Countertype</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Here the anger is not held back, it catches fire. This person wants to improve the other or the cause and pushes, demands and burns with zeal. That is why they are easily taken for an Eight.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Just let your anger out.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Slow down before the outburst. Feel which disappointment or longing lies under the hot impulse.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What do I want so badly right now that I am fighting for it?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Type 2 · Pride</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">The Two wants to be needed and loved. Pride says: I have much to give and need little myself.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SP2 · self-preservation</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Countertype</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They often do not look like the giving Two at all: rather reserved, shy, sometimes childlike and in need of protection. They want to be looked after without having to ask.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Think of yourself for once.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> In their own way they already look after themselves, only by detours. State a need directly instead of withdrawing or silently expecting someone to guess it.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What could I openly ask for today?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO2 · social</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Intensified type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Pride shows in the group: influence, good connections and the sense of being indispensable. This Two promotes others and holds the threads.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Get even more involved.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Be there once without chairing, helping or setting anything up. Listen, and find that you belong that way too.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Who am I in this room when nobody needs me?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX2 · sexual</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normal type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Pride aims at one person. Charm, attention and closeness are meant to make oneself irreplaceable.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Show them what they have in you.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Tell your own affection apart from the pleasure of being courted. Bear times when no answer comes.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Do I like this person, or do I like the way they respond to me?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Type 3 · Vanity and self-deception</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">The Three wants to be worth something through achievement. They adapt their image to whatever earns recognition and easily believe it themselves.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SP3 · self-preservation</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Countertype</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They want to be capable without seeming vain. Hard, quiet work, security and modesty come first. The ambition remains, it just does not show.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Be more modest.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Look at the pressure to perform behind the modesty. Take a break that nothing has earned.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Who am I when I neither shine nor am the most capable one?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO3 · social</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Intensified type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Status, standing and visible success are openly in front. This Three knows how to make an impression in a group.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “You can achieve even more.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Deliberately do something without an audience, something nobody measures, rates or praises.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Would I do this even if nobody ever found out?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX3 · sexual</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normal type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">The ambition aims at the partner: being attractive, pleasing, being a beautiful couple or making the other one great.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Try even harder for the relationship.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Find your own taste again, even if it impresses nobody. Show yourself unadorned once.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What do I like, without any thought of the effect?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Type 4 · Envy and a sense of lack</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">The Four feels what is missing. Others seem to have what is withheld from them, and being special is meant to make up for the lack.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SP4 · self-preservation</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Countertype</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They fight against sinking into suffering. They bear a great deal, keep working and complain little. From outside they seem brave, almost cheerful.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Pull yourself together.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> They have been doing that for a long time. They need permission to be soft and to voice a pain without smiling it away at once.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What am I enduring right now that I could say out loud for once?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO4 · social</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Intensified type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">The lack shows openly as shame, heaviness of heart and the feeling of not being quite right. Comparing with others goes on almost constantly.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Look even deeper into yourself.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Get into action: do something simple for and with others, as equals and without comparing.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What can I do today without measuring myself?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX4 · sexual</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normal type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">The lack turns into desire and rivalry. This Four demands, accuses and wants the other to notice their pain.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Say clearly what you are missing.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> They often do that already. It helps more to bring the force of comparison and drama back into the body and to notice what is already there.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What is good right now, without my having to fight for it?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Type 5 · Avarice: holding back</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">The Five fears their store of strength will not be enough. They hold on to time, feeling and space and would rather watch than throw themselves in.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SP5 · self-preservation</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Intensified type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Withdrawal is purest here: one's own castle, few needs, clear boundaries. Every demand from outside costs a lot.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Get out among people more.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Small openings of your own choosing: a short call, a request, sharing something. Find that giving does not use up your strength.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Which small door can I open myself today?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO5 · social</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normal type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">This Five seeks belonging through knowledge, ideals and expert circles. They share thoughts generously, their inner life hardly at all.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Go even deeper into your subject.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Turn from the expert into a fellow human. Stay in a conversation without having a ready explanation.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What do I feel about the thing I can explain so well?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX5 · sexual</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Countertype</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They look for complete trust with one single person and therefore seem warmer and more romantic than other Fives. The test whether the other is wholly reliable runs silently alongside.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Let yourself go all the way at last.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> They often want the whole already. It helps to set limits even in closeness and to find that intimacy need not be all or nothing.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>May the other be imperfect and still be close to me?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Type 6 · Fear</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">The Six reckons with what could go wrong. They look for something to hold on to, in people, in rules or in their own strength.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SP6 · self-preservation</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Intensified type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Fear seeks warmth and protection. This Six is careful, warm-hearted and anxious not to lose allies.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Just have some trust.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Bear a small, manageable uncertainty without asking or securing at once. Make one decision alone.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What do I know myself before I ask anyone?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO6 · social</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normal type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Fear holds on to rules, duty and loyalty. Clarity about what applies brings calm.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Stick to what has proved itself.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Check your own compass even when no rule and no authority confirms it.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What do I find right when nobody agrees with me?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX6 · sexual</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Countertype</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They go straight at the fear: bold, combative, sometimes intimidating. Seeing them like this, hardly anyone thinks of a Six.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Be braver.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> They need permission to be vulnerable. Notice when hardness and speed only serve to keep the fear from being felt.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What am I protecting myself from while I act so strong?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Type 7 · Gluttony</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Gluttony means far more than food. It is the mind's hunger for the best of everything: ideas, experiences, plans, possibilities. The Seven tastes much and seldom stays long, because the next thing is already calling. Behind it lies the fear of being stuck in pain, lack or emptiness. So they quickly turn what is heavy into something pleasant and like to live one step ahead.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SP7 · self-preservation</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normal type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They arrange pleasant possibilities: good connections, practical advantages, enjoyment. Variety gives them security.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Go on, treat yourself to something nice.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Close one door deliberately and discover how much depth lies in limitation.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What do I let go of so that one thing can become whole?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO7 · social</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Countertype</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They put their own appetite aside and appear helpful, idealistic and ready to sacrifice. The hunger is still there, it only wears a good garment.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Think of others for once.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> That strengthens the pattern. Look honestly at what you want yourself and take it without justifying it.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Where does a wish for recognition or freedom hide behind my sacrifice?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX7 · sexual</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Intensified type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Gluttony turns into rapture. Everything glows, the person, the idea, the future, and the ordinary fades.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Follow your enthusiasm.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Arrive in the ordinary: stay with one thing, one person, one moment, even when the magic is missing just now.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What remains when the tingle wears off?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Type 8 · Lust</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">Lust means far more than sexuality. It is greed for intensity: everything whole, at once and tangible. The Eight turns up the volume where others hold back, in work, quarrel, enjoyment and love. Behind it lies the resolve never again to be weak and at someone's mercy. Tenderness and vulnerability are drowned out, often so thoroughly that the Eight hardly notices them.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SP8 · self-preservation</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normal type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They secure their independence: money, property, skill and clear conditions. What they need they get at once and without many words.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Rely only on yourself.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Hand over some responsibility and find that your position stays. Accept something.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What could I leave to someone else today?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO8 · social</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Countertype</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Their strength protects their own people. They are loyal and caring and seem milder than other Eights.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Be more considerate of others.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> They often are already. It helps to let their own tenderness and neediness count without dismissing them as weakness.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>Who stands in front of me when I stand in front of everyone else?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX8 · sexual</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Intensified type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Strength and crossing of boundaries show directly. This Eight wants the other completely and goes into confrontation.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Show who is stronger.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Pause before pushing back: is this really an attack, or does the other just have a different pace?</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What would happen if I did not win this time?</em></p>
            </div>
          </div>
        </details>
        <details style="border:1px solid var(--line);border-radius:12px;margin-top:.7rem;background:var(--paper);">
          <summary style="padding:.9rem 1rem;cursor:pointer;font-weight:700;color:var(--ink);">Type 9 · Sloth and self-forgetting</summary>
          <div style="padding:0 1rem 1rem;"><p class="vb-intro" style="margin:0;">The Nine wants peace. What is meant is less laziness than forgetting one's own wishes.</p>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SP9 · self-preservation</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Normal type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">Sloth shows in comfort: habits, food, collecting, putting off. That way the question of what one really wants stays quiet.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Pull your finger out at last.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> Allow a small discomfort instead of padding it away at once, and do one thing of your own first.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What that matters to me am I putting off?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SO9 · social</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--copper);">Countertype</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They seem anything but slothful: hard-working, available, on the go for the group to the point of exhaustion. The one forgotten is themselves.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Get a move on.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> They need permission not to be useful for once, to smooth nothing over and to carry nothing.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>May I belong even when I am achieving nothing?</em></p>
            </div>
            <div style="border:1px solid var(--line);border-radius:10px;padding:.9rem 1rem;margin-top:.8rem;">
              <strong>SX9 · sexual</strong> <span style="font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);">Intensified type</span>
              <p style="margin:.5rem 0 0;font-size:.93rem;line-height:1.6;">They merge with the beloved. The other's wishes and moods become their own, their own outline blurs.</p>
              <p style="margin:.6rem 0 0;font-size:.9rem;line-height:1.55;color:var(--muted);"><strong>Well meant:</strong> “Take the helm for once.”</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;"><strong>More helpful:</strong> One step comes first: voice what you want before you follow the other.</p>
              <p style="margin:.4rem 0 0;font-size:.9rem;line-height:1.55;color:var(--copper);"><em>What do I want when I leave the other out of my thoughts for a moment?</em></p>
            </div>
          </div>
        </details>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">4. How to practise with this</h2>
        <ol class="sp-list" style="margin-top:.4rem;"><li><strong>Remember a piece of advice.</strong> Which sentence have you been hearing for years that changes nothing?</li><li><strong>Look at the subtype.</strong> Is the passion lived openly, settled into daily life or turned against itself?</li><li><strong>Carry one question for a week.</strong> Answer your subtype’s question briefly in the evening, without judging yourself.</li></ol>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Conclusion for practice</h2>
        <p class="vb-intro" style="margin-top:.8rem;">A good impulse is never aimed merely at the label of the main type. It first looks at whether a person lives their passion openly, manages it in daily life or disguises it by pushing against it.</p>
        <p class="vb-intro" style="margin-top:.8rem;margin-bottom:0;">Only when advice meets the protection that is really at work, and does not feed the inner critic, does room for movement open up.</p>
      </div>

      ${relatedLinks([
        {route:"praxistipps-heilpraktiker", label:"All practical tips"},
        {route:"bedeutung-27-subtypen", label:"The meaning of the 27 subtypes"},
        {route:"melancholie-instinkte", label:"Melancholy and the Three Instincts"}
      ])}
    </section>
  `);
}
