import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { urlFor } from "@/lib/sanity";
import { ExternalLink, Github } from "lucide-react";

interface ProjectProps {
  title: string;
  description: string;
  thumbnail: any;
  tags: string[];
  demoLink?: string;
  githubLink?: string;
}

export default function ProjectCard({
  title,
  description,
  thumbnail,
  tags,
  demoLink,
  githubLink,
}: ProjectProps) {
  return (
    <Card className="overflow-hidden flex flex-col h-full border-zinc-800 bg-zinc-900/50 text-white shadow-xl">
      <div className="relative aspect-video w-full overflow-hidden">
        {thumbnail && (
          <Image
            src={urlFor(thumbnail).url()}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        )}
      </div>
      <CardHeader>
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <CardDescription className="text-zinc-400 line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2 mb-4">
          {tags?.map((tag) => (
            <Badge key={tag} variant="secondary" className="bg-zinc-800 text-zinc-300">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="flex gap-3 mt-auto">
          {demoLink && (
            <Button asChild size="sm" className="bg-white text-black hover:bg-zinc-200">
              <a href={demoLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" /> View Demo
              </a>
            </Button>
          )}
          {githubLink && (
            <Button asChild variant="outline" size="sm" className="border-zinc-700 hover:bg-zinc-800">
              <a href={githubLink} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> Code
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
