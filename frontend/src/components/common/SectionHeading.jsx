import Reveal from '../animations/Reveal'
import TextReveal from '../animations/TextReveal'

export default function SectionHeading({ eyebrow, title, subheading, align = 'center', dark = false }) {
  return (
    <div className={`mb-12 sm:mb-16 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : ''}`}>
      {eyebrow && (
        <Reveal>
          <p className="eyebrow mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-rosegold/60" />
            {eyebrow}
            <span className="h-px w-8 bg-rosegold/60" />
          </p>
        </Reveal>
      )}
      <h2 className={`section-heading ${dark ? 'text-white' : ''}`}>
        {typeof title === 'string' ? <TextReveal>{title}</TextReveal> : title}
      </h2>
      {subheading && (
        <Reveal delay={0.15}>
          <p className={`mt-5 font-sans text-sm sm:text-base leading-relaxed ${dark ? 'text-blush-light/70' : 'text-mutedgrey'}`}>
            {subheading}
          </p>
        </Reveal>
      )}
    </div>
  )
}
