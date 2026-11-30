const { shell, pageHeader, relatedLinks, bookTip } = window.__kh;

export function achtGewohnheitenGlueckPage() {
  return shell(`
    ${pageHeader("praxistipps-heilpraktiker")}
    <section class="narrow">
      <button class="ghost-link" data-route="praxistipps-heilpraktiker" style="margin-bottom:1rem;">← Back to practice tips</button>
      <p class="eyebrow">Tools · Practice tips from the naturopath</p>
      <h1 class="h1--tip">Eight Small Habits for More Joy – and What the Enneagram Adds</h1>
      <p class="lead-small">Many people expect happiness from money, success or a perfect body and find that the joy does not last. In my experience, what happens every day often counts for more. In this tip I present eight small habits and three quiet traps. It closes with a short explanation of the nine Enneagram types. It shows once again how important it is to know your own Enneagram type.</p>

      <div class="psycho-img-wrap" style="margin-top:1rem;">
        <img src="https://pub-2851309644cc48aea2a2ae780b41b196.r2.dev/assets/schaubilder/acht-gewohnheiten-glueck/acht-gewohnheiten-glueck-1.jpg" alt="Two hands hold a smooth stone above a wooden table. Beside them a woman writes in a notebook, with a calm mountain lake in the morning light behind her." class="psycho-img" loading="lazy" />
      </div>

      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;background:rgba(180,120,0,0.07);border-left:3px solid var(--gold);padding:1rem 1.2rem;border-radius:8px;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Important note</h2>
        <p class="vb-intro" style="margin-bottom:0;">This tip describes self-help ideas for everyday life. It does not replace medical, psychotherapeutic or naturopathic treatment. Persistent low mood, loss of joy or thoughts of self-harm need professional help; in an acute crisis contact the emergency services or a crisis line. Never stop medication on your own.</p>
      </div>

      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">What this is about</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">People get used to good things fast. A promotion or a new car brings joy for a while, then it feels normal, and the eye looks for the next thing. Psychology speaks of the hedonic treadmill: one keeps running and never arrives. Disposition and circumstances often cannot be changed. What is done each day can be shaped. I am convinced there is more room here than many people assume.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">1. The first minute of the morning</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">I believe the way a day begins matters more than it seems. So here is my suggestion: before reaching for the phone, close the eyes and think of three things for which gratitude is present. Do more than list them: picture them and notice how that feels.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">2. Care for connection</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">A well-known long-term study at Harvard has been following people for many decades. It shows how much good relationships contribute to a happy and healthy life. This does not take 500 friends. One person who can be called at three in the morning is worth a lot.</p>
        <p class="vb-intro" style="margin:.8rem 0 0;"><strong>For today:</strong> send a voice message to someone close. A voice carries more closeness than a typed line.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">3. Get moving</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">From my experience as a naturopath I know that a gym is not necessarily needed for this. Often it is enough to dance in the living room or to walk with music. It is best to choose a kind of movement that brings a smile. Movement can lift the mood and ease stress. With heart or circulation conditions or other complaints, seek medical advice first.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">4. Breathe with awareness</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">Breathe in for four seconds, hold for four seconds, breathe out for six seconds, five rounds to begin with. I value the breath because it is always at hand. The long out-breath helps many people settle. The body is often tense all day without this being noticed, even while reading email. Do not force anything: in case of dizziness or discomfort, return to normal breathing. With breathing or heart problems, ask a doctor first.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">5. Do something kind</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">I am convinced that doing good for others is often a gift to oneself as well.</p>
        <p class="vb-intro" style="margin:.8rem 0 0;"><strong>For today:</strong> hold a door open, give an honest compliment or treat the next person in the queue. Then take a moment to notice how that feels. Often it already does good to watch a kind act.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">6. Learn something every day</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">It can be small: one word in another language, a short film on an unfamiliar subject, a new recipe. Learning keeps the mind alive.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">7. Know what for</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">A sense of purpose does not have to be huge. A simple question helps: ‘What would I do even if nobody paid me for it?’ Perhaps teaching a child to play the guitar, growing tomatoes on the balcony or making friends laugh. Find that one thing and give it time every week.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">8. Sleep well and regularly</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">After too little sleep, many people are more thin-skinned the next day. A steady rhythm counts as well as length: go to bed at about the same time, weekends included. For most adults, seven to eight hours is a good guide. Persistent sleep problems should be checked.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Three quiet traps</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">There are three traps I would like to point out in particular:</p>
        <ul class="vb-intro" style="margin:.4rem 0 0;padding-left:1.2rem;"><li style="margin-top:.6rem;"><strong>Comparing:</strong> social media show the best moments of other lives, and without our noticing, everyday life gets measured against them. What we see is the holiday, the success, the beaming face, but rarely the worries, the doubts and the grey days behind them. So the whole of one’s own life is set beside a few chosen moments from someone else’s and comes off badly. That causes stress and can stir envy. It helps to notice the comparison while it is happening and to turn one’s attention back to one’s own life.</li><li style="margin-top:.6rem;"><strong>Perfectionism:</strong> there is nothing wrong with high standards. Someone who wants to do a thing well can enjoy working with care and can be content afterwards. With perfectionism, exactly this does not happen: the result is never good enough, one small mistake weighs more than everything that went well, and some things are never even started. Fear often lies behind it, the fear of making mistakes, of being criticised or of not being enough. Then it is less about the task than about one’s own worth, and this fear leaves little room for joy.</li><li style="margin-top:.6rem;"><strong>Someday:</strong> ‘I will be happy once I get promoted or lose weight.’ Having goals is good. They turn into a trap when joy is only allowed afterwards. Once one goal is reached, the contentment often lasts only briefly, and the next condition is already waiting. So this someday keeps moving away, and life until then becomes mere waiting time. Joy only happens now. It may have its place along the way.</li></ul>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">How to begin</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">My advice: choose just three of the eight habits and practise them every day for seven days. Small steps tend to last longer than a plan to turn one’s whole life around. Happiness is not waiting in a new city or a new job. It can be practised like a skill.</p>
        <p class="vb-intro" style="margin:.8rem 0 0;">A good example, to my mind, is always learning a musical instrument, the guitar for instance. Simply listening to beautiful music, even beautiful guitar music, will not teach anyone to play. It takes time with the instrument in one’s hands and, at first, some effort with notes or chords. With every practice it becomes more familiar.</p>
        <p class="vb-intro" style="margin:.8rem 0 0;">It is the same with happiness. Reading about it is a good start, but it is practised in everyday life. Happiness lies in the present moment. Opening up to this moment, to the much-quoted here and now, is certainly not easy these days, but it can be done. It is a case of ‘simple, but not easy’: the thing itself is not complicated, yet doing it still takes practice.</p>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">The Enneagram in the background: the nine Enneagram types</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">Perfectionism, envy, waiting for someday: seen through the Enneagram, which I have worked with for many years, these are no accidents to me. Such patterns mostly run unnoticed, and each of the nine Enneagram types has its own focus. In every person all the principles of the Enneagram are present to a greater or lesser degree. One of them, however, leaves a particularly strong mark. Once we have recognised our own Enneagram type, we can notice how this pattern is constantly running in the background, like an invisible operating system. It shapes our subjective view of the world. A well-known saying, spread above all by the writer Anaïs Nin, who referred to the Talmud, puts it in a nutshell: ‘We don’t see things as they are, we see them as we are.’</p>
        <ul class="vb-intro" style="margin:.4rem 0 0;padding-left:1.2rem;"><li style="margin-top:.6rem;"><strong>Type 1 – Perfection and resentment:</strong> something is still not right. The anger about it often hides behind discipline. <em>Question:</em> ‘May it be good enough today?’</li><li style="margin-top:.6rem;"><strong>Type 2 – Pride and being needed:</strong> the eye sees what others need and passes over what is lacking in oneself. <em>Question:</em> ‘What do I need right now, and whom can I ask?’</li><li style="margin-top:.6rem;"><strong>Type 3 – Success and image:</strong> one’s worth seems to depend on achievement and on how others see it. <em>Question:</em> ‘Who am I when I have nothing to show?’</li><li style="margin-top:.6rem;"><strong>Type 4 – Envy and lack:</strong> others seem to have what is missing. Comparing hides what is already here. <em>Question:</em> ‘What is present in my life today?’</li><li style="margin-top:.6rem;"><strong>Type 5 – Holding back:</strong> worried that their energy may not be enough, Fives withdraw and save up time, closeness and feeling. <em>Question:</em> ‘Where can I take part today instead of only watching?’</li><li style="margin-top:.6rem;"><strong>Type 6 – Fear and doubt:</strong> the mind checks what could go wrong and looks for safety. <em>Question:</em> ‘What supports me right now?’</li><li style="margin-top:.6rem;"><strong>Type 7 – Always more:</strong> the next thing beckons, and what is unpleasant gets hurried past. Happiness is always just ahead. <em>Question:</em> ‘Can I stay with what is here now?’</li><li style="margin-top:.6rem;"><strong>Type 8 – Intensity and control:</strong> everything happens at full strength, so as not to be vulnerable. <em>Question:</em> ‘Where may I be soft?’</li><li style="margin-top:.6rem;"><strong>Type 9 – Forgetting oneself:</strong> to keep the peace, one’s own wishes move to the back. Things get put off. <em>Question:</em> ‘What do I want?’</li></ul>
      </div>
      <div class="vb-section" style="max-width:100%;margin-top:1.4rem;background:rgba(180,120,0,0.07);border-left:3px solid var(--gold);padding:1rem 1.2rem;border-radius:8px;">
        <h2 style="font-size:1.15rem;font-weight:700;margin:0 0 .8rem;color:var(--ink);">Closing the circle</h2>
        <p class="vb-intro" style="margin:.8rem 0 0;">These are all unconscious principles that the Enneagram makes visible. As long as they go unnoticed, they decide how a person compares, pushes, seeks safety or withdraws. In my experience, studying the Enneagram brings them into awareness, in others and above all in oneself. Understanding for others grows, and one’s own pattern no longer has to have the last word every time. In this way a much happier life can grow. This path takes time, and it is fine to take that time.</p>
      </div>

      <div style="margin-top:2rem;">
        <details style="border:1px solid var(--line);border-radius:12px;overflow:hidden;">
          <summary style="display:flex;align-items:center;gap:0.75rem;padding:1rem 1.2rem;cursor:pointer;
                          background:var(--paper);list-style:none;user-select:none;font-weight:700;
                          font-size:0.95rem;color:var(--ink);">
            <span style="font-size:1.2rem;color:var(--copper);">&#9672;</span>
            <span style="flex:1;">Further reading by Detlef Rathmer</span>
            <span style="font-size:0.75rem;color:var(--muted);">&#9660;</span>
          </summary>
          <div style="padding:1rem 1.2rem 1.2rem;">
            ${bookTip("7-wege-zu-dir-selbst-lebenskunst-fuer-den-alltag", "Seven practical ways to more composure and joy in everyday life.", "7 Wege zu dir selbst")}
            <div style="margin-top:.8rem;">${bookTip("sei-still-und-wisse-ich-bin-gott", "A spiritual book on the deepest stillness within us and the experience of transcendence beyond all concepts.", "Sei still und wisse – ich bin Gott!")}</div>
            <div style="margin-top:.8rem;">${bookTip("nichts-und-alles", "A book on the nature of consciousness – between emptiness and fullness, between the nothing and the everything of life.", "Nichts und Alles")}</div>
            <div style="margin-top:.8rem;">${bookTip("der-raum-hinter-allem", "An exploration of consciousness beyond thought – on the silent space that lies behind all experience.", "Der Raum hinter allem")}</div>
            <div style="margin-top:.8rem;">${bookTip("heilung-als-erinnerung", "Healing not as repair, but as remembering what we truly are – a profound look at health and wholeness.", "Heilung als Erinnerung")}</div>
            <div style="margin-top:.8rem;">${bookTip("in-der-tiefe-der-zeit", "A book on consciousness, time and the silent dimension behind all experience.", "In der Tiefe der Zeit")}</div>
            <div style="margin-top:.8rem;">${bookTip("meta-intelligenz", "Meta-Intelligence – the intelligence that unites all other intelligences and unlocks the full potential of consciousness.", "Meta-Intelligence")}</div>
            <div style="margin-top:.8rem;">${bookTip("meta-intelligenz-das-hoerbuch", "Meta-Intelligence as an audiobook – ideal for on the go or for meditative listening.", "Meta-Intelligenz (Hörbuch)")}</div>
          </div>
        </details>
      </div>

      <div style="margin-top:1rem;">
        <details style="border:1px solid var(--line);border-radius:12px;overflow:hidden;">
          <summary style="display:flex;align-items:center;gap:0.75rem;padding:1rem 1.2rem;cursor:pointer;
                          background:var(--paper);list-style:none;user-select:none;font-weight:700;
                          font-size:0.95rem;color:var(--ink);">
            <span style="font-size:1.2rem;color:var(--copper);">&#9672;</span>
            <span style="flex:1;">Matching apps by Detlef Rathmer</span>
            <span style="font-size:0.75rem;color:var(--muted);">&#9660;</span>
          </summary>
          <div style="padding:1rem 1.2rem 1.2rem;">
            <p style="margin:0 0 .2rem;"><a href="https://www.verlagshausrathmer.com/understanding-healing-app.html" target="_blank" rel="noopener" style="font-weight:700;">Understanding Healing</a><br><span style="font-size:.9rem;color:var(--muted);">Paths to healing, type by type.</span></p>
            <p style="margin:.9rem 0 0 .2rem;"><a href="https://www.verlagshausrathmer.com/stille-and-space.html" target="_blank" rel="noopener" style="font-weight:700;">Stillness &amp; Space</a><br><span style="font-size:.9rem;color:var(--muted);">Silence, sounds and awareness. Free trial.</span></p>
            <p style="margin:.9rem 0 0 .2rem;"><a href="https://www.verlagshausrathmer.com/in-the-depth-of-time-audio-app.html" target="_blank" rel="noopener" style="font-weight:700;">In der Tiefe der Zeit – app audiobook</a><br><span style="font-size:.9rem;color:var(--muted);">27 stories to listen to and read along, in the author's voice.</span></p>
            <p style="margin:.9rem 0 0 .2rem;"><a href="https://www.verlagshausrathmer.com/meta-intelligence-app.html" target="_blank" rel="noopener" style="font-weight:700;">Meta-Intelligence</a><br><span style="font-size:.9rem;color:var(--muted);">Observing your own thinking: practices to try yourself and a silence timer.</span></p>
          </div>
        </details>
      </div>

      ${relatedLinks([
        {route:"praxistipps-heilpraktiker", label:"All practice tips"},
        {route:"praxistipps-heilpraktiker/gluecklich-drei-gewohnheiten", label:"Happiness Grows in Small Things"},
        {route:"praxistipps-heilpraktiker/zwei-wege-ego-selbsterkenntnis", label:"Two Paths with the Enneagram"},
      ])}
    </section>
  `);
}
