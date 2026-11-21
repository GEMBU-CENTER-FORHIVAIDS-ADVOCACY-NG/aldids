import { Head, router } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { ExternalLink, Eye, ImageOff, Plus, Star, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/admin/empty-state';
import { useState } from 'react';

interface Project {
    id: number;
    title: string;
    slug: string;
    status: string;
    is_featured: boolean;
    thumbnail: string | null;
    created_at: string;
}

interface ProjectsIndexProps {
    projects: Project[];
}

export default function ProjectsIndex({ projects }: ProjectsIndexProps) {
    const [deleteId, setDeleteId] = useState<number | null>(null);

    const handleDelete = (id: number) => {
        router.delete(`/admin/projects/${id}`, {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <>
            <Head title="Projects" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Heading
                        title="Projects"
                        description="Manage your portfolio projects"
                    />
                    <Button asChild>
                        <Link href="/admin/projects/create">
                            <Plus className="mr-2 size-4" />
                            Add Project
                        </Link>
                    </Button>
                </div>

                {projects.length === 0 ? (
                    <EmptyState
                        title="No projects yet"
                        description="Create your first project to showcase your work."
                        actionLabel="Add Project"
                        actionHref="/admin/projects/create"
                    />
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project) => (
                            <Card
                                key={project.id}
                                className="group overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lg"
                            >
                                {/* Thumbnail */}
                                <div className="relative aspect-video overflow-hidden bg-muted">
                                    {project.thumbnail ? (
                                        <img
                                            src={`/storage/${project.thumbnail}`}
                                            alt={project.title}
                                            className="size-full object-cover transition-transform group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex size-full items-center justify-center">
                                            <ImageOff className="size-8 text-muted-foreground/50" />
                                        </div>
                                    )}
                                    {/* Status overlay */}
                                    <div className="absolute top-3 right-3">
                                        <Badge
                                            variant={
                                                project.status === 'published'
                                                    ? 'default'
                                                    : 'secondary'
                                            }
                                            className="shadow-sm"
                                        >
                                            {project.status}
                                        </Badge>
                                    </div>
                                </div>

                                <CardContent className="p-4">
                                    <div className="space-y-3">
                                        {/* Title & badges */}
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="truncate font-semibold">
                                                    {project.title}
                                                </h3>
                                                {project.is_featured && (
                                                    <Badge
                                                        variant="secondary"
                                                        className="shrink-0"
                                                    >
                                                        <Star className="mr-1 size-3" />
                                                        Featured
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                {project.slug}
                                            </p>
                                        </div>

                                        {/* Date */}
                                        <p className="text-xs text-muted-foreground">
                                            Added{' '}
                                            {new Date(
                                                project.created_at,
                                            ).toLocaleDateString()}
                                        </p>

                                        {/* Actions */}
                                        <div className="flex items-center gap-1 border-t pt-2">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                                className="h-8 w-8"
                                            >
                                                <a
                                                    href={`/${project.slug}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    title="View live"
                                                >
                                                    <ExternalLink className="size-3.5" />
                                                </a>
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                                className="h-8 w-8"
                                            >
                                                <Link
                                                    href={`/admin/projects/${project.id}`}
                                                    title="Edit"
                                                >
                                                    <Eye className="size-3.5" />
                                                </Link>
                                            </Button>
                                            <div className="flex-1" />
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-destructive"
                                                onClick={() =>
                                                    setDeleteId(project.id)
                                                }
                                                title="Delete"
                                            >
                                                <Trash2 className="size-3.5" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                <ConfirmDialog
                    open={deleteId !== null}
                    onOpenChange={(open) => !open && setDeleteId(null)}
                    title="Delete Project"
                    description="Are you sure you want to delete this project? This action cannot be undone."
                    confirmLabel="Delete"
                    variant="destructive"
                    onConfirm={() =>
                        deleteId !== null && handleDelete(deleteId)
                    }
                />
            </div>
        </>
    );
}

ProjectsIndex.layout = {
    breadcrumbs: [{ title: 'Projects', href: '/admin/projects' }],
};
