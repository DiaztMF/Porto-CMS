import { client } from "@/lib/sanity";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import ProjectCard from "@/components/portfolio/ProjectCard";

// GROQ Query untuk mengambil data
async function getData() {
  const profileQuery = `*[_type == "profile"][0]`;
  const projectsQuery = `*[_type == "project"] | order(_id desc)`;

  const [profile, projects] = await Promise.all([
    client.fetch(profileQuery),
    client.fetch(projectsQuery),
  ]);

  return { profile, projects };
}

export default async function Home() {
  const { profile, projects } = await getData();

  // Data default jika data di Sanity masih kosong
  const defaultProfile = {
    name: "John Doe",
    title: "Software Engineer",
    bio: "Hi, I'm John Doe, a Senior Fullstack Developer and UI/UX Designer. I love building modern web experiences with Next.js, Tailwind CSS, and Sanity.io. Feel free to explore my projects below!",
    contactLink: "#",
    profileImage: null,
  };

  const currentProfile = profile || defaultProfile;

  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10">
        {/* Header/Nav - Sederhana */}
        <nav className="flex justify-between items-center mb-16 py-6 border-b border-zinc-900">
          <span className="text-2xl font-black tracking-tighter">PORTFOLIO.</span>
          <div className="space-x-8 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          </div>
        </nav>

        {/* Hero Section */}
        <HeroSection 
          name={currentProfile.name} 
          title={currentProfile.title} 
          contactLink={currentProfile.contactLink} 
        />

        {/* About Section */}
        <section id="about">
          <AboutSection 
            name={currentProfile.name} 
            bio={currentProfile.bio} 
            profileImage={currentProfile.profileImage} 
          />
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Featured Projects</h2>
              <p className="text-zinc-400 text-lg max-w-xl">
                A selection of my best work, built with modern tech stacks.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.length > 0 ? (
              projects.map((project: any) => (
                <ProjectCard
                  key={project._id}
                  title={project.title}
                  description={project.description}
                  thumbnail={project.thumbnail}
                  tags={project.tags}
                  demoLink={project.demoLink}
                  githubLink={project.githubLink}
                />
              ))
            ) : (
              <p className="text-zinc-500 italic col-span-full py-12 text-center text-lg border-2 border-dashed border-zinc-800 rounded-2xl">
                No projects found. Add some in Sanity Studio!
              </p>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 mt-12 border-t border-zinc-900 text-center">
          <p className="text-zinc-500 font-medium">
            &copy; {new Date().getFullYear()} {currentProfile.name}. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
