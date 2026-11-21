import { Head, Link } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { ArrowLeft, Eye, Link as LinkIcon, Share2 } from 'lucide-react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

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
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/social-links">
                            <ArrowLeft className="size-4" />
                        </Link>
                    </Button>
                    <Heading
                        title={`Edit ${socialLink.platform}`}
                        description="Update social link"
                    />
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Link Details */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                                    <Share2 className="size-5 text-blue-600 dark:text-blue-400" />
                                </div>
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

                    <div className="flex items-center gap-4">
                        <Button type="submit" disabled={form.processing}>
                            {form.processing ? 'Saving...' : 'Update'}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href="/admin/social-links">Cancel</Link>
                        </Button>
                    </div>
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
