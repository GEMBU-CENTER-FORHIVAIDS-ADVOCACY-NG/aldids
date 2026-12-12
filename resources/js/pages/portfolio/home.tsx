import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Award,
    Code2,
    Download,
    ExternalLink,
    Github,
    GraduationCap,
    Linkedin,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Send,
    Twitter,
} from 'lucide-react';
import { CodeWindow } from '@/components/portfolio/code-window';
import { FadeIn } from '@/components/portfolio/animation';
import { GridBackground } from '@/components/portfolio/background-grid';
import { TechMarquee } from '@/components/portfolio/marquee';
import { ProjectCard } from '@/components/portfolio/project-card';
import { Section, SectionHeading } from '@/components/portfolio/section';
import { Button } from '@/components/ui/button';
import {
    deriveName,
    formatDateRange,
    yearsOfExperience,
} from '@/lib/portfolio';
import { contact } from '@/routes';
import { index as projectsIndex } from '@/routes/projects';
import type {
    Certification,
    Education,
    Experience,
    Project,
    SeoData,
    Service,
    SiteSetting,
    Skill,
    SocialLink,
    Testimonial,
} from '@/types/portfolio';

type SkillsByCategory = Record<string, Skill[]>;

interface HomeProps {
    settings: SiteSetting;
    skills: SkillsByCategory;
    featuredProjects: Project[];
    projectCount: number;
    services: Service[];
    experiences: Experience[];
    educations: Education[];
    certifications: Certification[];
    testimonials: Testimonial[];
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
    const p = platform.toLowerCase();
    if (icon) return <span className="text-base leading-none">{icon}</span>;
    if (p === 'github') return <Github className="size-4" />;
    if (p === 'linkedin') return <Linkedin className="size-4" />;
    if (p === 'twitter' || p === 'x') return <Twitter className="size-4" />;
    if (p === 'whatsapp') return <MessageCircle className="size-4" />;
    return <ExternalLink className="size-4" />;
}

function DetailRow({
    icon,
    label,
    value,
    href,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    href?: string;
}) {
    const content = (
        <>
            <span className="flex size-9 shrink-0 items-center justify-center border border-border text-pf-accent">
                {icon}
            </span>
            <span className="min-w-0 flex-1">
                <span className="block font-mono text-[10px] tracking-[0.18em] text-pf-faint uppercase">
                    {label}
                </span>
                <span className="mt-1 block truncate text-sm text-foreground/85">
                    {value}
                </span>
            </span>
        </>
    );

    const className =
        'flex items-center gap-4 border-b border-border py-4 transition-colors hover:border-primary/40';

    return href ? (
        <a href={href} className={className}>
            {content}
        </a>
    ) : (
        <div className={className}>{content}</div>
    );
}

export default function Home({
    settings,
    skills,
    featuredProjects,
    projectCount,
    services,
    experiences,
    educations,
    certifications,
    testimonials,
    socialLinks,
    seo,
}: HomeProps) {
    const canonicalUrl = usePage().props.canonical_url;
    const name = deriveName(settings);
    const role = settings.hero_headline || 'Full Stack Developer';
    const allSkills = Object.values(skills).flat();
    const stack = allSkills.map((skill) => skill.name);
    const experienceYears = yearsOfExperience([
        ...experiences.map((exp) => exp.start_date),
        ...featuredProjects.map((project) => project.started_at),
    ]);

    const intro = (
        settings.hero_subheadline ||
        'I build fast, thoughtful digital products.'
    )
        .trim()
        .replace(/[.\s]+$/, '');

    const stats = [
        { value: projectCount, suffix: '', label: 'Projects shipped' },
        { value: allSkills.length, suffix: '', label: 'Technologies' },
        { value: experienceYears, suffix: '+', label: 'Years experience' },
        { value: services.length, suffix: '', label: 'Services offered' },
    ].filter((stat) => stat.value > 0);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name,
        description:
            settings.hero_subheadline ||
            settings.meta_description ||
            'Full Stack Developer',
        url: canonicalUrl,
        sameAs: socialLinks.map((link) => link.url),
        jobTitle: experiences[0]?.position ?? role,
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
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </Head>

            {/* ============ HERO ============ */}
            <section className="relative isolate overflow-hidden border-b border-border">
                <GridBackground />
                <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-96"
                    style={{
                        background:
                            'radial-gradient(ellipse at 60% 0%, rgba(168,135,42,0.12), transparent 70%)',
                    }}
                    aria-hidden="true"
                />
                {/* Oversized outlined wordmark behind the hero copy */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -bottom-10 hidden text-[16rem] leading-none font-bold tracking-tighter text-transparent select-none lg:block"
                    style={{
                        WebkitTextStroke: '1px rgba(168, 135, 42, 0.13)',
                    }}
                >
                    {(
                        settings.site_title?.split(/[—|-]/)[0]?.trim() ||
                        'ALDIDS'
                    ).toUpperCase()}
                </span>

                <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8 lg:pt-32 lg:pb-20">
                    {/* Meta row: availability + socials */}
                    <FadeIn>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            {settings.available_for_hire ? (
                                <div className="inline-flex items-center gap-3 border border-primary/30 bg-primary/5 px-3 py-2">
                                    <span className="relative flex size-2">
                                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                                    </span>
                                    <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-pf-accent uppercase">
                                        {settings.availability_label ||
                                            'Available for hire'}
                                    </span>
                                </div>
                            ) : (
                                <span />
                            )}

                            {socialLinks.length > 0 && (
                                <div className="flex items-center gap-3">
                                    <span className="hidden font-mono text-[10px] tracking-[0.22em] text-pf-faint uppercase sm:block">
                                        Find me on
                                    </span>
                                    <div className="flex gap-2">
                                        {socialLinks.map((link) => (
                                            <a
                                                key={link.id}
                                                href={link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={link.platform}
                                                className="flex size-9 items-center justify-center border border-border text-pf-muted transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-pf-accent"
                                            >
                                                <SocialIcon
                                                    platform={link.platform}
                                                    icon={link.icon}
                                                />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </FadeIn>

                    <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:items-center lg:gap-12">
                    {/* Hero copy */}
                    <div className="lg:col-span-7">
                        <FadeIn delay={90}>
                            <p className="font-mono text-[11px] tracking-[0.28em] text-pf-faint uppercase">
                                {name}{' '}
                                <span className="mx-2 text-pf-accent">//</span>{' '}
                                <span className="text-foreground/80">
                                    {role}
                                </span>
                            </p>
                        </FadeIn>

                        <FadeIn delay={160}>
                            <h1 className="mt-6 max-w-3xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.045em]">
                                Turning ideas into
                                <br />
                                <span className="text-pf-accent">
                                    working software.
                                </span>
                            </h1>
                            <div
                                className="mt-8 h-1 w-20 bg-primary"
                                aria-hidden="true"
                            />
                        </FadeIn>

                        <FadeIn delay={240}>
                            <p className="mt-8 max-w-xl text-base leading-relaxed text-pf-muted sm:text-lg">
                                {intro}.{' '}
                                <span className="text-pf-faint">
                                    As a {role.toLowerCase()}, I care about the
                                    details that turn a good idea into great
                                    software.
                                </span>
                            </p>
                        </FadeIn>

                        <FadeIn delay={320}>
                            <div className="mt-10 flex flex-wrap items-center gap-4">
                                <Button
                                    asChild
                                    size="lg"
                                    className="h-12 px-6 tracking-[0.14em] uppercase"
                                >
                                    <Link href={projectsIndex()}>
                                        Explore my work
                                        <ArrowUpRight className="ml-2 size-4" />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="lg"
                                    className="h-12 px-6 tracking-[0.14em] uppercase"
                                >
                                    <Link href={contact()}>
                                        Let&apos;s talk
                                        <ArrowRight className="ml-2 size-4" />
                                    </Link>
                                </Button>
                            </div>
                        </FadeIn>

                        <FadeIn delay={400}>
                            <a
                                href="#about"
                                className="mt-14 inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-pf-faint uppercase transition-colors hover:text-pf-accent"
                            >
                                <ArrowDown className="size-3.5" />
                                Scroll to explore
                            </a>
                        </FadeIn>
                    </div>

                    {/* Hero visual */}
                    <div className="lg:col-span-5">
                        <FadeIn direction="right" delay={240}>
                            <CodeWindow
                                name={name}
                                role={role}
                                stack={stack}
                                available={settings.available_for_hire}
                            />
                        </FadeIn>
                    </div>
                    </div>

                    {/* Stats strip, anchored to the bottom of the hero */}
                    {stats.length > 0 && (
                        <div className="mt-16 border border-border bg-card/30">
                            <div className="grid grid-cols-2 sm:grid-cols-4">
                                {stats.map((stat, index) => (
                                    <div
                                        key={stat.label}
                                        className={`px-5 py-8 sm:px-8 sm:py-10 ${
                                            index % 2 === 1 ? 'border-l' : ''
                                        } ${index !== 0 ? 'sm:border-l' : ''} ${
                                            index > 1
                                                ? 'border-t sm:border-t-0'
                                                : ''
                                        }`}
                                    >
                                        <div className="text-3xl font-bold tracking-tight sm:text-4xl">
                                            {stat.value}
                                            <span className="text-pf-accent">
                                                {stat.suffix}
                                            </span>
                                        </div>
                                        <div className="mt-2 font-mono text-[10px] tracking-[0.2em] text-pf-faint uppercase">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Tech marquee */}
                {stack.length > 0 && (
                    <div className="border-t border-border bg-muted/20">
                        <TechMarquee items={stack} />
                    </div>
                )}
            </section>

            {/* ============ ABOUT ============ */}
            {(settings.about_title || settings.about_body) && (
                <Section id="about">
                    <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:order-2 lg:col-span-7">
                            <SectionHeading
                                eyebrow="01 / About"
                                title={
                                    <>
                                        A little about{' '}
                                        <span className="text-pf-accent">
                                            me.
                                        </span>
                                    </>
                                }
                            />

                            <FadeIn>
                                {settings.about_body && (
                                    <div
                                        className="portfolio-prose max-w-2xl text-base leading-8 text-pf-muted"
                                        dangerouslySetInnerHTML={{
                                            __html: settings.about_body,
                                        }}
                                    />
                                )}

                                <div className="mt-9 grid gap-x-10 sm:grid-cols-2">
                                    {settings.public_email && (
                                        <DetailRow
                                            icon={<Mail className="size-4" />}
                                            label="Email"
                                            value={settings.public_email}
                                            href={`mailto:${settings.public_email}`}
                                        />
                                    )}
                                    {settings.location && (
                                        <DetailRow
                                            icon={<MapPin className="size-4" />}
                                            label="Based in"
                                            value={settings.location}
                                        />
                                    )}
                                    {settings.phone && (
                                        <DetailRow
                                            icon={<Phone className="size-4" />}
                                            label="Phone"
                                            value={settings.phone}
                                            href={`tel:${settings.phone}`}
                                        />
                                    )}
                                    <DetailRow
                                        icon={<Code2 className="size-4" />}
                                        label="Focus"
                                        value={role}
                                    />
                                </div>

                                <div className="mt-8 flex flex-wrap gap-4">
                                    {settings.resume_file && (
                                        <Button asChild variant="outline">
                                            <a
                                                href={`/storage/${settings.resume_file}`}
                                                download
                                            >
                                                <Download className="mr-2 size-4" />
                                                Download résumé
                                            </a>
                                        </Button>
                                    )}
                                    <Button asChild variant="ghost">
                                        <Link href={contact()}>
                                            Get in touch
                                            <ArrowRight className="ml-2 size-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </FadeIn>
                        </div>

                        <div className="lg:order-1 lg:col-span-5">
                            <FadeIn direction="right" delay={140}>
                                <div className="corner-border relative border border-border bg-card/40 p-3">
                                    {settings.profile_photo ? (
                                        <img
                                            src={`/storage/${settings.profile_photo}`}
                                            alt={`${name}, ${role}`}
                                            className="aspect-[4/5] w-full object-cover grayscale-[15%]"
                                        />
                                    ) : (
                                        <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden bg-[linear-gradient(145deg,rgba(168,135,42,0.10),transparent_55%)]">
                                            <span className="absolute top-5 left-5 font-mono text-[10px] tracking-[0.2em] text-pf-accent uppercase">
                                                ALDIDS
                                            </span>
                                            <img
                                                src="/images/brand/aldids-logo.svg"
                                                alt="ALDIDS logo"
                                                className="w-[46%] max-w-[220px] drop-shadow-[0_24px_24px_rgba(0,0,0,0.35)]"
                                            />
                                            <span className="mt-6 font-mono text-[10px] tracking-[0.2em] text-pf-faint uppercase">
                                                {name}
                                            </span>
                                        </div>
                                    )}
                                    <div className="absolute -bottom-4 left-8 border border-primary/40 bg-background px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-pf-accent uppercase">
                                        {role}
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                    </div>
                </Section>
            )}

            {/* ============ SKILLS ============ */}
            {Object.keys(skills).length > 0 && (
                <Section
                    id="skills"
                    className="border-y border-border bg-muted/20"
                >
                    <SectionHeading
                        eyebrow="02 / Toolkit"
                        title={
                            <>
                                Things I{' '}
                                <span className="text-pf-accent">
                                    work with.
                                </span>
                            </>
                        }
                        subtitle="A practical stack built around solving problems, not chasing trends."
                    />
                    <div className="border-t border-border">
                        {Object.entries(skills).map(
                            ([category, categorySkills], catIndex) => (
                                <FadeIn key={category} delay={catIndex * 80}>
                                    <div className="group grid gap-5 border-b border-border py-8 transition-colors duration-300 hover:bg-card/60 lg:grid-cols-[260px_1fr] lg:gap-12 lg:px-4">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <span className="font-mono text-[10px] text-pf-faint">
                                                    {String(catIndex + 1).padStart(
                                                        2,
                                                        '0',
                                                    )}
                                                </span>
                                                <h3 className="mt-2 font-mono text-xs font-semibold tracking-[0.2em] text-pf-accent uppercase">
                                                    {category || 'General'}
                                                </h3>
                                            </div>
                                            <span className="font-mono text-[10px] text-pf-faint lg:pt-1">
                                                {String(
                                                    categorySkills.length,
                                                ).padStart(2, '0')}
                                                {' skills'}
                                            </span>
                                        </div>
                                        <div className="grid gap-x-12 gap-y-5 sm:grid-cols-2">
                                            {categorySkills.map((skill) => (
                                                <div key={skill.id}>
                                                    <div className="flex items-center justify-between gap-3 text-sm">
                                                        <span className="flex items-center gap-2 text-foreground/85">
                                                            {skill.icon && (
                                                                <span className="text-base leading-none">
                                                                    {skill.icon}
                                                                </span>
                                                            )}
                                                            {skill.name}
                                                        </span>
                                                        {skill.proficiency !=
                                                            null && (
                                                            <span className="font-mono text-[10px] text-pf-faint">
                                                                {
                                                                    skill.proficiency
                                                                }
                                                                %
                                                            </span>
                                                        )}
                                                    </div>
                                                    {skill.proficiency !=
                                                        null && (
                                                        <div className="mt-2 h-px w-full bg-foreground/10">
                                                            <div
                                                                className="h-px bg-primary"
                                                                style={{
                                                                    width: `${skill.proficiency}%`,
                                                                }}
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </FadeIn>
                            ),
                        )}
                    </div>
                </Section>
            )}

            {/* ============ FEATURED WORK ============ */}
            {featuredProjects.length > 0 && (
                <Section id="work">
                    <SectionHeading
                        eyebrow="03 / Selected work"
                        title={
                            <>
                                Recent{' '}
                                <span className="text-pf-accent">work.</span>
                            </>
                        }
                        subtitle="A few things I've designed, built, and shipped end to end."
                    />
                    <div className="grid gap-6 lg:grid-cols-2">
                        {featuredProjects.map((project, index) => {
                            const isLarge =
                                index === 0 && featuredProjects.length > 1;
                            return (
                                <div
                                    key={project.id}
                                    className={
                                        isLarge ? 'lg:col-span-2' : undefined
                                    }
                                >
                                    <FadeIn delay={index * 90}>
                                        <ProjectCard
                                            project={project}
                                            index={index}
                                            featured={isLarge}
                                        />
                                    </FadeIn>
                                </div>
                            );
                        })}
                    </div>
                    <FadeIn>
                        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8">
                            <span className="font-mono text-[10px] tracking-[0.2em] text-pf-faint uppercase">
                                {projectCount} projects in the archive
                            </span>
                            <Button asChild variant="outline" size="lg">
                                <Link href={projectsIndex()}>
                                    Browse all {projectCount} projects
                                    <ArrowRight className="ml-2 size-4" />
                                </Link>
                            </Button>
                        </div>
                    </FadeIn>
                </Section>
            )}

            {/* ============ SERVICES ============ */}
            {services.length > 0 && (
                <Section
                    id="services"
                    className="border-y border-border bg-muted/20"
                >
                    <SectionHeading
                        eyebrow="04 / Services"
                        title={
                            <>
                                How I can{' '}
                                <span className="text-pf-accent">help.</span>
                            </>
                        }
                        subtitle="From first idea to production release — pick the piece you need."
                    />
                    <div className="border-t border-border">
                        {services.map((service, index) => (
                            <FadeIn key={service.id} delay={index * 80}>
                                <Link
                                    href={contact()}
                                    className="group grid items-center gap-x-8 gap-y-3 border-b border-border px-2 py-7 transition-colors duration-300 hover:bg-primary/5 sm:px-4 lg:grid-cols-[56px_280px_1fr_48px]"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="font-mono text-[10px] text-pf-faint">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <span className="flex size-11 shrink-0 items-center justify-center border border-primary/30 text-xl text-pf-accent">
                                            {service.icon || (
                                                <Code2 className="size-5" />
                                            )}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-semibold transition-colors group-hover:text-pf-accent">
                                        {service.title}
                                    </h3>
                                    {service.description ? (
                                        <p className="max-w-xl text-sm leading-relaxed text-pf-muted">
                                            {service.description}
                                        </p>
                                    ) : (
                                        <span />
                                    )}
                                    <span className="hidden size-11 items-center justify-center justify-self-end border border-border text-pf-accent transition-colors group-hover:border-primary/50 group-hover:bg-primary/10 sm:flex">
                                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </span>
                                </Link>
                            </FadeIn>
                        ))}
                    </div>
                </Section>
            )}

            {/* ============ EXPERIENCE + CREDENTIALS ============ */}
            {(experiences.length > 0 ||
                educations.length > 0 ||
                certifications.length > 0) && (
                <Section id="experience">
                    <SectionHeading
                        eyebrow="05 / Journey"
                        title={
                            <>
                                Where I&apos;ve{' '}
                                <span className="text-pf-accent">been.</span>
                            </>
                        }
                    />
                    <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
                        {experiences.length > 0 && (
                            <div className="lg:col-span-7">
                                <h3 className="mb-9 font-mono text-[11px] font-semibold tracking-[0.22em] text-pf-faint uppercase">
                                    Experience
                                </h3>
                                <div className="border-l border-border pl-8">
                                    {experiences.map((exp, index) => (
                                        <FadeIn
                                            key={exp.id}
                                            delay={index * 90}
                                            className="relative pb-10 last:pb-0"
                                        >
                                            <span
                                                className="absolute top-1.5 -left-[2.375rem] size-2.5 border-2 border-primary bg-background"
                                                aria-hidden="true"
                                            />
                                            <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                                                <h4 className="text-lg font-semibold">
                                                    {exp.position}
                                                </h4>
                                                <span className="font-mono text-[10px] tracking-wider text-pf-accent uppercase">
                                                    {formatDateRange(
                                                        exp.start_date,
                                                        exp.end_date,
                                                        exp.is_current,
                                                    )}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-sm font-medium text-pf-muted">
                                                {exp.company}
                                                {exp.location && (
                                                    <span className="text-pf-faint">
                                                        {' '}
                                                        · {exp.location}
                                                    </span>
                                                )}
                                            </p>
                                            {exp.description && (
                                                <p className="mt-3 max-w-xl text-sm leading-relaxed text-pf-muted">
                                                    {exp.description}
                                                </p>
                                            )}
                                        </FadeIn>
                                    ))}
                                </div>
                            </div>
                        )}

                        {(educations.length > 0 ||
                            certifications.length > 0) && (
                            <div className="lg:col-span-5">
                                <h3 className="mb-9 font-mono text-[11px] font-semibold tracking-[0.22em] text-pf-faint uppercase">
                                    Education &amp; credentials
                                </h3>
                                <div className="space-y-4">
                                    {educations.map((edu, index) => (
                                        <FadeIn key={edu.id} delay={index * 70}>
                                            <div className="group border-b border-border pb-5 transition-colors hover:border-primary/35">
                                                <div className="flex items-start gap-4">
                                                    <GraduationCap className="mt-0.5 size-5 shrink-0 text-pf-accent" />
                                                    <div className="min-w-0 flex-1">
                                                        <h4 className="font-semibold">
                                                            {edu.title}
                                                        </h4>
                                                        <p className="mt-1 text-sm text-pf-muted">
                                                            {edu.institution}
                                                        </p>
                                                        {edu.description && (
                                                            <p className="mt-2 text-xs leading-relaxed text-pf-faint">
                                                                {
                                                                    edu.description
                                                                }
                                                            </p>
                                                        )}
                                                        <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-wider text-pf-faint uppercase">
                                                            <span>
                                                                {formatDateRange(
                                                                    edu.start_date,
                                                                    edu.end_date,
                                                                )}
                                                            </span>
                                                            {edu.credential_url && (
                                                                <a
                                                                    href={
                                                                        edu.credential_url
                                                                    }
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-pf-accent hover:underline"
                                                                >
                                                                    Credential ↗
                                                                </a>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </FadeIn>
                                    ))}

                                    {certifications.map((cert, index) => (
                                        <FadeIn
                                            key={cert.id}
                                            delay={
                                                (educations.length + index) * 70
                                            }
                                        >
                                            <div className="group border-b border-border pb-5 transition-colors hover:border-primary/35">
                                                <div className="flex items-start gap-4">
                                                    <Award className="mt-0.5 size-5 shrink-0 text-pf-accent" />
                                                    <div className="min-w-0 flex-1">
                                                        <h4 className="font-semibold">
                                                            {cert.title}
                                                        </h4>
                                                        <p className="mt-1 text-sm text-pf-muted">
                                                            {cert.institution}
                                                        </p>
                                                        <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-wider text-pf-faint uppercase">
                                                            <span>
                                                                {formatDateRange(
                                                                    cert.start_date,
                                                                    cert.end_date,
                                                                )}
                                                            </span>
                                                            {cert.credential_url && (
                                                                <a
                                                                    href={
                                                                        cert.credential_url
                                                                    }
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-pf-accent hover:underline"
                                                                >
                                                                    Credential ↗
                                                                </a>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </FadeIn>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </Section>
            )}

            {/* ============ TESTIMONIALS ============ */}
            {testimonials.length > 0 && (
                <Section
                    id="testimonials"
                    className="border-y border-border bg-muted/20"
                >
                    <SectionHeading
                        eyebrow="06 / Kind words"
                        title={
                            <>
                                People I&apos;ve{' '}
                                <span className="text-pf-accent">
                                    worked with.
                                </span>
                            </>
                        }
                    />
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {testimonials.map((testimonial, index) => (
                            <FadeIn key={testimonial.id} delay={index * 80}>
                                <figure className="relative flex h-full flex-col border border-border bg-card/50 p-7">
                                    <span
                                        className="absolute top-2 right-5 text-7xl leading-none text-pf-accent select-none"
                                        aria-hidden="true"
                                    >
                                        &ldquo;
                                    </span>
                                    <blockquote className="relative flex-1 text-sm leading-relaxed text-pf-muted">
                                        {testimonial.quote}
                                    </blockquote>
                                    <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                                        {testimonial.avatar ? (
                                            <img
                                                src={`/storage/${testimonial.avatar}`}
                                                alt={testimonial.author_name}
                                                className="size-10 border border-border object-cover"
                                            />
                                        ) : (
                                            <span className="flex size-10 items-center justify-center border border-primary/30 font-mono text-xs text-pf-accent">
                                                {testimonial.author_name.charAt(
                                                    0,
                                                )}
                                            </span>
                                        )}
                                        <div>
                                            <p className="text-sm font-semibold">
                                                {testimonial.author_name}
                                            </p>
                                            {testimonial.author_role && (
                                                <p className="text-xs text-pf-faint">
                                                    {testimonial.author_role}
                                                </p>
                                            )}
                                        </div>
                                    </figcaption>
                                </figure>
                            </FadeIn>
                        ))}
                    </div>
                </Section>
            )}

            {/* ============ CONTACT CTA ============ */}
            <section id="contact" className="scroll-mt-20 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="corner-border relative overflow-hidden border border-[#26231e] bg-[#26231e] px-6 py-16 text-center sm:px-16 sm:py-24">
                            <div
                                className="pointer-events-none absolute inset-0"
                                style={{
                                    background:
                                        'radial-gradient(ellipse at 50% 0%, rgba(201,164,58,0.16), transparent 65%)',
                                }}
                                aria-hidden="true"
                            />
                            <div className="relative">
                                <div className="mb-7 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#c4a94d] uppercase">
                                    07 / Contact
                                </div>
                                <h2 className="mx-auto max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight text-[#faf9f6] sm:text-6xl">
                                    Have something in mind?
                                    <br />
                                    <span className="text-[#c4a94d]">
                                        Let&apos;s build it.
                                    </span>
                                </h2>
                                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#c9c2b2] sm:text-lg">
                                    Got a project, a question, or just want to
                                    say hello? My inbox is always open.
                                </p>
                                <div className="mt-10 flex flex-wrap justify-center gap-4">
                                    <Button
                                        asChild
                                        size="lg"
                                        className="h-12 px-6 tracking-[0.14em] uppercase"
                                    >
                                        <Link href={contact()}>
                                            <Send className="mr-2 size-4" />
                                            Send a message
                                        </Link>
                                    </Button>
                                    {settings.public_email && (
                                        <Button
                                            asChild
                                            variant="outline"
                                            size="lg"
                                            className="h-12 max-w-full border-[#faf9f6]/30 bg-transparent px-6 text-[#faf9f6] hover:bg-white/10 hover:text-white"
                                        >
                                            <a
                                                href={`mailto:${settings.public_email}`}
                                                className="truncate"
                                            >
                                                {settings.public_email}
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </>
    );
}
