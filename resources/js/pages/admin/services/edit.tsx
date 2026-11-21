import { Head } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { Eye, Wrench } from 'lucide-react';
import { AdminFormActions } from '@/components/admin/admin-form-actions';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import InputError from '@/components/input-error';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminIconTile } from '@/components/admin/admin-icon-tile';

interface ServiceEditProps {
    service: {
        id: number;
        title: string;
        description: string | null;
        icon: string | null;
        is_visible: boolean;
    };
}

export default function ServicesEdit({ service }: ServiceEditProps) {
    const form = useForm({
        title: service.title,
        description: service.description || '',
        icon: service.icon || '',
        is_visible: service.is_visible,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(`/admin/services/${service.id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title={`Edit ${service.title}`} />
            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Edit"
                    title={`Edit ${service.title}`}
                    description="Update service details"
                    backHref="/admin/services"
                />
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Service Info */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={Wrench} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Service Details
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Title, icon, and description
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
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
                                <InputError message={form.errors.title} />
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
                                <InputError message={form.errors.icon} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={form.description}
                                    onChange={form.handleChange}
                                    name="description"
                                    rows={4}
                                    placeholder="Describe the service you offer..."
                                />
                                <InputError message={form.errors.description} />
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
                                <Label
                                    htmlFor="is_visible"
                                    className="flex items-center gap-1"
                                >
                                    <Eye className="size-3" />
                                    Visible on portfolio
                                </Label>
                            </div>
                        </CardContent>
                    </Card>

                    <AdminFormActions
                        processing={form.processing}
                        submitLabel="Save changes"
                        cancelHref="/admin/services"
                    />
                </form>
            </div>
        </>
    );
}

ServicesEdit.layout = {
    breadcrumbs: [
        { title: 'Services', href: '/admin/services' },
        { title: 'Edit Service', href: '/admin/services' },
    ],
};
