import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  name: string;
  title: string;
  contactLink?: string;
}

export default function HeroSection({ name, title, contactLink }: HeroProps) {
  return (
    <section className="py-20 md:py-32 flex flex-col items-center text-center px-6">
      <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
        Hi, I'm <span className="text-blue-500">{name}</span>
      </h1>
      <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mb-10 leading-relaxed font-medium">
        Expert <span className="text-white">{title}</span> building modern web experiences.
      </p>
      {contactLink && (
        <Button asChild size="lg" className="rounded-full px-8 py-6 text-lg shadow-blue-500/20 shadow-lg hover:shadow-blue-500/40 transition-all">
          <a href={contactLink} target="_blank" rel="noopener noreferrer">
            Contact Me <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </Button>
      )}
    </section>
  );
}
