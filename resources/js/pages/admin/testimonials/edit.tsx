import { Head } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { Eye, MessageSquare, User } from 'lucide-react';
import { AdminFormActions } from '@/components/admin/admin-form-actions';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import InputError from '@/components/input-error';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminIconTile } from '@/components/admin/admin-icon-tile';

interface TestimonialEditProps {
    testimonial: {
        id: number;
        author_name: string;
        author_role: string | null;
        quote: string;
        is_visible: boolean;
    };
}

export default function TestimonialsEdit({
    testimonial,
}: TestimonialEditProps) {
    const form = useForm({
        author_name: testimonial.author_name,
        author_role: testimonial.author_role || '',
        quote: testimonial.quote,
        is_visible: testimonial.is_visible,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(`/admin/testimonials/${testimonial.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title={`Edit Testimonial`} />
            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Edit"
                    title={'Edit Testimonial'}
                    description="Update testimonial details"
                    backHref="/admin/testimonials"
                />
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Author Info */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={User} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Author Information
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Name and role of the person
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="author_name">Name *</Label>
                                    <Input
                                        id="author_name"
                                        value={form.author_name}
                                        onChange={form.handleChange}
                                        name="author_name"
                                        required
                                        placeholder="John Doe"
                                    />
                                    <InputError
                                        message={form.errors.author_name}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="author_role">Role</Label>
                                    <Input
                                        id="author_role"
                                        value={form.author_role}
                                        onChange={form.handleChange}
                                        name="author_role"
                                        placeholder="CEO at Company"
                                    />
                                    <InputError
                                        message={form.errors.author_role}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quote */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={MessageSquare} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Testimonial Quote
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        The testimonial text and visibility
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="quote">Quote *</Label>
                                <Textarea
                                    id="quote"
                                    value={form.quote}
                                    onChange={form.handleChange}
                                    name="quote"
                                    rows={4}
                                    required
                                    placeholder='"Working with this developer was an amazing experience..."'
                                />
                                <InputError message={form.errors.quote} />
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
                        cancelHref="/admin/testimonials"
                    />
                </form>
            </div>
        </>
    );
}

TestimonialsEdit.layout = {
    breadcrumbs: [
        { title: 'Testimonials', href: '/admin/testimonials' },
        { title: 'Edit Testimonial', href: '/admin/testimonials' },
    ],
};
