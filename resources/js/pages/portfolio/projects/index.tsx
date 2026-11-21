import { Head, Link, router, usePage } from '@inertiajs/react';
import { Filter, Search, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProjectCard } from '@/components/portfolio/project-card';
import { Section } from '@/components/portfolio/section';
import { FadeIn, StaggerChildren } from '@/components/portfolio/animation';
import {
    GridBackground,
    GlowOrb,
} from '@/components/portfolio/background-grid';
import type { Paginated, Project, SeoData, Skill } from '@/types/portfolio';
import { index as projectsIndex } from '@/routes/projects';

type SkillsByCategory = Record<string, Skill[]>;

interface ProjectsIndexProps {
    projects: Paginated<Project>;
    categories: SkillsByCategory;
    filters: { search: string; skill: string };
    seo: SeoData;
}

export default function ProjectsIndex({
    projects,
    categories,
    filters,
    seo,
}: ProjectsIndexProps) {
    const canonicalUrl = usePage().props.canonical_url;
    const [search, setSearch] = useState(filters.search);
    const [selectedSkill, setSelectedSkill] = useState<string>(filters.skill);
    const [showFilters, setShowFilters] = useState(false);

    const allSkills = Object.values(categories).flat();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            projectsIndex(),
            { search, skill: selectedSkill, page: 1 },
            { replace: true, preserveState: true },
        );
    };

    const handleSkillFilter = (skillName: string) => {
        const newSkill = selectedSkill === skillName ? '' : skillName;
        setSelectedSkill(newSkill);
        router.get(
            projectsIndex(),
            { search, skill: newSkill, page: 1 },
            { replace: true, preserveState: true },
        );
    };

    const hasActiveFilters = search || selectedSkill;

    return (
        <>
            <Head>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta property="og:title" content={seo.title} />
                <meta property="og:description" content={seo.description} />
                {seo.ogImage && (
                    <meta property="og:image" content={seo.ogImage} />
                )}
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonicalUrl} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={seo.title} />
                <meta name="twitter:description" content={seo.description} />
                {seo.ogImage && (
                    <meta name="twitter:image" content={seo.ogImage} />
                )}
                <link rel="canonical" href={canonicalUrl} />
            </Head>

            {/* ===== Hero Banner ===== */}
            <section className="relative overflow-hidden border-b bg-muted/20 py-16 sm:py-20">
                <GridBackground />
                <GlowOrb className="-top-24 -right-24" size="300px" />
                <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <FadeIn>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                            <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
                                My Projects
                            </span>
                        </h1>
                        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                            A curated collection of work spanning web apps,
                            tools, and creative experiments.
                        </p>
                    </FadeIn>

                    {/* Search Bar */}
                    <FadeIn delay={200}>
                        <form
                            onSubmit={handleSearch}
                            className="mx-auto mt-8 flex max-w-lg gap-2"
                        >
                            <div className="relative flex-1">
                                <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground/50" />
                                <Input
                                    type="search"
                                    placeholder="Search projects..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="border-border/50 bg-background/80 pl-11 backdrop-blur-sm"
                                />
                            </div>
                            <Button
                                type="submit"
                                className="shadow-lg shadow-primary/10"
                            >
                                Search
                            </Button>
                        </form>
                    </FadeIn>
                </div>
            </section>

            <Section>
                {/* Filters Bar */}
                <div className="mb-10">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowFilters(!showFilters)}
                                className="gap-2"
                            >
                                <Filter className="size-3.5" />
                                Filters
                                {hasActiveFilters && (
                                    <span className="ml-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                        {selectedSkill ? 1 : 0}
                                    </span>
                                )}
                            </Button>
                            {hasActiveFilters && (
                                <button
                                    onClick={() => {
                                        setSelectedSkill('');
                                        setSearch('');
                                        router.get(
                                            projectsIndex(),
                                            { page: 1 },
                                            {
                                                replace: true,
                                                preserveState: true,
                                            },
                                        );
                                    }}
                                    className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    <X className="size-3" />
                                    Clear all
                                </button>
                            )}
                            <span className="text-sm text-muted-foreground">
                                {projects.total} project
                                {projects.total !== 1 ? 's' : ''}
                            </span>
                        </div>
                    </div>

                    {/* Skill filter chips */}
                    {showFilters && allSkills.length > 0 && (
                        <FadeIn>
                            <div className="mt-4 flex flex-wrap gap-2">
                                <button
                                    onClick={() => handleSkillFilter('')}
                                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                                        !selectedSkill
                                            ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                                            : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
                                    }`}
                                >
                                    All
                                </button>
                                {allSkills.map((skill) => (
                                    <button
                                        key={skill.id}
                                        onClick={() =>
                                            handleSkillFilter(skill.name)
                                        }
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                                            selectedSkill === skill.name
                                                ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                                                : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
                                        }`}
                                    >
                                        {skill.icon && (
                                            <span className="text-xs">
                                                {skill.icon}
                                            </span>
                                        )}
                                        {skill.name}
                                    </button>
                                ))}
                            </div>
                        </FadeIn>
                    )}
                </div>

                {/* Projects Grid */}
                {projects.data.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <StaggerChildren>
                            {projects.data.map((project) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                />
                            ))}
                        </StaggerChildren>
                    </div>
                ) : (
                    <FadeIn>
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="rounded-full bg-muted/50 p-6">
                                <Search className="size-8 text-muted-foreground/40" />
                            </div>
                            <h3 className="mt-6 text-lg font-semibold">
                                No projects found
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Try adjusting your search or filter criteria.
                            </p>
                            {hasActiveFilters && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="mt-4"
                                    onClick={() => {
                                        setSelectedSkill('');
                                        setSearch('');
                                        router.get(
                                            projectsIndex(),
                                            { page: 1 },
                                            {
                                                replace: true,
                                                preserveState: true,
                                            },
                                        );
                                    }}
                                >
                                    <X className="mr-2 size-3" />
                                    Clear Filters
                                </Button>
                            )}
                        </div>
                    </FadeIn>
                )}

                {/* Pagination */}
                {projects.last_page > 1 && (
                    <FadeIn>
                        <div className="mt-12 flex items-center justify-center gap-3">
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={!projects.prev_page_url}
                                asChild
                            >
                                <Link
                                    href={projects.prev_page_url || '#'}
                                    preserveScroll
                                >
                                    <X className="mr-1.5 size-3 rotate-180" />
                                    Previous
                                </Link>
                            </Button>
                            <div className="flex items-center gap-1.5 rounded-lg border bg-background px-4 py-2">
                                {Array.from(
                                    { length: projects.last_page },
                                    (_, i) => i + 1,
                                )
                                    .filter((page) => {
                                        if (projects.last_page <= 7)
                                            return true;
                                        if (
                                            page === 1 ||
                                            page === projects.last_page
                                        )
                                            return true;
                                        if (
                                            Math.abs(
                                                page - projects.current_page,
                                            ) <= 1
                                        )
                                            return true;
                                        return false;
                                    })
                                    .map((page, idx, arr) => (
                                        <span
                                            key={page}
                                            className={`flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                                                page === projects.current_page
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'text-muted-foreground hover:text-foreground'
                                            }`}
                                        >
                                            {idx > 0 &&
                                                arr[idx - 1] !== page - 1 && (
                                                    <span className="text-muted-foreground/40 select-none">
                                                        …
                                                    </span>
                                                )}
                                            {page}
                                        </span>
                                    ))}
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={!projects.next_page_url}
                                asChild
                            >
                                <Link
                                    href={projects.next_page_url || '#'}
                                    preserveScroll
                                >
                                    Next
                                    <X className="ml-1.5 size-3 rotate-180" />
                                </Link>
                            </Button>
                        </div>
                    </FadeIn>
                )}
            </Section>
        </>
    );
}
