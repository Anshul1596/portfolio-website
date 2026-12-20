import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 md:py-32 px-6 md:px-12 max-w-5xl mx-auto">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.3em] text-signal mb-4">01 / WHO I AM</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 id="about-heading" className="font-display text-3xl md:text-5xl text-fog-bright font-medium leading-tight mb-8">
          I turn scattered ideas into
          <br />
          software that actually ships.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-fog text-base md:text-lg max-w-2xl leading-relaxed">
          I'm a Anshul Singh Sajwan, a self-driven developer who'd rather build the real
          thing than read about it. Expertise in NLP & ML projects. I like
          projects with a working demo at the end, not just a tutorial
          checkbox.
        </p>
      </Reveal>
    </section>
  );
}
