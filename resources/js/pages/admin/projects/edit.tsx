import { Head, router } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import {
    Calendar,
    Code,
    Hash,
    Image as ImageIcon,
    Link as LinkIcon,
    Star,
    Trash2,
    Type,
    Upload,
    Video,
} from 'lucide-react';
import { AdminFormActions } from '@/components/admin/admin-form-actions';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useState } from 'react';
import { AdminIconTile } from '@/components/admin/admin-icon-tile';

interface Skill {
    id: number;
    name: string;
    category: string | null;
}

interface ProjectImage {
    id: number;
    path: string;
    caption: string | null;
    sort_order: number;
}

interface ProjectEditProps {
    project: {
        id: number;
        title: string;
        slug: string;
        summary: string | null;
        description: string | null;
        thumbnail: string | null;
        thumbnail_url: string | null;
        live_url: string | null;
        repo_url: string | null;
        video_url: string | null;
        role: string | null;
        status: string;
        is_featured: boolean;
        started_at: string | null;
        completed_at: string | null;
        images: ProjectImage[];
        skills: { id: number; name: string }[];
    };
    skills: Skill[];
}

export default function ProjectsEdit({ project, skills }: ProjectEditProps) {
    const [deleteImageId, setDeleteImageId] = useState<number | null>(null);
    const [removeThumbnailOpen, setRemoveThumbnailOpen] = useState(false);

    const form = useForm({
        title: project.title,
        summary: project.summary || '',
        description: project.description || '',
        live_url: project.live_url || '',
        repo_url: project.repo_url || '',
        video_url: project.video_url || '',
        role: project.role || '',
        status: project.status,
        is_featured: project.is_featured,
        started_at: project.started_at ? project.started_at.split('T')[0] : '',
        completed_at: project.completed_at
            ? project.completed_at.split('T')[0]
            : '',
        skill_ids: project.skills.map((s) => s.id),
    });

    const thumbnailForm = useForm({
        thumbnail: null as File | null,
    });

    const imageForm = useForm({
        image: null as File | null,
        caption: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(`/admin/projects/${project.id}`, {
            preserveScroll: true,
        });
    };

    const handleThumbnailUpload = (e: React.FormEvent) => {
        e.preventDefault();
        thumbnailForm.post(`/admin/projects/${project.id}/thumbnail`, {
            preserveScroll: true,
            onSuccess: () => thumbnailForm.reset('thumbnail'),
        });
    };

    const handleSetAsMainImage = (imageId: number) => {
        router.post(
            `/admin/projects/${project.id}/thumbnail`,
            { image_id: imageId },
            { preserveScroll: true },
        );
    };

    const handleRemoveThumbnail = () => {
        router.delete(`/admin/projects/${project.id}/thumbnail`, {
            preserveScroll: true,
        });
        setRemoveThumbnailOpen(false);
    };

    const handleImageUpload = (e: React.FormEvent) => {
        e.preventDefault();
        imageForm.post(`/admin/projects/${project.id}/images`, {
            preserveScroll: true,
            onSuccess: () => imageForm.reset('caption'),
        });
    };

    const handleDeleteImage = (id: number) => {
        router.delete(`/admin/projects/images/${id}`, {
            preserveScroll: true,
        });
        setDeleteImageId(null);
    };

    const groupedSkills = skills.reduce(
        (acc, skill) => {
            const category = skill.category || 'Uncategorized';
            if (!acc[category]) acc[category] = [];
            acc[category].push(skill);
            return acc;
        },
        {} as Record<string, Skill[]>,
    );

    return (
        <>
            <Head title={`Edit ${project.title}`} />

            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Edit"
                    title={`Edit ${project.title}`}
                    description="Update project details"
                    backHref="/admin/projects"
                />

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={Type} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Basic Information
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Title, summary, and description
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Title *</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    value={form.title}
                                    onChange={form.handleChange}
                                    required
                                    placeholder="My Awesome Project"
                                />
                                <InputError message={form.errors.title} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="summary">Summary</Label>
                                <Textarea
                                    id="summary"
                                    name="summary"
                                    value={form.summary}
                                    onChange={form.handleChange}
                                    rows={2}
                                    placeholder="Short description shown on project cards"
                                />
                                <InputError message={form.errors.summary} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    name="description"
                                    value={form.description}
                                    onChange={form.handleChange}
                                    rows={6}
                                    placeholder="Detailed description (supports markdown)"
                                />
                                <InputError message={form.errors.description} />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Links & Media */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={LinkIcon} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Links & Media
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Live URL, repository, and video
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="live_url">Live URL</Label>
                                    <Input
                                        id="live_url"
                                        name="live_url"
                                        type="url"
                                        value={form.live_url}
                                        onChange={form.handleChange}
                                        placeholder="https://example.com"
                                    />
                                    <InputError
                                        message={form.errors.live_url}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="repo_url">
                                        Repository URL
                                    </Label>
                                    <Input
                                        id="repo_url"
                                        name="repo_url"
                                        type="url"
                                        value={form.repo_url}
                                        onChange={form.handleChange}
                                        placeholder="https://github.com/..."
                                    />
                                    <InputError
                                        message={form.errors.repo_url}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="video_url">Video URL</Label>
                                <div className="relative">
                                    <Video className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="video_url"
                                        name="video_url"
                                        type="url"
                                        value={form.video_url}
                                        onChange={form.handleChange}
                                        className="pl-10"
                                        placeholder="https://youtube.com/..."
                                    />
                                </div>
                                <InputError message={form.errors.video_url} />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Role & Dates */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={Calendar} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Role & Timeline
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Your role and project dates
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="role">Your Role</Label>
                                <Input
                                    id="role"
                                    name="role"
                                    value={form.role}
                                    onChange={form.handleChange}
                                    placeholder="Full Stack Developer"
                                />
                                <InputError message={form.errors.role} />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="started_at">
                                        Start Date
                                    </Label>
                                    <Input
                                        id="started_at"
                                        name="started_at"
                                        type="date"
                                        value={form.started_at}
                                        onChange={form.handleChange}
                                    />
                                    <InputError
                                        message={form.errors.started_at}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="completed_at">
                                        End Date
                                    </Label>
                                    <Input
                                        id="completed_at"
                                        name="completed_at"
                                        type="date"
                                        value={form.completed_at}
                                        onChange={form.handleChange}
                                    />
                                    <InputError
                                        message={form.errors.completed_at}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Status & Featured */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={Star} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Status & Visibility
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Publish status and featured flag
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="status">Status</Label>
                                <Select
                                    value={form.status}
                                    onValueChange={(value) =>
                                        form.setData('status', value)
                                    }
                                >
                                    <SelectTrigger id="status">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="draft">
                                            Draft
                                        </SelectItem>
                                        <SelectItem value="published">
                                            Published
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={form.errors.status} />
                            </div>

                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="is_featured"
                                    checked={form.is_featured}
                                    onCheckedChange={(checked) =>
                                        form.setData(
                                            'is_featured',
                                            checked as boolean,
                                        )
                                    }
                                />
                                <Label
                                    htmlFor="is_featured"
                                    className="flex items-center gap-1"
                                >
                                    <Star className="size-3" />
                                    Featured project
                                </Label>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Tech Stack */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={Code} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Tech Stack
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Select skills used in this project
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="max-h-60 space-y-3 overflow-y-auto rounded-lg border p-4">
                                {Object.entries(groupedSkills).map(
                                    ([category, categorySkills]) => (
                                        <div key={category}>
                                            <p className="mb-2 flex items-center gap-1 text-xs font-medium text-muted-foreground uppercase">
                                                <Hash className="size-3" />
                                                {category}
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {categorySkills.map((skill) => (
                                                    <label
                                                        key={skill.id}
                                                        className="flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-sm hover:bg-accent"
                                                    >
                                                        <Checkbox
                                                            checked={form.skill_ids.includes(
                                                                skill.id,
                                                            )}
                                                            onCheckedChange={(
                                                                checked,
                                                            ) => {
                                                                if (checked) {
                                                                    form.setData(
                                                                        'skill_ids',
                                                                        [
                                                                            ...form.skill_ids,
                                                                            skill.id,
                                                                        ],
                                                                    );
                                                                } else {
                                                                    form.setData(
                                                                        'skill_ids',
                                                                        form.skill_ids.filter(
                                                                            (
                                                                                id,
                                                                            ) =>
                                                                                id !==
                                                                                skill.id,
                                                                        ),
                                                                    );
                                                                }
                                                            }}
                                                            className="scale-75"
                                                        />
                                                        {skill.name}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>
                            <InputError message={form.errors.skill_ids} />
                        </CardContent>
                    </Card>

                    <AdminFormActions
                        processing={form.processing}
                        submitLabel="Save changes"
                        cancelHref="/admin/projects"
                    />
                </form>

                {/* Main Image (Thumbnail) */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <AdminIconTile icon={ImageIcon} />
                            <div>
                                <CardTitle className="text-lg">
                                    Main Image
                                </CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Shown on the /projects listing cards and
                                    at the top of this project's page.
                                    Separate from the gallery below — or use
                                    &ldquo;Set as main&rdquo; on a gallery
                                    image instead of uploading again.
                                </p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {project.thumbnail_url ? (
                            <div className="relative max-w-md overflow-hidden border border-border">
                                <img
                                    src={project.thumbnail_url}
                                    alt={project.title}
                                    className="aspect-video w-full object-cover"
                                />
                                <span className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 text-xs text-white">
                                    Current main image
                                </span>
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                No main image yet — this project card on
                                /projects currently shows a placeholder.
                            </p>
                        )}

                        <div className="grid gap-2">
                            <Label htmlFor="thumbnail">
                                Upload main image
                            </Label>
                            <form
                                onSubmit={handleThumbnailUpload}
                                className="flex flex-wrap gap-2"
                            >
                                <Input
                                    id="thumbnail"
                                    type="file"
                                    accept="image/*"
                                    className="max-w-sm"
                                    onChange={(e) =>
                                        thumbnailForm.setData(
                                            'thumbnail',
                                            e.target.files?.[0] || null,
                                        )
                                    }
                                />
                                <Button
                                    type="submit"
                                    disabled={thumbnailForm.processing}
                                >
                                    <Upload className="size-4" />
                                    {project.thumbnail_url
                                        ? 'Replace'
                                        : 'Upload'}
                                </Button>
                                {project.thumbnail_url && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() =>
                                            setRemoveThumbnailOpen(true)
                                        }
                                    >
                                        <Trash2 className="size-4" />
                                        Remove
                                    </Button>
                                )}
                            </form>
                            <InputError
                                message={thumbnailForm.errors.thumbnail}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Image Gallery */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <AdminIconTile icon={ImageIcon} />
                            <div>
                                <CardTitle className="text-lg">
                                    Gallery Images
                                </CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Upload and manage project screenshots
                                </p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {project.images.length > 0 && (
                            <div className="grid gap-4 sm:grid-cols-3">
                                {project.images.map((image) => (
                                    <div
                                        key={image.id}
                                        className="relative overflow-hidden border border-border"
                                    >
                                        <img
                                            src={`/storage/${image.path}`}
                                            alt={image.caption || ''}
                                            className="aspect-video w-full object-cover"
                                        />
                                        <Button
                                            variant="destructive"
                                            size="icon"
                                            className="absolute top-2 right-2 size-8"
                                            onClick={() =>
                                                setDeleteImageId(image.id)
                                            }
                                            aria-label="Remove image"
                                            title="Remove image"
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                        {project.thumbnail ===
                                        image.path ? (
                                            <span className="absolute top-2 left-2 bg-black/60 px-2 py-1 text-xs text-white">
                                                Main image
                                            </span>
                                        ) : (
                                            <Button
                                                size="sm"
                                                className="absolute top-2 left-2 bg-black/60 text-white hover:bg-black/80"
                                                onClick={() =>
                                                    handleSetAsMainImage(
                                                        image.id,
                                                    )
                                                }
                                            >
                                                Set as main
                                            </Button>
                                        )}
                                        {image.caption && (
                                            <p className="absolute right-0 bottom-0 left-0 bg-black/60 p-2 text-xs text-white">
                                                {image.caption}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        <form
                            onSubmit={handleImageUpload}
                            className="flex gap-2"
                        >
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    imageForm.setData(
                                        'image',
                                        e.target.files?.[0] || null,
                                    )
                                }
                            />
                            <Input
                                placeholder="Caption"
                                value={imageForm.caption}
                                onChange={imageForm.handleChange}
                                name="caption"
                                className="max-w-[200px]"
                            />
                            <Button
                                type="submit"
                                disabled={imageForm.processing}
                            >
                                <Upload className="size-4" />
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <ConfirmDialog
                    open={removeThumbnailOpen}
                    onOpenChange={(open) => !open && setRemoveThumbnailOpen(false)}
                    title="Remove Main Image"
                    description="Are you sure you want to remove this project's main image? The project card on /projects will show a placeholder until a new one is uploaded."
                    confirmLabel="Remove"
                    variant="destructive"
                    onConfirm={handleRemoveThumbnail}
                />

                <ConfirmDialog
                    open={deleteImageId !== null}
                    onOpenChange={(open) => !open && setDeleteImageId(null)}
                    title="Delete Image"
                    description="Are you sure you want to delete this image?"
                    confirmLabel="Delete"
                    variant="destructive"
                    onConfirm={() =>
                        deleteImageId !== null &&
                        handleDeleteImage(deleteImageId)
                    }
                />
            </div>
        </>
    );
}

ProjectsEdit.layout = {
    breadcrumbs: [
        { title: 'Projects', href: '/admin/projects' },
        { title: 'Edit Project', href: '/admin/projects' },
    ],
};
