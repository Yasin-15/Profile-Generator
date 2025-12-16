
export default function ClassicTemplate({ portfolio }: { portfolio: any }) {
    const { content } = portfolio;
    const { personalInfo, skills, projects } = content || {};

    return (
        <div className="min-h-screen bg-white text-gray-800 font-serif">
            {/* Header */}
            <header className="border-b-2 border-gray-100 py-16 bg-gray-50">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2 uppercase tracking-wide">
                        {personalInfo?.name || "Your Name"}
                    </h1>
                    <p className="text-lg text-gray-600 italic">
                        {personalInfo?.bio || "A brief bio about yourself."}
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-6 py-12 max-w-4xl">
                {/* Skills */}
                <section className="mb-16">
                    <h2 className="text-2xl font-bold border-b-2 border-gray-200 pb-2 mb-6 text-gray-700">Expertise</h2>
                    <ul className="list-disc list-inside grid grid-cols-2 md:grid-cols-3 gap-2 text-gray-700">
                        {skills?.length > 0 ? (
                            skills.map((skill: string, index: number) => (
                                <li key={index}>{skill}</li>
                            ))
                        ) : (
                            <li className="list-none text-gray-400">No skills added.</li>
                        )}
                    </ul>
                </section>

                {/* Projects */}
                <section>
                    <h2 className="text-2xl font-bold border-b-2 border-gray-200 pb-2 mb-6 text-gray-700">Selected Works</h2>
                    <div className="space-y-10">
                        {projects?.length > 0 ? (
                            projects.map((project: any, index: number) => (
                                <article key={index}>
                                    <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
                                    <p className="text-gray-600 mt-2 leading-relaxed">{project.description}</p>
                                    {project.link && (
                                        <a href={project.link} className="inline-block mt-3 text-sm font-semibold text-blue-600 hover:underline">
                                            Visit Link
                                        </a>
                                    )}
                                </article>
                            ))
                        ) : (
                            <p className="text-gray-400">No projects added.</p>
                        )}
                    </div>
                </section>
            </main>

            <footer className="bg-gray-100 py-6 text-center text-sm text-gray-500">
                <p>Designed by {personalInfo?.name}</p>
            </footer>
        </div>
    );
}
