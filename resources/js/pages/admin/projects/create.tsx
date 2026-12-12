import { Head, Link } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { useState } from 'react';
import {
    Calendar,
    Check,
    ChevronLeft,
    ChevronRight,
    Code,
    Hash,
    Link as LinkIcon,
    Star,
    Type,
    Video,
} from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

interface Skill {
    id: number;
    name: string;
    category: string | null;
}

interface ProjectsCreateProps {
    skills: Skill[];
}

const steps = [
    {
        key: 'basic',
        label: 'Basic Info',
        icon: Type,
        description: 'Title, summary, and description',
    },
    {
        key: 'links',
        label: 'Links & Media',
        icon: LinkIcon,
        description: 'Live URL, repository, and video',
    },
    {
        key: 'role',
        label: 'Role & Timeline',
        icon: Calendar,
        description: 'Your role and project dates',
    },
    {
        key: 'status',
        label: 'Status & Visibility',
        icon: Star,
        description: 'Publish status and featured flag',
    },
    {
        key: 'tech',
        label: 'Tech Stack',
        icon: Code,
        description: 'Select skills used in this project',
    },
];

const stepTone = {
    completed: 'border-primary bg-primary text-primary-foreground',
    current: 'border-primary bg-primary/10 text-primary',
    idle: 'border-border bg-muted text-muted-foreground',
};

export default function ProjectsCreate({ skills }: ProjectsCreateProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const form = useForm({
        title: '',
        summary: '',
        description: '',
        live_url: '',
        repo_url: '',
        video_url: '',
        role: '',
        status: 'draft',
        is_featured: false,
        started_at: '',
        completed_at: '',
        skill_ids: [] as number[],
        thumbnail: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/admin/projects', {
            preserveScroll: true,
        });
    };

    const handleNext = () => {
        if (currentStep === 0 && !form.title.trim()) {
            form.setData('title', form.title);
            return;
        }
        if (currentStep < steps.length - 1) {
            setCurrentStep((prev) => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    const canNext = currentStep === 0 ? form.title.trim().length > 0 : true;

    const groupedSkills = skills.reduce(
        (acc, skill) => {
            const category = skill.category || 'Uncategorized';
            if (!acc[category]) acc[category] = [];
            acc[category].push(skill);
            return acc;
        },
        {} as Record<string, Skill[]>,
    );

    const currentStepConfig = steps[currentStep];
    const CurrentIcon = currentStepConfig.icon;

    return (
        <>
            <Head title="Add Project" />

            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="New"
                    title="Add Project"
                    description="Create a new portfolio project"
                    backHref="/admin/projects"
                />

                {/* Progress Bar */}
                <Card className="section-card">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            {steps.map((step, index) => {
                                const StepIcon = step.icon;
                                const isCompleted = index < currentStep;
                                const isCurrent = index === currentStep;

                                return (
                                    <div
                                        key={step.key}
                                        className="flex flex-col items-center gap-2"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (index <= currentStep) {
                                                    setCurrentStep(index);
                                                }
                                            }}
                                            disabled={index > currentStep}
                                            aria-current={
                                                isCurrent ? 'step' : undefined
                                            }
                                            aria-label={step.label}
                                            className={`flex size-12 items-center justify-center border-2 transition-all ${
                                                isCompleted
                                                    ? stepTone.completed
                                                    : isCurrent
                                                      ? stepTone.current
                                                      : stepTone.idle
                                            } ${index <= currentStep ? 'cursor-pointer hover:border-primary' : 'cursor-not-allowed opacity-50'}`}
                                        >
                                            {isCompleted ? (
                                                <Check className="size-5" />
                                            ) : (
                                                <StepIcon className="size-5" />
                                            )}
                                        </button>
                                        <div className="hidden text-center sm:block">
                                            <p
                                                className={`text-xs font-medium tracking-wider uppercase ${isCurrent ? 'text-primary' : 'text-muted-foreground'}`}
                                            >
                                                {step.label}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Progress bar line */}
                        <div className="mt-6 h-2 overflow-hidden rounded-full bg-muted">
                            <div
                                className="h-full bg-primary transition-all duration-500 ease-in-out"
                                style={{
                                    width: `${((currentStep + 1) / steps.length) * 100}%`,
                                }}
                            />
                        </div>
                    </CardContent>
                </Card>

                <form onSubmit={handleSubmit}>
                    {/* Step Content Card */}
                    <Card className="section-card">
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center border border-primary/20 bg-primary/10">
                                    <CurrentIcon className="size-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">
                                        {currentStepConfig.label}
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        {currentStepConfig.description}
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Step 1: Basic Info */}
                            {currentStep === 0 && (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="title">Title *</Label>
                                        <Input
                                            id="title"
                                            name="title"
                                            value={form.title}
                                            onChange={form.handleChange}
                                            required
                                            placeholder="My Awesome Project"
                                        />
                                        <InputError
                                            message={form.errors.title}
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="summary">Summary</Label>
                                        <Textarea
                                            id="summary"
                                            name="summary"
                                            value={form.summary}
                                            onChange={form.handleChange}
                                            rows={2}
                                            placeholder="Short description shown on project cards"
                                        />
                                        <InputError
                                            message={form.errors.summary}
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="description">
                                            Description
                                        </Label>
                                        <Textarea
                                            id="description"
                                            name="description"
                                            value={form.description}
                                            onChange={form.handleChange}
                                            rows={6}
                                            placeholder="Detailed description (supports markdown)"
                                        />
                                        <InputError
                                            message={form.errors.description}
                                        />
                                    </div>
                                </>
                            )}

                            {/* Step 2: Links & Media */}
                            {currentStep === 1 && (
                                <>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="live_url">
                                                Live URL
                                            </Label>
                                            <Input
                                                id="live_url"
                                                name="live_url"
                                                type="url"
                                                value={form.live_url}
                                                onChange={form.handleChange}
                                                placeholder="https://example.com"
                                            />
                                            <InputError
                                                message={form.errors.live_url}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="repo_url">
                                                Repository URL
                                            </Label>
                                            <Input
                                                id="repo_url"
                                                name="repo_url"
                                                type="url"
                                                value={form.repo_url}
                                                onChange={form.handleChange}
                                                placeholder="https://github.com/..."
                                            />
                                            <InputError
                                                message={form.errors.repo_url}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="video_url">
                                            Video URL
                                        </Label>
                                        <div className="relative">
                                            <Video className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                id="video_url"
                                                name="video_url"
                                                type="url"
                                                value={form.video_url}
                                                onChange={form.handleChange}
                                                className="pl-10"
                                                placeholder="https://youtube.com/..."
                                            />
                                        </div>
                                        <InputError
                                            message={form.errors.video_url}
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="thumbnail">
                                            Main Image (Thumbnail)
                                        </Label>
                                        <Input
                                            id="thumbnail"
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                form.setData(
                                                    'thumbnail',
                                                    e.target.files?.[0] ||
                                                        null,
                                                )
                                            }
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            Shown on the project card on
                                            /projects. Optional — you can
                                            also add or replace it later
                                            from Edit &rarr; Main Image.
                                        </p>
                                        <InputError
                                            message={form.errors.thumbnail}
                                        />
                                    </div>
                                </>
                            )}

                            {/* Step 3: Role & Timeline */}
                            {currentStep === 2 && (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="role">Your Role</Label>
                                        <Input
                                            id="role"
                                            name="role"
                                            value={form.role}
                                            onChange={form.handleChange}
                                            placeholder="Full Stack Developer"
                                        />
                                        <InputError
                                            message={form.errors.role}
                                        />
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="started_at">
                                                Start Date
                                            </Label>
                                            <Input
                                                id="started_at"
                                                name="started_at"
                                                type="date"
                                                value={form.started_at}
                                                onChange={form.handleChange}
                                            />
                                            <InputError
                                                message={form.errors.started_at}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="completed_at">
                                                End Date
                                            </Label>
                                            <Input
                                                id="completed_at"
                                                name="completed_at"
                                                type="date"
                                                value={form.completed_at}
                                                onChange={form.handleChange}
                                            />
                                            <InputError
                                                message={
                                                    form.errors.completed_at
                                                }
                                            />
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Step 4: Status & Visibility */}
                            {currentStep === 3 && (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="status">Status</Label>
                                        <Select
                                            value={form.status}
                                            onValueChange={(value) =>
                                                form.setData('status', value)
                                            }
                                        >
                                            <SelectTrigger id="status">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="draft">
                                                    Draft
                                                </SelectItem>
                                                <SelectItem value="published">
                                                    Published
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <InputError
                                            message={form.errors.status}
                                        />
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Checkbox
                                            id="is_featured"
                                            checked={form.is_featured}
                                            onCheckedChange={(checked) =>
                                                form.setData(
                                                    'is_featured',
                                                    checked as boolean,
                                                )
                                            }
                                        />
                                        <Label
                                            htmlFor="is_featured"
                                            className="flex items-center gap-1"
                                        >
                                            <Star className="size-3" />
                                            Featured project
                                        </Label>
                                    </div>
                                </>
                            )}

                            {/* Step 5: Tech Stack */}
                            {currentStep === 4 && (
                                <>
                                    <div className="max-h-60 space-y-3 overflow-y-auto rounded-lg border p-4">
                                        {Object.entries(groupedSkills).map(
                                            ([category, categorySkills]) => (
                                                <div key={category}>
                                                    <p className="mb-2 flex items-center gap-1 text-xs font-medium text-muted-foreground uppercase">
                                                        <Hash className="size-3" />
                                                        {category}
                                                    </p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {categorySkills.map(
                                                            (skill) => (
                                                                <label
                                                                    key={
                                                                        skill.id
                                                                    }
                                                                    className="flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-sm hover:bg-accent"
                                                                >
                                                                    <Checkbox
                                                                        checked={form.skill_ids.includes(
                                                                            skill.id,
                                                                        )}
                                                                        onCheckedChange={(
                                                                            checked,
                                                                        ) => {
                                                                            if (
                                                                                checked
                                                                            ) {
                                                                                form.setData(
                                                                                    'skill_ids',
                                                                                    [
                                                                                        ...form.skill_ids,
                                                                                        skill.id,
                                                                                    ],
                                                                                );
                                                                            } else {
                                                                                form.setData(
                                                                                    'skill_ids',
                                                                                    form.skill_ids.filter(
                                                                                        (
                                                                                            id,
                                                                                        ) =>
                                                                                            id !==
                                                                                            skill.id,
                                                                                    ),
                                                                                );
                                                                            }
                                                                        }}
                                                                        className="scale-75"
                                                                    />
                                                                    {skill.name}
                                                                </label>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                    <InputError
                                        message={form.errors.skill_ids}
                                    />
                                </>
                            )}
                        </CardContent>
                    </Card>

                    {/* Navigation Buttons */}
                    <div className="mt-6 flex items-center justify-between">
                        <div>
                            {currentStep > 0 ? (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handlePrev}
                                >
                                    <ChevronLeft className="size-4" />
                                    Previous
                                </Button>
                            ) : (
                                <Button type="button" variant="outline" asChild>
                                    <Link href="/admin/projects">Cancel</Link>
                                </Button>
                            )}
                        </div>

                        <div>
                            {currentStep < steps.length - 1 ? (
                                <Button
                                    type="button"
                                    onClick={handleNext}
                                    disabled={!canNext}
                                >
                                    {steps[currentStep].label} Complete
                                    <ChevronRight className="size-4" />
                                </Button>
                            ) : (
                                <Button
                                    type="submit"
                                    disabled={
                                        form.processing || !form.title.trim()
                                    }
                                >
                                    {form.processing
                                        ? 'Creating...'
                                        : 'Create Project'}
                                </Button>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}

ProjectsCreate.layout = {
    breadcrumbs: [
        { title: 'Projects', href: '/admin/projects' },
        { title: 'Add Project', href: '/admin/projects/create' },
    ],
};
