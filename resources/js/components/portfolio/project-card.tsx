import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    ExternalLink,
    Github,
    ImageIcon,
} from 'lucide-react';
import type { Project } from '@/types/portfolio';
import { show } from '@/routes/projects';

interface ProjectCardProps {
    project: Project;
    index?: number;
    featured?: boolean;
}

export function ProjectCard({
    project,
    index,
    featured = false,
}: ProjectCardProps) {
    return (
        <article className="group relative flex h-full flex-col border border-border bg-card/60 transition-all duration-300 hover:border-primary/45 hover:shadow-[0_18px_50px_-28px_rgba(0,0,0,0.6)]">
            {/* Thumbnail */}
            <div
                className={`relative overflow-hidden border-b border-border bg-muted ${featured ? 'aspect-[16/10]' : 'aspect-video'}`}
            >
                {project.thumbnail ? (
                    <img
                        src={`/storage/${project.thumbnail}`}
                        alt={project.title}
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex size-full items-center justify-center bg-[linear-gradient(135deg,rgba(168,135,42,0.08),transparent_60%)] text-pf-faint">
                        <ImageIcon
                            className={featured ? 'size-16' : 'size-10'}
                            strokeWidth={1}
                        />
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="absolute top-3 right-3 flex translate-y-1 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {project.live_url && (
                        <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live demo of ${project.title}`}
                            className="flex size-9 items-center justify-center border border-border bg-background/90 text-pf-muted backdrop-blur-sm transition-colors hover:border-primary/50 hover:text-pf-accent"
                        >
                            <ExternalLink className="size-4" />
                        </a>
                    )}
                    {project.repo_url && (
                        <a
                            href={project.repo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Source code of ${project.title}`}
                            className="flex size-9 items-center justify-center border border-border bg-background/90 text-pf-muted backdrop-blur-sm transition-colors hover:border-primary/50 hover:text-pf-accent"
                        >
                            <Github className="size-4" />
                        </a>
                    )}
                </div>

                {index !== undefined && (
                    <span className="absolute bottom-3 left-4 font-mono text-[11px] tracking-[0.2em] text-pf-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {String(index + 1).padStart(2, '0')} / PROJECT
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        {index !== undefined && (
                            <span className="mb-2 block font-mono text-[10px] tracking-[0.2em] text-pf-accent uppercase">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        )}
                        <h3
                            className={`font-semibold tracking-tight transition-colors group-hover:text-pf-accent ${featured ? 'text-2xl sm:text-3xl' : 'text-lg'}`}
                        >
                            {project.title}
                        </h3>
                        {project.role && (
                            <p className="mt-1 font-mono text-[10px] tracking-widest text-pf-faint uppercase">
                                {project.role}
                            </p>
                        )}
                    </div>
                    <ArrowUpRight className="mt-1 size-5 shrink-0 text-pf-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pf-accent" />
                </div>

                {project.summary && (
                    <p className="mt-3 text-sm leading-relaxed text-pf-muted">
                        {project.summary}
                    </p>
                )}

                <div className="mt-auto pt-6">
                    {project.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {project.skills
                                .slice(0, featured ? 6 : 4)
                                .map((skill) => (
                                    <span
                                        key={skill.id}
                                        className="border border-border px-2 py-1 font-mono text-[10px] tracking-wider text-pf-muted uppercase transition-colors group-hover:border-primary/25 group-hover:text-foreground/80"
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            {project.skills.length > (featured ? 6 : 4) && (
                                <span className="border border-dashed border-border px-2 py-1 font-mono text-[10px] tracking-wider text-pf-faint uppercase">
                                    +
                                    {project.skills.length - (featured ? 6 : 4)}
                                </span>
                            )}
                        </div>
                    )}

                    <Link
                        href={show(project.slug)}
                        className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-pf-accent uppercase transition-colors hover:text-foreground"
                    >
                        View case study
                        <ArrowRight className="size-3.5" />
                    </Link>
                </div>
            </div>
        </article>
    );
}
