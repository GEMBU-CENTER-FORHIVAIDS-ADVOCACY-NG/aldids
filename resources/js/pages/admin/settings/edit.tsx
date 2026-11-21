import { Head } from '@inertiajs/react';
import { useForm } from '@/lib/legacy-form';
import { useState } from 'react';
import {
    Check,
    ChevronLeft,
    ChevronRight,
    Globe,
    Mail,
    Save,
    Type,
    User,
    Wrench,
} from 'lucide-react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Settings {
    hero_headline: string | null;
    hero_subheadline: string | null;
    hero_cta_text: string | null;
    hero_cta_url: string | null;
    about_title: string | null;
    about_body: string | null;
    profile_photo: string | null;
    public_email: string | null;
    phone: string | null;
    location: string | null;
    resume_file: string | null;
    site_title: string | null;
    meta_description: string | null;
    og_image: string | null;
    available_for_hire: boolean;
    availability_label: string | null;
}

interface SiteSettingsEditProps {
    settings: Settings;
}

const steps = [
    {
        key: 'hero',
        label: 'Hero Section',
        icon: Type,
        description: 'Main banner headline and CTA',
    },
    {
        key: 'about',
        label: 'About Section',
        icon: User,
        description: 'Your bio and profile files',
    },
    {
        key: 'contact',
        label: 'Contact Info',
        icon: Mail,
        description: 'Email, phone, and location',
    },
    {
        key: 'availability',
        label: 'Availability',
        icon: Wrench,
        description: 'Your hiring status',
    },
    {
        key: 'seo',
        label: 'SEO & Social',
        icon: Globe,
        description: 'Site title and meta description',
    },
];

const stepColors = ['blue', 'emerald', 'amber', 'purple', 'cyan'];

export default function SiteSettingsEdit({ settings }: SiteSettingsEditProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const form = useForm({
        hero_headline: settings.hero_headline || '',
        hero_subheadline: settings.hero_subheadline || '',
        hero_cta_text: settings.hero_cta_text || '',
        hero_cta_url: settings.hero_cta_url || '',
        about_title: settings.about_title || '',
        about_body: settings.about_body || '',
        public_email: settings.public_email || '',
        phone: settings.phone || '',
        location: settings.location || '',
        site_title: settings.site_title || '',
        meta_description: settings.meta_description || '',
        available_for_hire: settings.available_for_hire,
        availability_label: settings.availability_label || '',
        profile_photo: null as File | null,
        resume_file: null as File | null,
        og_image: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put('/admin/settings', {
            preserveScroll: true,
        });
    };

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep((prev) => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    const currentStepConfig = steps[currentStep];
    const CurrentIcon = currentStepConfig.icon;
    const currentColor = stepColors[currentStep];

    const getIconBgClass = (color: string) => {
        switch (color) {
            case 'blue':
                return 'bg-blue-50 dark:bg-blue-950';
            case 'emerald':
                return 'bg-emerald-50 dark:bg-emerald-950';
            case 'amber':
                return 'bg-amber-50 dark:bg-amber-950';
            case 'purple':
                return 'bg-purple-50 dark:bg-purple-950';
            case 'cyan':
                return 'bg-cyan-50 dark:bg-cyan-950';
            default:
                return 'bg-gray-50 dark:bg-gray-950';
        }
    };

    const getIconTextClass = (color: string) => {
        switch (color) {
            case 'blue':
                return 'text-blue-600 dark:text-blue-400';
            case 'emerald':
                return 'text-emerald-600 dark:text-emerald-400';
            case 'amber':
                return 'text-amber-600 dark:text-amber-400';
            case 'purple':
                return 'text-purple-600 dark:text-purple-400';
            case 'cyan':
                return 'text-cyan-600 dark:text-cyan-400';
            default:
                return 'text-gray-600 dark:text-gray-400';
        }
    };

    const getCompletedStepClass = (color: string) => {
        switch (color) {
            case 'blue':
                return 'border-blue-500 bg-blue-500 text-white';
            case 'emerald':
                return 'border-emerald-500 bg-emerald-500 text-white';
            case 'amber':
                return 'border-amber-500 bg-amber-500 text-white';
            case 'purple':
                return 'border-purple-500 bg-purple-500 text-white';
            case 'cyan':
                return 'border-cyan-500 bg-cyan-500 text-white';
            default:
                return 'border-gray-500 bg-gray-500 text-white';
        }
    };

    const getCurrentStepClass = (color: string) => {
        switch (color) {
            case 'blue':
                return 'border-blue-500 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400';
            case 'emerald':
                return 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400';
            case 'amber':
                return 'border-amber-500 bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400';
            case 'purple':
                return 'border-purple-500 bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400';
            case 'cyan':
                return 'border-cyan-500 bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400';
            default:
                return 'border-gray-500 bg-gray-50 dark:bg-gray-950 text-gray-600 dark:text-gray-400';
        }
    };

    return (
        <>
            <Head title="Site Settings" />

            <div className="space-y-6">
                <Heading
                    title="Site Settings"
                    description="Configure your portfolio's content and appearance"
                />

                {/* Progress Bar */}
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            {steps.map((step, index) => {
                                const StepIcon = step.icon;
                                const isCompleted = index < currentStep;
                                const isCurrent = index === currentStep;
                                const color = stepColors[index];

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
                                            className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all ${
                                                isCompleted
                                                    ? getCompletedStepClass(
                                                          color,
                                                      )
                                                    : isCurrent
                                                      ? getCurrentStepClass(
                                                            color,
                                                        )
                                                      : 'border-border bg-muted text-muted-foreground'
                                            } ${index <= currentStep ? 'cursor-pointer hover:shadow-md' : 'cursor-not-allowed opacity-50'}`}
                                        >
                                            {isCompleted ? (
                                                <Check className="size-5" />
                                            ) : (
                                                <StepIcon className="size-5" />
                                            )}
                                        </button>
                                        <div className="hidden text-center sm:block">
                                            <p
                                                className={`text-xs font-medium ${isCurrent ? getIconTextClass(color) : 'text-muted-foreground'}`}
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
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div
                                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${getIconBgClass(currentColor)}`}
                                >
                                    <CurrentIcon
                                        className={`size-5 ${getIconTextClass(currentColor)}`}
                                    />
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
                            {/* Step 1: Hero Section */}
                            {currentStep === 0 && (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="hero_headline">
                                            Headline
                                        </Label>
                                        <Input
                                            id="hero_headline"
                                            value={form.hero_headline}
                                            onChange={form.handleChange}
                                            name="hero_headline"
                                            placeholder="Full-Stack Developer"
                                        />
                                        <InputError
                                            message={form.errors.hero_headline}
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="hero_subheadline">
                                            Subheadline
                                        </Label>
                                        <Textarea
                                            id="hero_subheadline"
                                            value={form.hero_subheadline}
                                            onChange={form.handleChange}
                                            name="hero_subheadline"
                                            rows={2}
                                            placeholder="I build modern web applications"
                                        />
                                        <InputError
                                            message={
                                                form.errors.hero_subheadline
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="hero_cta_text">
                                                CTA Button Text
                                            </Label>
                                            <Input
                                                id="hero_cta_text"
                                                value={form.hero_cta_text}
                                                onChange={form.handleChange}
                                                name="hero_cta_text"
                                                placeholder="View My Work"
                                            />
                                            <InputError
                                                message={
                                                    form.errors.hero_cta_text
                                                }
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="hero_cta_url">
                                                CTA Button URL
                                            </Label>
                                            <Input
                                                id="hero_cta_url"
                                                value={form.hero_cta_url}
                                                onChange={form.handleChange}
                                                name="hero_cta_url"
                                                placeholder="/contact"
                                            />
                                            <InputError
                                                message={
                                                    form.errors.hero_cta_url
                                                }
                                            />
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Step 2: About Section */}
                            {currentStep === 1 && (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="about_title">
                                            Title
                                        </Label>
                                        <Input
                                            id="about_title"
                                            value={form.about_title}
                                            onChange={form.handleChange}
                                            name="about_title"
                                            placeholder="About Me"
                                        />
                                        <InputError
                                            message={form.errors.about_title}
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="about_body">Body</Label>
                                        <Textarea
                                            id="about_body"
                                            value={form.about_body}
                                            onChange={form.handleChange}
                                            name="about_body"
                                            rows={4}
                                            placeholder="Write a brief bio about yourself..."
                                        />
                                        <InputError
                                            message={form.errors.about_body}
                                        />
                                    </div>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="profile_photo">
                                                Profile Photo
                                            </Label>
                                            <Input
                                                id="profile_photo"
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) =>
                                                    form.setData(
                                                        'profile_photo',
                                                        e.target.files?.[0] ||
                                                            null,
                                                    )
                                                }
                                            />
                                            {settings.profile_photo && (
                                                <p className="text-xs text-muted-foreground">
                                                    Current:{' '}
                                                    {settings.profile_photo}
                                                </p>
                                            )}
                                            <InputError
                                                message={
                                                    form.errors.profile_photo
                                                }
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="resume_file">
                                                Resume (PDF)
                                            </Label>
                                            <Input
                                                id="resume_file"
                                                type="file"
                                                accept=".pdf"
                                                onChange={(e) =>
                                                    form.setData(
                                                        'resume_file',
                                                        e.target.files?.[0] ||
                                                            null,
                                                    )
                                                }
                                            />
                                            {settings.resume_file && (
                                                <p className="text-xs text-muted-foreground">
                                                    Current:{' '}
                                                    {settings.resume_file}
                                                </p>
                                            )}
                                            <InputError
                                                message={
                                                    form.errors.resume_file
                                                }
                                            />
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Step 3: Contact Info */}
                            {currentStep === 2 && (
                                <>
                                    <div className="grid gap-4 sm:grid-cols-3">
                                        <div className="grid gap-2">
                                            <Label htmlFor="public_email">
                                                Email
                                            </Label>
                                            <Input
                                                id="public_email"
                                                type="email"
                                                value={form.public_email}
                                                onChange={form.handleChange}
                                                name="public_email"
                                                placeholder="you@example.com"
                                            />
                                            <InputError
                                                message={
                                                    form.errors.public_email
                                                }
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="phone">Phone</Label>
                                            <Input
                                                id="phone"
                                                value={form.phone}
                                                onChange={form.handleChange}
                                                name="phone"
                                                placeholder="+1 (555) 000-0000"
                                            />
                                            <InputError
                                                message={form.errors.phone}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="location">
                                                Location
                                            </Label>
                                            <Input
                                                id="location"
                                                value={form.location}
                                                onChange={form.handleChange}
                                                name="location"
                                                placeholder="San Francisco, CA"
                                            />
                                            <InputError
                                                message={form.errors.location}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Step 4: Availability */}
                            {currentStep === 3 && (
                                <>
                                    <div className="flex items-center gap-2">
                                        <Checkbox
                                            id="available_for_hire"
                                            checked={form.available_for_hire}
                                            onCheckedChange={(checked) =>
                                                form.setData(
                                                    'available_for_hire',
                                                    checked as boolean,
                                                )
                                            }
                                        />
                                        <Label htmlFor="available_for_hire">
                                            Available for hire
                                        </Label>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="availability_label">
                                            Availability Label
                                        </Label>
                                        <Input
                                            id="availability_label"
                                            value={form.availability_label}
                                            onChange={form.handleChange}
                                            name="availability_label"
                                            placeholder="Open to opportunities"
                                        />
                                        <InputError
                                            message={
                                                form.errors.availability_label
                                            }
                                        />
                                    </div>
                                </>
                            )}

                            {/* Step 5: SEO & Social */}
                            {currentStep === 4 && (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="site_title">
                                            Site Title
                                        </Label>
                                        <Input
                                            id="site_title"
                                            value={form.site_title}
                                            onChange={form.handleChange}
                                            name="site_title"
                                            placeholder="My Portfolio"
                                        />
                                        <InputError
                                            message={form.errors.site_title}
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="meta_description">
                                            Meta Description
                                        </Label>
                                        <Textarea
                                            id="meta_description"
                                            value={form.meta_description}
                                            onChange={form.handleChange}
                                            name="meta_description"
                                            rows={2}
                                            placeholder="A brief description for search engines"
                                        />
                                        <InputError
                                            message={
                                                form.errors.meta_description
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="og_image">
                                            OG Image
                                        </Label>
                                        <Input
                                            id="og_image"
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                form.setData(
                                                    'og_image',
                                                    e.target.files?.[0] || null,
                                                )
                                            }
                                        />
                                        {settings.og_image && (
                                            <p className="text-xs text-muted-foreground">
                                                Current: {settings.og_image}
                                            </p>
                                        )}
                                        <InputError
                                            message={form.errors.og_image}
                                        />
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between">
                        <div>
                            {currentStep === 0 ? (
                                <Button type="button" variant="outline" asChild>
                                    <a href="/admin">Cancel</a>
                                </Button>
                            ) : (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handlePrev}
                                >
                                    <ChevronLeft className="mr-2 size-4" />
                                    Previous
                                </Button>
                            )}
                        </div>
                        <div className="flex items-center gap-3">
                            {currentStep < steps.length - 1 ? (
                                <Button type="button" onClick={handleNext}>
                                    Next
                                    <ChevronRight className="ml-2 size-4" />
                                </Button>
                            ) : (
                                <Button
                                    type="submit"
                                    disabled={form.processing}
                                >
                                    <Save className="mr-2 size-4" />
                                    {form.processing
                                        ? 'Saving...'
                                        : 'Save Settings'}
                                </Button>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}

SiteSettingsEdit.layout = {
    breadcrumbs: [{ title: 'Site Settings', href: '/admin/settings' }],
};
