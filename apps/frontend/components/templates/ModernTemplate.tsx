
export default function ModernTemplate({ portfolio }: { portfolio: any }) {
    const { content } = portfolio;
    const { personalInfo, skills, projects } = content || {};

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
            {/* Hero Section */}
            <header className="container mx-auto px-6 py-20 text-center">
                <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
                    {personalInfo?.name || "Your Name"}
                </h1>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    {personalInfo?.bio || "A brief bio about yourself goes here."}
                </p>
            </header>

            {/* Skills Section */}
            <section className="container mx-auto px-6 py-12">
                <h2 className="text-3xl font-bold mb-8 text-center border-b border-slate-800 pb-4">Skills</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    {skills?.length > 0 ? (
                        skills.map((skill: string, index: number) => (
                            <span key={index} className="px-4 py-2 bg-slate-900 rounded-full border border-slate-800 text-sm font-medium hover:border-blue-500 transition-colors">
                                {skill}
                            </span>
                        ))
                    ) : (
                        <p className="text-slate-500">No skills listed yet.</p>
                    )}
                </div>
            </section>

            {/* Projects Section */}
            <section className="container mx-auto px-6 py-12">
                <h2 className="text-3xl font-bold mb-8 text-center border-b border-slate-800 pb-4">Projects</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects?.length > 0 ? (
                        projects.map((project: any, index: number) => (
                            <div key={index} className="bg-slate-900 rounded-lg p-6 hover:bg-slate-800 transition-all border border-slate-800/50 hover:border-blue-500/50">
                                <h3 className="text-xl font-bold mb-2 text-blue-400">{project.name}</h3>
                                <p className="text-slate-400 text-sm mb-4">{project.description}</p>
                                {project.link && (
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-300 text-sm font-medium underline-offset-4 hover:underline">
                                        View Project &rarr;
                                    </a>
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="text-slate-500 col-span-full text-center">No projects added yet.</p>
                    )}
                </div>
            </section>

            <footer className="text-center py-8 text-slate-600 border-t border-slate-900 mt-12">
                <p>&copy; {new Date().getFullYear()} {personalInfo?.name}.</p>
            </footer>
        </div>
    );
}
