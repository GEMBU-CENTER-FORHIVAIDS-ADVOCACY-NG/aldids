import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    ExternalLink,
    Github,
    User,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Section } from '@/components/portfolio/section';
import { formatDateRange } from '@/lib/portfolio';
import type { Project, SeoData } from '@/types/portfolio';
import { show as showProject } from '@/routes/projects';

interface ProjectShowProps {
    project: Project;
    prevProject: string | null;
    nextProject: string | null;
    seo: SeoData;
}

export default function ProjectShow({
    project,
    prevProject,
    nextProject,
    seo,
}: ProjectShowProps) {
    const canonicalUrl = usePage().props.canonical_url;

    // JSON-LD structured data for SoftwareApplication
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: project.title,
        description:
            project.summary ||
            project.description?.replace(/<[^>]*>/g, '').slice(0, 200) ||
            '',
        url: canonicalUrl,
        applicationCategory: 'Software',
        operatingSystem: 'Web',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
        },
        ...(project.live_url && { url: project.live_url }),
    };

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
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </Head>

            {/* Back link */}
            <div className="border-b bg-muted/30">
                <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Projects
                    </Link>
                </div>
            </div>

            <Section>
                <div className="mx-auto max-w-5xl">
                    {/* Header */}
                    <div className="mb-10">
                        <div className="flex flex-wrap items-center gap-3">
                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                {project.title}
                            </h1>
                            {project.is_featured && (
                                <Badge variant="default">Featured</Badge>
                            )}
                            {project.status === 'draft' && (
                                <Badge variant="secondary">Draft</Badge>
                            )}
                        </div>

                        {project.summary && (
                            <p className="mt-4 text-lg text-muted-foreground">
                                {project.summary}
                            </p>
                        )}

                        {/* Meta info */}
                        <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                            {project.role && (
                                <span className="flex items-center gap-1.5">
                                    <User className="size-4" />
                                    {project.role}
                                </span>
                            )}
                            {project.started_at && (
                                <span className="flex items-center gap-1.5">
                                    <Calendar className="size-4" />
                                    {formatDateRange(
                                        project.started_at,
                                        project.completed_at,
                                    )}
                                </span>
                            )}
                        </div>

                        {/* Action links */}
                        <div className="mt-6 flex flex-wrap gap-3">
                            {project.live_url && (
                                <Button asChild>
                                    <a
                                        href={project.live_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <ExternalLink className="mr-2 size-4" />
                                        Live Demo
                                    </a>
                                </Button>
                            )}
                            {project.repo_url && (
                                <Button asChild variant="outline">
                                    <a
                                        href={project.repo_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <Github className="mr-2 size-4" />
                                        Source Code
                                    </a>
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Thumbnail */}
                    {project.thumbnail_url && (
                        <div className="mb-10 overflow-hidden rounded-xl border bg-muted">
                            <img
                                src={project.thumbnail_url}
                                alt={project.title}
                                className="w-full object-cover"
                            />
                        </div>
                    )}

                    {/* Video */}
                    {project.video_url && (
                        <div className="mb-10 overflow-hidden rounded-xl border bg-muted">
                            <iframe
                                src={project.video_url}
                                title={project.title}
                                className="aspect-video w-full"
                                allowFullScreen
                            />
                        </div>
                    )}

                    {/* Tech Stack */}
                    {project.skills.length > 0 && (
                        <div className="mb-10">
                            <h2 className="text-xl font-semibold">
                                Tech Stack
                            </h2>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {project.skills.map((skill) => (
                                    <Badge key={skill.id} variant="secondary">
                                        {skill.name}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {project.description && (
                        <div className="mb-10">
                            <h2 className="text-xl font-semibold">
                                Description
                            </h2>
                            <div
                                className="prose prose-sm dark:prose-invert mt-3 max-w-none text-muted-foreground"
                                dangerouslySetInnerHTML={{
                                    __html: project.description,
                                }}
                            />
                        </div>
                    )}

                    {/* Gallery */}
                    {project.images && project.images.length > 0 && (
                        <div className="mb-10">
                            <h2 className="text-xl font-semibold">Gallery</h2>
                            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                {project.images.map((image) => (
                                    <Card
                                        key={image.id}
                                        className="overflow-hidden"
                                    >
                                        <img
                                            src={`/storage/${image.path}`}
                                            alt={image.caption || project.title}
                                            className="w-full object-cover"
                                            loading="lazy"
                                        />
                                        {image.caption && (
                                            <CardContent className="p-3">
                                                <p className="text-sm text-muted-foreground">
                                                    {image.caption}
                                                </p>
                                            </CardContent>
                                        )}
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Project Navigation */}
                    {(prevProject || nextProject) && (
                        <div className="mt-12 flex items-center justify-between border-t pt-8">
                            {prevProject ? (
                                <Button asChild variant="outline">
                                    <Link href={showProject(prevProject)}>
                                        <ArrowLeft className="mr-2 size-4" />
                                        Previous
                                    </Link>
                                </Button>
                            ) : (
                                <div />
                            )}
                            {nextProject ? (
                                <Button asChild variant="outline">
                                    <Link href={showProject(nextProject)}>
                                        Next
                                        <ArrowRight className="ml-2 size-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <div />
                            )}
                        </div>
                    )}
                </div>
            </Section>
        </>
    );
}
