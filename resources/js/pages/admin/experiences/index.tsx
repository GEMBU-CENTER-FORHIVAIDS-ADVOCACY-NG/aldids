import { Head, router } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { Link } from '@inertiajs/react';
import { Building2, Calendar, Eye, MapPin, Plus, Trash2 } from 'lucide-react';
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

interface Experience {
    id: number;
    company: string;
    position: string;
    description: string | null;
    location: string | null;
    start_date: string;
    end_date: string | null;
    is_current: boolean;
    sort_order: number;
}

interface ExperiencesIndexProps {
    experiences: Experience[];
}

export default function ExperiencesIndex({
    experiences,
}: ExperiencesIndexProps) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);

    const form = useForm({
        company: '',
        position: '',
        description: '',
        location: '',
        start_date: '',
        end_date: '',
        is_current: false,
    });

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/admin/experiences', {
            onSuccess: () => {
                form.reset();
                setShowForm(false);
            },
        });
    };

    const handleDelete = (id: number) => {
        router.delete(`/admin/experiences/${id}`, {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <>
            <Head title="Experience" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Heading
                        title="Experience"
                        description="Manage your work experience"
                    />
                    <Button onClick={() => setShowForm(!showForm)}>
                        <Plus className="mr-2 size-4" />
                        {showForm ? 'Cancel' : 'Add Experience'}
                    </Button>
                </div>

                {showForm && (
                    <Card className="border-primary/20">
                        <CardContent className="pt-6">
                            <form onSubmit={handleCreate} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="company">
                                            Company *
                                        </Label>
                                        <Input
                                            id="company"
                                            value={form.company}
                                            onChange={form.handleChange}
                                            name="company"
                                            required
                                            placeholder="Google"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="position">
                                            Position *
                                        </Label>
                                        <Input
                                            id="position"
                                            value={form.position}
                                            onChange={form.handleChange}
                                            name="position"
                                            required
                                            placeholder="Software Engineer"
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-3">
                                    <div className="grid gap-2">
                                        <Label htmlFor="start_date">
                                            Start Date *
                                        </Label>
                                        <Input
                                            id="start_date"
                                            type="date"
                                            value={form.start_date}
                                            onChange={form.handleChange}
                                            name="start_date"
                                            required
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="end_date">
                                            End Date
                                        </Label>
                                        <Input
                                            id="end_date"
                                            type="date"
                                            value={form.end_date}
                                            onChange={form.handleChange}
                                            name="end_date"
                                            disabled={form.is_current}
                                        />
                                    </div>
                                    <div className="flex items-end">
                                        <div className="flex items-center gap-2">
                                            <Checkbox
                                                id="is_current"
                                                checked={form.is_current}
                                                onCheckedChange={(checked) =>
                                                    form.setData(
                                                        'is_current',
                                                        checked as boolean,
                                                    )
                                                }
                                            />
                                            <Label htmlFor="is_current">
                                                Current position
                                            </Label>
                                        </div>
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="location">Location</Label>
                                    <Input
                                        id="location"
                                        value={form.location}
                                        onChange={form.handleChange}
                                        name="location"
                                        placeholder="San Francisco, CA"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="description">
                                        Description
                                    </Label>
                                    <Textarea
                                        id="description"
                                        value={form.description}
                                        onChange={form.handleChange}
                                        name="description"
                                        rows={3}
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        type="submit"
                                        disabled={form.processing}
                                    >
                                        {form.processing
                                            ? 'Saving...'
                                            : 'Create Experience'}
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

                {experiences.length === 0 ? (
                    <EmptyState
                        title="No experience yet"
                        description="Add your first work experience."
                        actionLabel="Add Experience"
                        actionHref="/admin/experiences/create"
                    />
                ) : (
                    <div className="space-y-4">
                        {experiences.map((exp) => (
                            <Card
                                key={exp.id}
                                className="group transition-all hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <CardContent className="p-5">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex min-w-0 flex-1 items-start gap-4">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                                                <Building2 className="size-5 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <p className="font-semibold">
                                                        {exp.position}
                                                    </p>
                                                    {exp.is_current && (
                                                        <Badge
                                                            variant="secondary"
                                                            className="shrink-0"
                                                        >
                                                            Current
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    {exp.company}
                                                    {exp.location && (
                                                        <span className="flex items-center gap-1">
                                                            <MapPin className="size-3" />
                                                            {exp.location}
                                                        </span>
                                                    )}
                                                </p>
                                                <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                                    <Calendar className="size-3" />
                                                    <span>
                                                        {new Date(
                                                            exp.start_date,
                                                        ).toLocaleDateString()}
                                                        {exp.end_date
                                                            ? ` - ${new Date(exp.end_date).toLocaleDateString()}`
                                                            : ' - Present'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                                className="h-8 w-8"
                                            >
                                                <Link
                                                    href={`/admin/experiences/${exp.id}`}
                                                    title="Edit"
                                                >
                                                    <Eye className="size-4" />
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8"
                                                onClick={() =>
                                                    setDeleteId(exp.id)
                                                }
                                                title="Delete"
                                            >
                                                <Trash2 className="size-4 text-destructive" />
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
                    title="Delete Experience"
                    description="Are you sure you want to delete this experience?"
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

ExperiencesIndex.layout = {
    breadcrumbs: [{ title: 'Experience', href: '/admin/experiences' }],
};
