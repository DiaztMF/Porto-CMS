import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { urlFor } from "@/lib/sanity";

interface AboutProps {
  bio: string;
  profileImage: any;
  name: string;
}

export default function AboutSection({ bio, profileImage, name }: AboutProps) {
  const initials = name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <section className="py-20 md:py-24 px-6 md:px-12 bg-zinc-950/40 rounded-3xl backdrop-blur-sm border border-zinc-800/50 my-10 max-w-5xl mx-auto shadow-2xl">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <Avatar className="h-40 w-40 md:h-56 md:w-56 border-2 border-zinc-800 ring-4 ring-zinc-950/80 shadow-2xl">
            {profileImage && <AvatarImage src={urlFor(profileImage).url()} alt={name} className="object-cover" />}
            <AvatarFallback className="text-3xl bg-zinc-800 text-zinc-400 font-bold">{initials || "JD"}</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h2 className="text-3xl font-bold text-white tracking-tight">About Me</h2>
          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl font-light">
            {bio}
          </p>
        </div>
      </div>
    </section>
  );
}
