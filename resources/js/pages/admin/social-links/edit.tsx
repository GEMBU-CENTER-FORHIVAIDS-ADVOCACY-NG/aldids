import { Head } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { Eye, Link as LinkIcon, Share2 } from 'lucide-react';
import { AdminFormActions } from '@/components/admin/admin-form-actions';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import InputError from '@/components/input-error';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AdminIconTile } from '@/components/admin/admin-icon-tile';

interface SocialLinkEditProps {
    socialLink: {
        id: number;
        platform: string;
        url: string;
        icon: string | null;
        is_visible: boolean;
    };
}

export default function SocialLinksEdit({ socialLink }: SocialLinkEditProps) {
    const form = useForm({
        platform: socialLink.platform,
        url: socialLink.url,
        icon: socialLink.icon || '',
        is_visible: socialLink.is_visible,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(`/admin/social-links/${socialLink.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title={`Edit ${socialLink.platform}`} />
            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Edit"
                    title={`Edit ${socialLink.platform}`}
                    description="Update social link"
                    backHref="/admin/social-links"
                />
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Link Details */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <AdminIconTile icon={Share2} />
                                <div>
                                    <CardTitle className="text-lg">
                                        Social Link Details
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Platform, URL, and icon
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="platform">Platform *</Label>
                                    <Input
                                        id="platform"
                                        value={form.platform}
                                        onChange={form.handleChange}
                                        name="platform"
                                        required
                                        placeholder="GitHub"
                                    />
                                    <InputError
                                        message={form.errors.platform}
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
                                    <InputError message={form.errors.icon} />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="url">URL *</Label>
                                <div className="relative">
                                    <LinkIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="url"
                                        type="url"
                                        value={form.url}
                                        onChange={form.handleChange}
                                        name="url"
                                        required
                                        className="pl-10"
                                        placeholder="https://github.com/username"
                                    />
                                </div>
                                <InputError message={form.errors.url} />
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
                        cancelHref="/admin/social-links"
                    />
                </form>
            </div>
        </>
    );
}

SocialLinksEdit.layout = {
    breadcrumbs: [
        { title: 'Social Links', href: '/admin/social-links' },
        { title: 'Edit Link', href: '/admin/social-links' },
    ],
};
