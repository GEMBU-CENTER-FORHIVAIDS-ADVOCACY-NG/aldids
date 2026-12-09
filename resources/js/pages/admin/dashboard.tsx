import { Head, Link } from '@inertiajs/react';
import {
    BadgeCheck,
    Briefcase,
    CalendarDays,
    Image,
    Inbox,
    Mail,
    Plus,
    Settings2,
    Sparkles,
} from 'lucide-react';
import { NewBadge } from '@/components/admin/admin-badges';
import { AdminIconTile } from '@/components/admin/admin-icon-tile';
import {
    ActivityAreaChart,
    ContentBars,
    DonutChart,
    MonthlyBars,
} from '@/components/admin/admin-charts';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { AdminStatCard } from '@/components/admin/admin-stat-card';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatDate } from '@/lib/portfolio';
import { dashboard } from '@/routes';

interface Stats {
    totalProjects: number;
    publishedProjects: number;
    draftProjects: number;
    featuredProjects: number;
    totalSkills: number;
    visibleSkills: number;
    skillCategories: number;
    totalMessages: number;
    unreadMessages: number;
    readMessages: number;
    messagesToday: number;
    messagesThisWeek: number;
    messagesLastWeek: number;
    totalImages: number;
    experiencesCount: number;
    educationsCount: number;
    certificationsCount: number;
    testimonialsCount: number;
    servicesCount: number;
    contentBlocks: number;
}

interface ChartPoint {
    label: string;
    count: number;
}

interface RecentMessage {
    id: number;
    name: string;
    email: string;
    subject: string;
    created_at: string;
    is_read: boolean;
}

interface RecentProject {
    id: number;
    title: string;
    slug: string;
    status: string;
    is_featured: boolean;
    thumbnail_url: string | null;
    updated_at: string | null;
}

interface DashboardProps {
    today: string;
    stats: Stats;
    messageTrend: ChartPoint[];
    monthlyMessages: ChartPoint[];
    projectsByStatus: Array<{ status: string; count: number }>;
    recentMessages: RecentMessage[];
    recentProjects: RecentProject[];
}

const quickActions = [
    { label: 'New project', href: '/admin/projects/create', icon: Plus },
    { label: 'Manage skills', href: '/admin/skills', icon: BadgeCheck },
    { label: 'Open inbox', href: '/admin/messages', icon: Inbox },
    { label: 'Site settings', href: '/admin/settings', icon: Settings2 },
];

export default function Dashboard({
    today,
    stats,
    messageTrend,
    monthlyMessages,
    projectsByStatus,
    recentMessages,
    recentProjects,
}: DashboardProps) {
    const projectSegments = projectsByStatus.map(({ status, count }) => ({
        label: status,
        value: count,
        color: status === 'Published' ? 'var(--chart-2)' : 'var(--chart-4)',
    }));

    const contentBreakdown = [
        {
            label: 'Experience',
            count: stats.experiencesCount,
            href: '/admin/experiences',
        },
        {
            label: 'Education',
            count: stats.educationsCount,
            href: '/admin/educations',
        },
        {
            label: 'Certifications',
            count: stats.certificationsCount,
            href: '/admin/certifications',
        },
        {
            label: 'Testimonials',
            count: stats.testimonialsCount,
            href: '/admin/testimonials',
        },
        {
            label: 'Services',
            count: stats.servicesCount,
            href: '/admin/services',
        },
    ];

    return (
        <>
            <Head title="Dashboard" />

            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Control panel"
                    title="Dashboard"
                    description="Your portfolio at a glance, with the latest inbox and content activity."
                    actions={
                        <div className="flex items-center gap-3">
                            <p className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
                                <CalendarDays className="size-4" />
                                {today}
                            </p>
                            <Button asChild>
                                <Link href="/admin/projects/create">
                                    <Plus className="size-4" />
                                    New project
                                </Link>
                            </Button>
                        </div>
                    }
                />

                <section aria-label="Portfolio key performance indicators">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="admin-group-label">Key metrics</h2>
                        <span className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                            Live totals
                        </span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
                        <AdminStatCard
                            label="Projects"
                            value={stats.totalProjects}
                            icon={Briefcase}
                            href="/admin/projects"
                            linkLabel="Manage projects"
                            hint={
                                <>
                                    {stats.publishedProjects} published ·{' '}
                                    {stats.draftProjects} drafts
                                </>
                            }
                        />
                        <AdminStatCard
                            label="Unread messages"
                            value={stats.unreadMessages}
                            icon={Mail}
                            href="/admin/messages"
                            linkLabel="Open inbox"
                            hint={
                                stats.unreadMessages > 0
                                    ? `${stats.totalMessages} total · ${stats.readMessages} read`
                                    : `All caught up · ${stats.totalMessages} total messages`
                            }
                        />
                        <AdminStatCard
                            label="Visible skills"
                            value={stats.visibleSkills}
                            icon={BadgeCheck}
                            href="/admin/skills"
                            linkLabel="Manage skills"
                            hint={`${stats.skillCategories} categories · ${stats.totalSkills} skills total`}
                        />
                        <AdminStatCard
                            label="Content entries"
                            value={stats.contentBlocks}
                            icon={Sparkles}
                            href="/admin/experiences"
                            linkLabel="Manage content"
                            hint="Experience, education, services and more"
                        />
                        <AdminStatCard
                            label="Project images"
                            value={stats.totalImages}
                            icon={Image}
                            href="/admin/projects"
                            linkLabel="Manage gallery"
                            hint={`${stats.featuredProjects} featured projects`}
                        />
                        <AdminStatCard
                            label="Messages this week"
                            value={stats.messagesThisWeek}
                            icon={Inbox}
                            href="/admin/messages"
                            linkLabel="View activity"
                            hint={`${stats.messagesToday} today · ${stats.messagesLastWeek} last week`}
                        />
                    </div>
                </section>

                <section
                    aria-label="Portfolio analytics"
                    className="grid gap-6 lg:grid-cols-3"
                >
                    <Card className="section-card lg:col-span-2">
                        <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                            <div>
                                <CardTitle className="flex items-center gap-3">
                                    <AdminIconTile icon={Inbox} size="sm" />
                                    Message activity
                                </CardTitle>
                                <CardDescription className="mt-2">
                                    Contact form submissions over the past two
                                    weeks.
                                </CardDescription>
                            </div>
                            <span className="shrink-0 border border-border px-2 py-1 font-mono text-[0.625rem] tracking-wide text-muted-foreground uppercase">
                                14 days
                            </span>
                        </CardHeader>
                        <CardContent>
                            <ActivityAreaChart
                                data={messageTrend}
                                unit="message"
                            />
                        </CardContent>
                    </Card>

                    <Card className="section-card">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                                <AdminIconTile icon={Briefcase} size="sm" />
                                Project status
                            </CardTitle>
                            <CardDescription className="mt-2">
                                Published work and drafts in your portfolio.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <DonutChart
                                segments={projectSegments}
                                centerLabel="projects"
                            />
                            <div className="mt-5 grid grid-cols-2 gap-3">
                                {projectSegments.map((segment) => (
                                    <div
                                        key={segment.label}
                                        className="flex items-center gap-2 text-xs"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="size-2.5 shrink-0 rounded-full"
                                            style={{
                                                backgroundColor: segment.color,
                                            }}
                                        />
                                        <span className="text-muted-foreground">
                                            {segment.label}
                                        </span>
                                        <span className="ml-auto font-mono tabular-nums">
                                            {segment.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </section>

                <section
                    aria-label="Message and content breakdown"
                    className="grid gap-6 lg:grid-cols-2"
                >
                    <Card className="section-card">
                        <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                            <div>
                                <CardTitle className="flex items-center gap-3">
                                    <AdminIconTile icon={Mail} size="sm" />
                                    Monthly messages
                                </CardTitle>
                                <CardDescription className="mt-2">
                                    Incoming messages across the last six
                                    months.
                                </CardDescription>
                            </div>
                            <Button variant="link" size="sm" asChild>
                                <Link href="/admin/messages">Open inbox →</Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <MonthlyBars
                                data={monthlyMessages}
                                unit="message"
                            />
                        </CardContent>
                    </Card>

                    <Card className="section-card">
                        <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                            <div>
                                <CardTitle className="flex items-center gap-3">
                                    <AdminIconTile icon={Sparkles} size="sm" />
                                    Content library
                                </CardTitle>
                                <CardDescription className="mt-2">
                                    Portfolio records broken down by type.
                                </CardDescription>
                            </div>
                            <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                {stats.contentBlocks} total
                            </span>
                        </CardHeader>
                        <CardContent>
                            <ContentBars rows={contentBreakdown} />
                        </CardContent>
                    </Card>
                </section>

                <section
                    aria-label="Recent activity and shortcuts"
                    className="grid gap-6 lg:grid-cols-3"
                >
                    <Card className="section-card lg:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
                            <CardTitle className="flex items-center gap-3">
                                <AdminIconTile icon={Inbox} size="sm" />
                                Recent messages
                            </CardTitle>
                            <Button variant="link" size="sm" asChild>
                                <Link href="/admin/messages">View all →</Link>
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {recentMessages.length === 0 ? (
                                <div className="py-12 text-center">
                                    <Inbox className="mx-auto size-8 text-muted-foreground/50" />
                                    <p className="mt-3 text-sm text-muted-foreground">
                                        No messages yet. Contact form
                                        submissions will appear here.
                                    </p>
                                </div>
                            ) : (
                                recentMessages.map((message) => (
                                    <Link
                                        key={message.id}
                                        href={`/admin/messages/${message.id}`}
                                        className="admin-list-row flex items-center justify-between gap-4 p-4"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="truncate text-sm font-semibold">
                                                    {message.subject}
                                                </p>
                                                {!message.is_read && (
                                                    <NewBadge />
                                                )}
                                            </div>
                                            <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                                {message.name} · {message.email}
                                            </p>
                                        </div>
                                        <div className="shrink-0 text-right">
                                            <p className="text-xs text-muted-foreground">
                                                {formatDate(message.created_at)}
                                            </p>
                                            <span className="text-xs font-semibold text-primary">
                                                View →
                                            </span>
                                        </div>
                                    </Link>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        <Card className="section-card">
                            <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
                                <CardTitle className="flex items-center gap-3">
                                    <AdminIconTile icon={Briefcase} size="sm" />
                                    Recent projects
                                </CardTitle>
                                <Button variant="link" size="sm" asChild>
                                    <Link href="/admin/projects">
                                        View all →
                                    </Link>
                                </Button>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {recentProjects.length === 0 ? (
                                    <p className="py-6 text-center text-sm text-muted-foreground">
                                        No projects yet. Create your first
                                        project to get started.
                                    </p>
                                ) : (
                                    recentProjects.map((project) => (
                                        <Link
                                            key={project.id}
                                            href={`/admin/projects/${project.id}`}
                                            className="admin-list-row flex items-center gap-3 p-3"
                                        >
                                            {project.thumbnail_url ? (
                                                <img
                                                    src={project.thumbnail_url}
                                                    alt=""
                                                    loading="lazy"
                                                    className="size-11 shrink-0 object-cover"
                                                />
                                            ) : (
                                                <div className="flex size-11 shrink-0 items-center justify-center bg-muted text-muted-foreground">
                                                    <Briefcase className="size-4" />
                                                </div>
                                            )}
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold">
                                                    {project.title}
                                                </p>
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    {project.status} ·{' '}
                                                    {formatDate(
                                                        project.updated_at,
                                                    )}
                                                </p>
                                            </div>
                                            {project.is_featured && (
                                                <Sparkles
                                                    aria-label="Featured project"
                                                    className="size-4 shrink-0 text-primary"
                                                />
                                            )}
                                        </Link>
                                    ))
                                )}
                            </CardContent>
                        </Card>

                        <Card className="section-card">
                            <CardHeader>
                                <CardTitle className="admin-group-label">
                                    Quick actions
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 gap-2">
                                {quickActions.map((action) => (
                                    <Button
                                        key={action.href}
                                        variant="outline"
                                        asChild
                                        className="justify-start px-2 text-xs"
                                    >
                                        <Link href={action.href}>
                                            <action.icon className="size-4 shrink-0" />
                                            <span className="truncate">
                                                {action.label}
                                            </span>
                                        </Link>
                                    </Button>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
