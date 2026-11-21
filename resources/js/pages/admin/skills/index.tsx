import { Head, router } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { Link } from '@inertiajs/react';
import { Eye, EyeOff, Plus, Trash2, TrendingUp } from 'lucide-react';
import Heading from '@/components/heading';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { EmptyState } from '@/components/admin/empty-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

interface Skill {
    id: number;
    name: string;
    category: string | null;
    icon: string | null;
    proficiency: number | null;
    is_visible: boolean;
    sort_order: number;
}

interface SkillsIndexProps {
    skills: Skill[];
}

export default function SkillsIndex({ skills }: SkillsIndexProps) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);

    const form = useForm({
        name: '',
        category: '',
        icon: '',
        proficiency: '',
        is_visible: true,
    });

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/admin/skills', {
            onSuccess: () => {
                form.reset();
                setShowForm(false);
            },
        });
    };

    const handleDelete = (id: number) => {
        router.delete(`/admin/skills/${id}`, {
            onError: () => setDeleteId(null),
            onSuccess: () => setDeleteId(null),
        });
    };

    const groupedSkills = skills.reduce(
        (acc, skill) => {
            const category = skill.category || 'Uncategorized';
            if (!acc[category]) acc[category] = [];
            acc[category].push(skill);
            return acc;
        },
        {} as Record<string, Skill[]>,
    );

    return (
        <>
            <Head title="Skills" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Heading
                        title="Skills"
                        description="Manage your skills and technologies"
                    />
                    <Button onClick={() => setShowForm(!showForm)}>
                        <Plus className="mr-2 size-4" />
                        {showForm ? 'Cancel' : 'Add Skill'}
                    </Button>
                </div>

                {/* Quick Add Form */}
                {showForm && (
                    <Card className="border-primary/20">
                        <CardContent className="pt-6">
                            <form onSubmit={handleCreate} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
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
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="category">
                                            Category
                                        </Label>
                                        <Input
                                            id="category"
                                            value={form.category}
                                            onChange={form.handleChange}
                                            name="category"
                                            placeholder="Frontend"
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2">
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
                                    </div>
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
                                            : 'Create Skill'}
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

                {skills.length === 0 ? (
                    <EmptyState
                        title="No skills yet"
                        description="Add your first skill to showcase your expertise."
                        actionLabel="Add Skill"
                        actionHref="/admin/skills/create"
                    />
                ) : (
                    <div className="space-y-6">
                        {Object.entries(groupedSkills).map(
                            ([category, categorySkills]) => (
                                <div key={category}>
                                    <div className="mb-3 flex items-center gap-2">
                                        <h3 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                                            {category}
                                        </h3>
                                        <Badge
                                            variant="secondary"
                                            className="text-xs"
                                        >
                                            {categorySkills.length}
                                        </Badge>
                                    </div>
                                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                        {categorySkills.map((skill) => (
                                            <Card
                                                key={skill.id}
                                                className="group transition-all hover:-translate-y-0.5 hover:shadow-md"
                                            >
                                                <CardContent className="p-4">
                                                    <div className="space-y-3">
                                                        <div className="flex items-start justify-between">
                                                            <div className="min-w-0 flex-1">
                                                                <p className="truncate font-semibold">
                                                                    {skill.name}
                                                                </p>
                                                            </div>
                                                            <div className="ml-2 flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                                                <Button
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    asChild
                                                                    className="h-7 w-7"
                                                                >
                                                                    <Link
                                                                        href={`/admin/skills/${skill.id}`}
                                                                    >
                                                                        <Eye className="size-3.5" />
                                                                    </Link>
                                                                </Button>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="h-7 w-7"
                                                                    onClick={() =>
                                                                        setDeleteId(
                                                                            skill.id,
                                                                        )
                                                                    }
                                                                >
                                                                    <Trash2 className="size-3.5 text-destructive" />
                                                                </Button>
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center gap-2">
                                                            {skill.is_visible ? (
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
                                                            {skill.proficiency && (
                                                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                                    <TrendingUp className="size-3" />
                                                                    <span>
                                                                        {
                                                                            skill.proficiency
                                                                        }
                                                                        %
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>
                            ),
                        )}
                    </div>
                )}

                <ConfirmDialog
                    open={deleteId !== null}
                    onOpenChange={(open) => !open && setDeleteId(null)}
                    title="Delete Skill"
                    description="Are you sure? This skill cannot be deleted if it's attached to any projects."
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

SkillsIndex.layout = {
    breadcrumbs: [{ title: 'Skills', href: '/admin/skills' }],
};
