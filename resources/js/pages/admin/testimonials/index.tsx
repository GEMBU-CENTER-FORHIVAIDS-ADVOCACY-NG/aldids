import { Head, router } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { Link } from '@inertiajs/react';
import { Eye, EyeOff, MessageSquare, Plus, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { EmptyState } from '@/components/admin/empty-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';

interface Testimonial {
    id: number;
    author_name: string;
    author_role: string | null;
    avatar: string | null;
    quote: string;
    is_visible: boolean;
    sort_order: number;
}

interface TestimonialsIndexProps {
    testimonials: Testimonial[];
}

export default function TestimonialsIndex({
    testimonials,
}: TestimonialsIndexProps) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);

    const form = useForm({
        author_name: '',
        author_role: '',
        quote: '',
        is_visible: true,
    });

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/admin/testimonials', {
            onSuccess: () => {
                form.reset();
                setShowForm(false);
            },
        });
    };

    const handleDelete = (id: number) => {
        router.delete(`/admin/testimonials/${id}`, {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <>
            <Head title="Testimonials" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Heading
                        title="Testimonials"
                        description="Manage client testimonials"
                    />
                    <Button onClick={() => setShowForm(!showForm)}>
                        <Plus className="mr-2 size-4" />
                        {showForm ? 'Cancel' : 'Add Testimonial'}
                    </Button>
                </div>

                {showForm && (
                    <Card className="border-primary/20">
                        <CardContent className="pt-6">
                            <form onSubmit={handleCreate} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="author_name">
                                            Name *
                                        </Label>
                                        <Input
                                            id="author_name"
                                            value={form.author_name}
                                            onChange={form.handleChange}
                                            name="author_name"
                                            required
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="author_role">
                                            Role
                                        </Label>
                                        <Input
                                            id="author_role"
                                            value={form.author_role}
                                            onChange={form.handleChange}
                                            name="author_role"
                                            placeholder="CEO at Company"
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="quote">Quote *</Label>
                                    <Textarea
                                        id="quote"
                                        value={form.quote}
                                        onChange={form.handleChange}
                                        name="quote"
                                        rows={3}
                                        required
                                        placeholder="Working with..."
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
                                            : 'Create Testimonial'}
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

                {testimonials.length === 0 ? (
                    <EmptyState
                        title="No testimonials yet"
                        description="Add your first testimonial."
                        actionLabel="Add Testimonial"
                        actionHref="/admin/testimonials/create"
                    />
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {testimonials.map((t) => (
                            <Card
                                key={t.id}
                                className="group transition-all hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <CardContent className="p-5">
                                    <div className="space-y-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950">
                                                <MessageSquare className="size-5 text-amber-600 dark:text-amber-400" />
                                            </div>
                                            <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    asChild
                                                    className="h-7 w-7"
                                                >
                                                    <Link
                                                        href={`/admin/testimonials/${t.id}`}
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
                                                        setDeleteId(t.id)
                                                    }
                                                    title="Delete"
                                                >
                                                    <Trash2 className="size-3.5 text-destructive" />
                                                </Button>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="line-clamp-3 text-sm text-muted-foreground italic">
                                                &ldquo;{t.quote}&rdquo;
                                            </p>
                                            <div className="mt-3 flex items-center gap-2">
                                                <p className="text-sm font-semibold">
                                                    {t.author_name}
                                                </p>
                                                {t.author_role && (
                                                    <p className="text-xs text-muted-foreground">
                                                        · {t.author_role}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div>
                                            {t.is_visible ? (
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
                    title="Delete Testimonial"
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

TestimonialsIndex.layout = {
    breadcrumbs: [{ title: 'Testimonials', href: '/admin/testimonials' }],
};
