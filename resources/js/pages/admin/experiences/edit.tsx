import { Head, Link } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { ArrowLeft, Briefcase, Calendar, MapPin, Type } from 'lucide-react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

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
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/experiences">
                            <ArrowLeft className="size-4" />
                        </Link>
                    </Button>
                    <Heading
                        title={`Edit ${experience.position}`}
                        description="Update experience details"
                    />
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Position Info */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                                    <Briefcase className="size-5 text-blue-600 dark:text-blue-400" />
                                </div>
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
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950">
                                    <Calendar className="size-5 text-emerald-600 dark:text-emerald-400" />
                                </div>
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
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-950">
                                    <Type className="size-5 text-purple-600 dark:text-purple-400" />
                                </div>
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

                    <div className="flex items-center gap-4">
                        <Button type="submit" disabled={form.processing}>
                            {form.processing ? 'Saving...' : 'Update'}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href="/admin/experiences">Cancel</Link>
                        </Button>
                    </div>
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
