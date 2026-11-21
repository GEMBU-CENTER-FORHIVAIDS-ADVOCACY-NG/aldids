import { Head } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { Briefcase, Calendar, MapPin, Type } from 'lucide-react';
import { AdminFormActions } from '@/components/admin/admin-form-actions';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import InputError from '@/components/input-error';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminIconTile } from '@/components/admin/admin-icon-tile';

interface ExperienceEditProps {
    experience: {
        id: number;
        company: string;
        position: string;
        description: string | null;
        location: string | null;
        start_date: string;
        end_date: string | null;
        is_current: boolean;
    };
}

export default function ExperiencesEdit({ experience }: ExperienceEditProps) {
    const form = useForm({
        company: experience.company,
        position: experience.position,
        description: experience.description || '',
        location: experience.location || '',
        start_date: experience.start_date.split('T')[0],
        end_date: experience.end_date ? experience.end_date.split('T')[0] : '',
        is_current: experience.is_current,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(`/admin/experiences/${experience.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title={`Edit ${experience.position}`} />
            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Edit"
                    title={`Edit ${experience.position}`}
                    description="Update experience details"
                    backHref="/admin/experiences"
                />
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Position Info */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={Briefcase} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Position Details
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Company, role, and location
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="company">Company *</Label>
                                    <Input
                                        id="company"
                                        value={form.company}
                                        onChange={form.handleChange}
                                        name="company"
                                        required
                                        placeholder="Google"
                                    />
                                    <InputError message={form.errors.company} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="position">Position *</Label>
                                    <Input
                                        id="position"
                                        value={form.position}
                                        onChange={form.handleChange}
                                        name="position"
                                        required
                                        placeholder="Software Engineer"
                                    />
                                    <InputError
                                        message={form.errors.position}
                                    />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="location">Location</Label>
                                <div className="relative">
                                    <MapPin className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="location"
                                        value={form.location}
                                        onChange={form.handleChange}
                                        name="location"
                                        className="pl-10"
                                        placeholder="San Francisco, CA"
                                    />
                                </div>
                                <InputError message={form.errors.location} />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Dates */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={Calendar} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Employment Period
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Start and end dates
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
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
                                    <InputError
                                        message={form.errors.start_date}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="end_date">End Date</Label>
                                    <Input
                                        id="end_date"
                                        type="date"
                                        value={form.end_date}
                                        onChange={form.handleChange}
                                        name="end_date"
                                        disabled={form.is_current}
                                        placeholder="Present"
                                    />
                                    <InputError
                                        message={form.errors.end_date}
                                    />
                                </div>
                                <div className="flex items-end">
                                    <div className="flex items-center gap-2 pt-6">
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
                        </CardContent>
                    </Card>

                    {/* Description */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={Type} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Description
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        What you did in this role
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={form.description}
                                    onChange={form.handleChange}
                                    name="description"
                                    rows={4}
                                    placeholder="Describe your responsibilities and achievements..."
                                />
                                <InputError message={form.errors.description} />
                            </div>
                        </CardContent>
                    </Card>

                    <AdminFormActions
                        processing={form.processing}
                        submitLabel="Save changes"
                        cancelHref="/admin/experiences"
                    />
                </form>
            </div>
        </>
    );
}

ExperiencesEdit.layout = {
    breadcrumbs: [
        { title: 'Experience', href: '/admin/experiences' },
        { title: 'Edit Experience', href: '/admin/experiences' },
    ],
};
