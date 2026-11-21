import { Head, router } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { Link } from '@inertiajs/react';
import { Eye, EyeOff, Plus, Trash2, Wrench } from 'lucide-react';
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

interface Service {
    id: number;
    title: string;
    description: string | null;
    icon: string | null;
    sort_order: number;
    is_visible: boolean;
}

interface ServicesIndexProps {
    services: Service[];
}

export default function ServicesIndex({ services }: ServicesIndexProps) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);

    const form = useForm({
        title: '',
        description: '',
        icon: '',
        is_visible: true,
    });

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/admin/services', {
            onSuccess: () => {
                form.reset();
                setShowForm(false);
            },
        });
    };

    const handleDelete = (id: number) => {
        router.delete(`/admin/services/${id}`, {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <>
            <Head title="Services" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Heading
                        title="Services"
                        description="Manage your services"
                    />
                    <Button onClick={() => setShowForm(!showForm)}>
                        <Plus className="mr-2 size-4" />
                        {showForm ? 'Cancel' : 'Add Service'}
                    </Button>
                </div>

                {showForm && (
                    <Card className="border-primary/20">
                        <CardContent className="pt-6">
                            <form onSubmit={handleCreate} className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="title">Title *</Label>
                                    <Input
                                        id="title"
                                        value={form.title}
                                        onChange={form.handleChange}
                                        name="title"
                                        required
                                        placeholder="Web Development"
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
                                            : 'Create Service'}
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

                {services.length === 0 ? (
                    <EmptyState
                        title="No services yet"
                        description="Add your first service."
                        actionLabel="Add Service"
                        actionHref="/admin/services/create"
                    />
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => (
                            <Card
                                key={service.id}
                                className="group transition-all hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <CardContent className="p-5">
                                    <div className="space-y-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950">
                                                <Wrench className="size-5 text-emerald-600 dark:text-emerald-400" />
                                            </div>
                                            <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    asChild
                                                    className="h-7 w-7"
                                                >
                                                    <Link
                                                        href={`/admin/services/${service.id}`}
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
                                                        setDeleteId(service.id)
                                                    }
                                                    title="Delete"
                                                >
                                                    <Trash2 className="size-3.5 text-destructive" />
                                                </Button>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="font-semibold">
                                                {service.title}
                                            </p>
                                            {service.description && (
                                                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                                    {service.description}
                                                </p>
                                            )}
                                        </div>
                                        <div>
                                            {service.is_visible ? (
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
                    title="Delete Service"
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

ServicesIndex.layout = {
    breadcrumbs: [{ title: 'Services', href: '/admin/services' }],
};
