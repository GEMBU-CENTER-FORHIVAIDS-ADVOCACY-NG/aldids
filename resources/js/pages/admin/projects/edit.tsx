import { Head, Link, router } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import {
    ArrowLeft,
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
import Heading from '@/components/heading';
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
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/projects">
                            <ArrowLeft className="size-4" />
                        </Link>
                    </Button>
                    <Heading
                        title={`Edit ${project.title}`}
                        description="Update project details"
                    />
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                                    <Type className="size-5 text-blue-600 dark:text-blue-400" />
                                </div>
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
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950">
                                    <LinkIcon className="size-5 text-emerald-600 dark:text-emerald-400" />
                                </div>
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
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-950">
                                    <Calendar className="size-5 text-purple-600 dark:text-purple-400" />
                                </div>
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
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950">
                                    <Star className="size-5 text-amber-600 dark:text-amber-400" />
                                </div>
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
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-50 dark:bg-cyan-950">
                                    <Code className="size-5 text-cyan-600 dark:text-cyan-400" />
                                </div>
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

                    <div className="flex items-center gap-4">
                        <Button type="submit" disabled={form.processing}>
                            {form.processing ? 'Saving...' : 'Update Project'}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href="/admin/projects">Cancel</Link>
                        </Button>
                    </div>
                </form>

                {/* Image Gallery */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 dark:bg-rose-950">
                                <ImageIcon className="size-5 text-rose-600 dark:text-rose-400" />
                            </div>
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
                                        className="group relative overflow-hidden rounded-lg border"
                                    >
                                        <img
                                            src={`/storage/${image.path}`}
                                            alt={image.caption || ''}
                                            className="aspect-video w-full object-cover"
                                        />
                                        <Button
                                            variant="destructive"
                                            size="icon"
                                            className="absolute top-2 right-2 opacity-0 transition-opacity group-hover:opacity-100"
                                            onClick={() =>
                                                setDeleteImageId(image.id)
                                            }
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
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
