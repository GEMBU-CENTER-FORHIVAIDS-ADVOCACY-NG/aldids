import { Head, router } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { Link } from '@inertiajs/react';
import { Eye, EyeOff, ExternalLink, Link2, Plus, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { EmptyState } from '@/components/admin/empty-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

interface SocialLink {
    id: number;
    platform: string;
    url: string;
    icon: string | null;
    sort_order: number;
    is_visible: boolean;
}

interface SocialLinksIndexProps {
    socialLinks: SocialLink[];
}

export default function SocialLinksIndex({
    socialLinks,
}: SocialLinksIndexProps) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);

    const form = useForm({
        platform: '',
        url: '',
        icon: '',
        is_visible: true,
    });

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/admin/social-links', {
            onSuccess: () => {
                form.reset();
                setShowForm(false);
            },
        });
    };

    const handleDelete = (id: number) => {
        router.delete(`/admin/social-links/${id}`, {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <>
            <Head title="Social Links" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Heading
                        title="Social Links"
                        description="Manage your social media links"
                    />
                    <Button onClick={() => setShowForm(!showForm)}>
                        <Plus className="mr-2 size-4" />
                        {showForm ? 'Cancel' : 'Add Link'}
                    </Button>
                </div>

                {showForm && (
                    <Card className="border-primary/20">
                        <CardContent className="pt-6">
                            <form onSubmit={handleCreate} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="platform">
                                            Platform *
                                        </Label>
                                        <Input
                                            id="platform"
                                            value={form.platform}
                                            onChange={form.handleChange}
                                            name="platform"
                                            required
                                            placeholder="GitHub"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="icon">Icon</Label>
                                        <Input
                                            id="icon"
                                            value={form.icon}
                                            onChange={form.handleChange}
                                            name="icon"
                                            placeholder="icon-name"
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="url">URL *</Label>
                                    <Input
                                        id="url"
                                        type="url"
                                        value={form.url}
                                        onChange={form.handleChange}
                                        name="url"
                                        required
                                        placeholder="https://github.com/username"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        id="is_visible"
                                        checked={form.is_visible}
                                        onCheckedChange={(checked) =>
                                            form.setData(
                                                'is_visible',
                                                checked as boolean,
                                            )
                                        }
                                    />
                                    <Label htmlFor="is_visible">
                                        Visible on portfolio
                                    </Label>
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        type="submit"
                                        disabled={form.processing}
                                    >
                                        {form.processing
                                            ? 'Saving...'
                                            : 'Create Link'}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setShowForm(false)}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {socialLinks.length === 0 ? (
                    <EmptyState
                        title="No social links yet"
                        description="Add your first social link."
                        actionLabel="Add Link"
                        actionHref="/admin/social-links/create"
                    />
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {socialLinks.map((link) => (
                            <Card
                                key={link.id}
                                className="group transition-all hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <CardContent className="p-5">
                                    <div className="space-y-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-950">
                                                <Link2 className="size-5 text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    asChild
                                                    className="h-7 w-7"
                                                >
                                                    <Link
                                                        href={`/admin/social-links/${link.id}`}
                                                        title="Edit"
                                                    >
                                                        <Eye className="size-3.5" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-7 w-7"
                                                    onClick={() =>
                                                        setDeleteId(link.id)
                                                    }
                                                    title="Delete"
                                                >
                                                    <Trash2 className="size-3.5 text-destructive" />
                                                </Button>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="font-semibold">
                                                {link.platform}
                                            </p>
                                            <a
                                                href={link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-1 flex items-center gap-1 truncate text-xs text-muted-foreground transition-colors hover:text-primary"
                                            >
                                                <ExternalLink className="size-3 shrink-0" />
                                                {link.url}
                                            </a>
                                        </div>
                                        <div>
                                            {link.is_visible ? (
                                                <Badge
                                                    variant="default"
                                                    className="text-xs"
                                                >
                                                    <Eye className="mr-1 size-3" />
                                                    Visible
                                                </Badge>
                                            ) : (
                                                <Badge
                                                    variant="secondary"
                                                    className="text-xs"
                                                >
                                                    <EyeOff className="mr-1 size-3" />
                                                    Hidden
                                                </Badge>
                                            )}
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
                    title="Delete Link"
                    description="Are you sure?"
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

SocialLinksIndex.layout = {
    breadcrumbs: [{ title: 'Social Links', href: '/admin/social-links' }],
};
