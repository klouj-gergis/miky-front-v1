import { Quote } from 'lucide-react';

const QuoteSection = () => {
  return (
    <section className="flex flex-col items-center justify-center py-30 px-4 gap-8">
      <div className="flex flex-col items-center justify-center gap-8 py-10  border-2 border-accent/20 rounded-3xl bg-background w-4/6">
      <div className="flex flex-row items-center justify-start w-full px-8">
      <Quote size={48} className="text-accent" />
      </div>
      <div className="flex flex-col items-center justify-center gap-3">
        <p className="text-center font-semibold">
          Great editing isn't just about cutting footage--it's about understanding rhythm, emotion, and the invisible dance between sight and sound that creats magic
        </p>
        <span className="text-xl text-accent">-- MY CREATIVE PHILOSOPHY</span>
      </div>
      </div>
    </section>
  )
}

export default QuoteSection
