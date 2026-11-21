import { Head, Link } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { ArrowLeft, Eye, Star, Type } from 'lucide-react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SkillEditProps {
    skill: {
        id: number;
        name: string;
        category: string | null;
        icon: string | null;
        proficiency: number | null;
        is_visible: boolean;
    };
}

export default function SkillsEdit({ skill }: SkillEditProps) {
    const form = useForm({
        name: skill.name,
        category: skill.category || '',
        icon: skill.icon || '',
        proficiency: skill.proficiency?.toString() || '',
        is_visible: skill.is_visible,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(`/admin/skills/${skill.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title={`Edit ${skill.name}`} />

            <div className="space-y-6">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/skills">
                            <ArrowLeft className="size-4" />
                        </Link>
                    </Button>
                    <Heading
                        title={`Edit ${skill.name}`}
                        description="Update skill details"
                    />
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                                    <Type className="size-5 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">
                                        Basic Information
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Name, category, and icon
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Name *</Label>
                                <Input
                                    id="name"
                                    value={form.name}
                                    onChange={form.handleChange}
                                    name="name"
                                    required
                                    placeholder="React"
                                />
                                <InputError message={form.errors.name} />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="category">Category</Label>
                                    <Input
                                        id="category"
                                        value={form.category}
                                        onChange={form.handleChange}
                                        name="category"
                                        placeholder="Frontend"
                                    />
                                    <InputError
                                        message={form.errors.category}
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
                        </CardContent>
                    </Card>

                    {/* Proficiency */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950">
                                    <Star className="size-5 text-amber-600 dark:text-amber-400" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">
                                        Proficiency
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Skill level and visibility
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="proficiency">
                                    Proficiency (0-100)
                                </Label>
                                <Input
                                    id="proficiency"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={form.proficiency}
                                    onChange={form.handleChange}
                                    name="proficiency"
                                    placeholder="85"
                                />
                                {skill.proficiency !== null && (
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className="h-full rounded-full bg-blue-600"
                                                style={{
                                                    width: `${skill.proficiency}%`,
                                                }}
                                            />
                                        </div>
                                        <Badge variant="secondary">
                                            {skill.proficiency}%
                                        </Badge>
                                    </div>
                                )}
                                <InputError message={form.errors.proficiency} />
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
                            {form.processing ? 'Saving...' : 'Update Skill'}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href="/admin/skills">Cancel</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

SkillsEdit.layout = {
    breadcrumbs: [
        { title: 'Skills', href: '/admin/skills' },
        { title: 'Edit Skill', href: '/admin/skills' },
    ],
};
