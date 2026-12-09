import React from 'react';
import { motion } from 'framer-motion';
const Projects = ({ id = 'projects', title = 'Projects', items = [], bg = 'bg-gray-900' }) => {
    return (
        <section id={id} className={`min-h-screen py-20 ${bg} text-white`}>
            <div className="max-w-6xl mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold mb-12 border-l-4 border-green-500 pl-4"
                >
                    {title}
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {items.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-black/40 p-8 rounded-2xl hover:bg-black/60 transition-colors border border-white/5 hover:border-green-500/30 group flex flex-col h-full"
                        >
                            {project.preview && (
                                <div className="mb-6 -mx-2 overflow-hidden rounded-xl border border-white/10 bg-black">
                                    {project.preview.video ? (
                                        <video
                                            className="w-full aspect-video object-cover"
                                            src={`${import.meta.env.BASE_URL}${project.preview.video}`}
                                            poster={`${import.meta.env.BASE_URL}${project.preview.poster}`}
                                            controls
                                            muted
                                            playsInline
                                            preload="none"
                                            aria-label={project.preview.alt}
                                        />
                                    ) : (
                                        <img
                                            className="w-full aspect-video object-contain bg-[#E6F2F0]"
                                            src={`${import.meta.env.BASE_URL}${project.preview.poster}`}
                                            alt={project.preview.alt}
                                            loading="lazy"
                                        />
                                    )}
                                </div>
                            )}
                            {project.screenshots && (
                                <div className="mb-6 grid grid-cols-3 gap-2">
                                    {project.screenshots.map((shot) => (
                                        <a key={shot.src} href={`${import.meta.env.BASE_URL}${shot.src}`} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg border border-white/10 hover:border-green-500/40 transition-colors">
                                            <img src={`${import.meta.env.BASE_URL}${shot.src}`} alt={shot.alt} loading="lazy" className="w-full aspect-[4/3] object-cover object-top" />
                                        </a>
                                    ))}
                                </div>
                            )}
                            <div className="mb-6">
                                <div className="flex items-center gap-4 mb-2">
                                    {project.logo && (
                                        <img
                                            src={`${import.meta.env.BASE_URL}${project.logo}`}
                                            alt={`${project.title.split(' - ')[0]} logo`}
                                            className="w-12 h-12 rounded-xl shrink-0"
                                            loading="lazy"
                                        />
                                    )}
                                    <h3 className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors">
                                        {project.title}
                                    </h3>
                                </div>
                                <p className="text-green-400 font-medium text-sm mb-2">{project.role}</p>
                                {(project.link || project.instagram) && (
                                    <div className="flex flex-wrap items-center gap-4 mb-3 text-sm">
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">
                                                {project.link.replace('https://', '')}
                                            </a>
                                        )}
                                        {project.instagram && (
                                            <a href={project.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-pink-400 hover:text-pink-300">
                                                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                                                @{project.instagram.split('/').filter(Boolean).pop()}
                                            </a>
                                        )}
                                    </div>
                                )}
                                <span className="text-gray-500 text-xs uppercase tracking-wider border border-white/10 px-2 py-1 rounded">
                                    {project.type}
                                </span>
                            </div>

                            {project.platforms && (
                                <div className="mb-5">
                                    <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">Platforms</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {project.platforms.map((pl) => (
                                            <span key={pl} className="text-xs text-green-300 bg-green-500/10 border border-green-500/20 px-2.5 py-1 rounded-full">
                                                {pl}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <p className="text-gray-300 mb-6 text-sm leading-relaxed flex-grow">
                                {project.description}
                            </p>

                            <div className="mb-6">
                                <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Key Features</h4>
                                <ul className="space-y-2">
                                    {(project.architecture ? project.features : project.features.slice(0, 3)).map((feature, i) => (
                                        <li key={i} className="flex items-start text-gray-300 text-xs">
                                            <span className="mr-2 text-green-500">▹</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {project.architecture && (
                                <div className="mb-6">
                                    <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">How It's Built</h4>
                                    <ul className="space-y-2">
                                        {project.architecture.map((item, i) => (
                                            <li key={i} className="flex items-start text-gray-300 text-xs">
                                                <span className="mr-2 text-blue-400">▹</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {project.inProgress && (
                                <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                                    <h4 className="text-sm font-semibold text-amber-300 mb-3 uppercase tracking-wider flex items-center gap-2">
                                        <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse" aria-hidden="true"></span>
                                        In Progress
                                    </h4>
                                    <ul className="space-y-2">
                                        {project.inProgress.map((item, i) => (
                                            <li key={i} className="flex items-start text-gray-300 text-xs">
                                                <span className="mr-2 text-amber-400">▹</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5 mt-auto">
                                {project.tech.map((tech) => (
                                    <span key={tech} className="text-xs font-mono text-gray-400 bg-white/5 px-2 py-1 rounded">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
