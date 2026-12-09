import { Head, useForm, usePage } from '@inertiajs/react';
import {
    Clock,
    ExternalLink,
    Github,
    Linkedin,
    Mail,
    MapPin,
    MessageCircle,
    MessageSquare,
    Phone,
    Send,
    Twitter,
    User,
} from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { Section } from '@/components/portfolio/section';
import { FadeIn } from '@/components/portfolio/animation';
import {
    GridBackground,
    GlowOrb,
} from '@/components/portfolio/background-grid';
import type { SeoData, SiteSetting, SocialLink } from '@/types/portfolio';
import { store as contactStore } from '@/routes/contact';

interface ContactProps {
    settings: SiteSetting;
    socialLinks: SocialLink[];
    seo: SeoData;
}

function SocialIcon({
    platform,
    icon,
}: {
    platform: string;
    icon?: string | null;
}) {
    const platformLower = platform.toLowerCase();
    if (icon) {
        return <span className="text-lg">{icon}</span>;
    }
    if (platformLower === 'github') return <Github className="size-5" />;
    if (platformLower === 'linkedin') return <Linkedin className="size-5" />;
    if (platformLower === 'twitter' || platformLower === 'x')
        return <Twitter className="size-5" />;
    if (platformLower === 'whatsapp')
        return <MessageCircle className="size-5" />;
    return <ExternalLink className="size-5" />;
}

export default function Contact({ settings, socialLinks, seo }: ContactProps) {
    const canonicalUrl = usePage().props.canonical_url;
    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            name: '',
            email: '',
            subject: '',
            message: '',
            website: '', // honeypot
        });

    useEffect(() => {
        // Check for success flash message
        const params = new URLSearchParams(window.location.search);
        if (params.get('success')) {
            toast.success(
                "Message sent successfully! I'll get back to you soon.",
            );
            reset();
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(contactStore().url, {
            onSuccess: () => {
                toast.success(
                    "Message sent successfully! I'll get back to you soon.",
                );
                reset();
                clearErrors();
            },
            onError: (errors) => {
                if (errors.message) {
                    toast.error(errors.message);
                }
            },
        });
    };

    return (
        <>
            <Head>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta property="og:title" content={seo.title} />
                <meta property="og:description" content={seo.description} />
                {seo.ogImage && (
                    <meta property="og:image" content={seo.ogImage} />
                )}
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonicalUrl} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={seo.title} />
                <meta name="twitter:description" content={seo.description} />
                {seo.ogImage && (
                    <meta name="twitter:image" content={seo.ogImage} />
                )}
                <link rel="canonical" href={canonicalUrl} />
            </Head>

            {/* ===== Hero Banner ===== */}
            <section className="relative overflow-hidden border-b bg-muted/20 py-16 sm:py-20">
                <GridBackground />
                <GlowOrb className="-top-24 -left-24" size="300px" />
                <GlowOrb
                    className="-right-24 -bottom-24"
                    color="rgba(100, 100, 200, 0.08)"
                    size="250px"
                />
                <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10">
                            <Mail className="size-6 text-primary" />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                            <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
                                Get In Touch
                            </span>
                        </h1>
                        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                            Have a project in mind or just want to say hello?
                            I'd love to hear from you.
                        </p>
                    </FadeIn>
                </div>
            </section>

            <Section>
                <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5">
                    {/* Contact Form */}
                    <div className="lg:col-span-3">
                        <FadeIn>
                            <div className="overflow-hidden rounded-2xl border bg-card/50 backdrop-blur-sm">
                                <div className="border-b bg-muted/20 px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <MessageSquare className="size-4 text-muted-foreground" />
                                        <h2 className="text-sm font-semibold">
                                            Send a Message
                                        </h2>
                                    </div>
                                </div>
                                <div className="p-6 sm:p-8">
                                    <form
                                        onSubmit={handleSubmit}
                                        className="space-y-5"
                                    >
                                        <div className="grid gap-2">
                                            <Label
                                                htmlFor="name"
                                                className="flex items-center gap-1.5 text-sm font-medium"
                                            >
                                                <User className="size-3.5 text-muted-foreground" />
                                                Name
                                            </Label>
                                            <Input
                                                id="name"
                                                type="text"
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData(
                                                        'name',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="Your name"
                                                className="bg-background/80"
                                            />
                                            <InputError message={errors.name} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label
                                                htmlFor="email"
                                                className="flex items-center gap-1.5 text-sm font-medium"
                                            >
                                                <Mail className="size-3.5 text-muted-foreground" />
                                                Email
                                            </Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={data.email}
                                                onChange={(e) =>
                                                    setData(
                                                        'email',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="your@email.com"
                                                className="bg-background/80"
                                            />
                                            <InputError
                                                message={errors.email}
                                            />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label
                                                htmlFor="subject"
                                                className="flex items-center gap-1.5 text-sm font-medium"
                                            >
                                                <MessageSquare className="size-3.5 text-muted-foreground" />
                                                Subject
                                            </Label>
                                            <Input
                                                id="subject"
                                                type="text"
                                                value={data.subject}
                                                onChange={(e) =>
                                                    setData(
                                                        'subject',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="What's this about?"
                                                className="bg-background/80"
                                            />
                                            <InputError
                                                message={errors.subject}
                                            />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label
                                                htmlFor="message"
                                                className="flex items-center gap-1.5 text-sm font-medium"
                                            >
                                                <MessageSquare className="size-3.5 text-muted-foreground" />
                                                Message
                                            </Label>
                                            <Textarea
                                                id="message"
                                                value={data.message}
                                                onChange={(e) =>
                                                    setData(
                                                        'message',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                rows={6}
                                                placeholder="Tell me about your project..."
                                                className="resize-none bg-background/80"
                                            />
                                            <InputError
                                                message={errors.message}
                                            />
                                        </div>

                                        {/* Honeypot field - hidden */}
                                        <div className="hidden">
                                            <Label htmlFor="website">
                                                Website
                                            </Label>
                                            <Input
                                                id="website"
                                                type="text"
                                                name="website"
                                                tabIndex={-1}
                                                autoComplete="off"
                                                value={data.website}
                                                onChange={(e) =>
                                                    setData(
                                                        'website',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full shadow-lg shadow-primary/10"
                                        >
                                            {processing && <Spinner />}
                                            <Send className="mr-2 size-4" />
                                            Send Message
                                        </Button>
                                    </form>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Contact Info Sidebar */}
                    <div className="space-y-6 lg:col-span-2">
                        {/* Contact Info Card */}
                        <FadeIn delay={100}>
                            <Card className="overflow-hidden border bg-card/50 backdrop-blur-sm">
                                <div className="border-b bg-muted/20 px-6 py-4">
                                    <h3 className="text-sm font-semibold">
                                        Contact Information
                                    </h3>
                                </div>
                                <CardContent className="space-y-5 p-6">
                                    {settings.public_email && (
                                        <a
                                            href={`mailto:${settings.public_email}`}
                                            className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted/50"
                                        >
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                                                <Mail className="size-4" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-medium text-muted-foreground">
                                                    Email
                                                </p>
                                                <p className="mt-0.5 truncate text-sm font-medium transition-colors group-hover:text-primary">
                                                    {settings.public_email}
                                                </p>
                                            </div>
                                        </a>
                                    )}

                                    {settings.phone && (
                                        <a
                                            href={`tel:${settings.phone}`}
                                            className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted/50"
                                        >
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                                                <Phone className="size-4" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-medium text-muted-foreground">
                                                    Phone
                                                </p>
                                                <p className="mt-0.5 text-sm font-medium transition-colors group-hover:text-primary">
                                                    {settings.phone}
                                                </p>
                                            </div>
                                        </a>
                                    )}

                                    {settings.location && (
                                        <div className="flex items-start gap-3 rounded-lg p-3">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <MapPin className="size-4" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-medium text-muted-foreground">
                                                    Location
                                                </p>
                                                <p className="mt-0.5 text-sm font-medium">
                                                    {settings.location}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {settings.available_for_hire && (
                                        <div className="rounded-lg border border-green-200/50 bg-green-50/50 p-3 dark:border-green-800/50 dark:bg-green-950/20">
                                            <div className="flex items-center gap-2">
                                                <span className="relative flex h-2 w-2">
                                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                                                </span>
                                                <span className="text-sm font-medium text-green-700 dark:text-green-400">
                                                    {settings.availability_label ||
                                                        'Available for hire'}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </FadeIn>

                        {/* Social Links Card */}
                        {socialLinks.length > 0 && (
                            <FadeIn delay={200}>
                                <Card className="overflow-hidden border bg-card/50 backdrop-blur-sm">
                                    <div className="border-b bg-muted/20 px-6 py-4">
                                        <h3 className="text-sm font-semibold">
                                            Follow Me
                                        </h3>
                                    </div>
                                    <CardContent className="p-4">
                                        <div className="grid grid-cols-3 gap-2">
                                            {socialLinks.map((link) => (
                                                <a
                                                    key={link.id}
                                                    href={link.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group flex flex-col items-center gap-1.5 rounded-lg p-3 text-muted-foreground transition-all duration-200 hover:bg-primary/5 hover:text-primary"
                                                >
                                                    <span className="transition-transform duration-200 group-hover:scale-110">
                                                        <SocialIcon
                                                            platform={
                                                                link.platform
                                                            }
                                                            icon={link.icon}
                                                        />
                                                    </span>
                                                    <span className="text-[10px] font-medium tracking-wider uppercase">
                                                        {link.platform}
                                                    </span>
                                                </a>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </FadeIn>
                        )}

                        {/* Response Time Note */}
                        <FadeIn delay={300}>
                            <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                                <div className="flex items-start gap-3">
                                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Clock className="size-4" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">
                                            Quick Response
                                        </p>
                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                            I typically respond within 24 hours
                                            on business days.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </Section>
        </>
    );
}
