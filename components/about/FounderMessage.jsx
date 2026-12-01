import { Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import FounderPortrait from "./FounderPortrait";
import DraftBadge from "./DraftBadge";

export default function FounderMessage({ content }) {
  return (
    <section
      id={content.id}
      aria-labelledby="founder-message-heading"
      className="scroll-mt-24 bg-emerald-950 py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="founder-message-heading"
          title={content.title}
          subtitle={content.subtitle}
          tone="dark"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {content.messages.map((message, index) => (
            <figure
              key={message.id ?? index}
              className="flex flex-col rounded-2xl border border-white/10 bg-emerald-900/50 p-6 shadow-lg sm:p-8"
            >
              <Quote className="h-10 w-10 text-amber-400" aria-hidden="true" />

              {message.isPlaceholder && (
                <div className="mt-4">
                  <DraftBadge tone="dark">
                    {message.placeholderNotice}
                  </DraftBadge>
                </div>
              )}

              <blockquote className="mt-6 flex-1 space-y-4 text-sm leading-5 text-emerald-50">
                {message.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4 border-t border-white/15 pt-6">
                {message.founder.portrait && (
                  <FounderPortrait
                    portrait={message.founder.portrait}
                    className="h-16 w-16 shrink-0 rounded-full aspect-square!"
                  />
                )}

                <div>
                  <p className="text-lg font-semibold">
                    {message.founder.name}
                  </p>
                  <p className="text-sm text-emerald-200">
                    {message.founder.designation}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
