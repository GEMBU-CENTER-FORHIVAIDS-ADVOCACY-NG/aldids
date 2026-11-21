import { Head, router } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { ExternalLink, Eye, ImageOff, Plus, Trash2 } from 'lucide-react';
import { FeaturedBadge, StatusBadge } from '@/components/admin/admin-badges';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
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
                <AdminPageHeader
                    eyebrow="Content"
                    title="Projects"
                    description="Manage your portfolio projects"
                    actions={
                        <Button asChild>
                            <Link href="/admin/projects/create">
                                <Plus className="size-4" />
                                Add Project
                            </Link>
                        </Button>
                    }
                />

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
                                className="admin-card overflow-hidden"
                            >
                                {/* Thumbnail */}
                                <div className="relative aspect-video overflow-hidden bg-muted">
                                    {project.thumbnail ? (
                                        <img
                                            src={`/storage/${project.thumbnail}`}
                                            alt={project.title}
                                            className="size-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex size-full items-center justify-center">
                                            <ImageOff className="size-8 text-muted-foreground/50" />
                                        </div>
                                    )}
                                    {/* Status overlay */}
                                    <div className="absolute top-3 right-3">
                                        <StatusBadge status={project.status} />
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
                                                    <FeaturedBadge />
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
                                        <div className="admin-inline-actions border-t pt-2">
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
                                                    aria-label="View live"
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
                                                    aria-label="Edit"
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
                                                aria-label="Delete"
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
