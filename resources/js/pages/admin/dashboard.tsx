import { Head, Link } from '@inertiajs/react';
import {
    BadgeCheck,
    Briefcase,
    GraduationCap,
    Inbox,
    Mail,
    Plus,
    Settings2,
    Sparkles,
    Wrench,
} from 'lucide-react';
import { NewBadge } from '@/components/admin/admin-badges';
import { AdminIconTile } from '@/components/admin/admin-icon-tile';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { AdminStatCard } from '@/components/admin/admin-stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dashboard } from '@/routes';

interface Stats {
    totalProjects: number;
    publishedProjects: number;
    draftProjects: number;
    skillsCount: number;
    unreadMessages: number;
    totalMessages: number;
}

interface RecentMessage {
    id: number;
    name: string;
    email: string;
    subject: string;
    created_at: string;
    is_read: boolean;
}

interface DashboardProps {
    stats: Stats;
    recentMessages: RecentMessage[];
}

const quickActions = [
    { label: 'New project', href: '/admin/projects/create', icon: Plus },
    { label: 'Manage skills', href: '/admin/skills', icon: BadgeCheck },
    { label: 'Inbox', href: '/admin/messages', icon: Inbox },
    { label: 'Site settings', href: '/admin/settings', icon: Settings2 },
];

const contentLinks = [
    { label: 'Experience', href: '/admin/experiences', icon: Briefcase },
    { label: 'Education', href: '/admin/educations', icon: GraduationCap },
    { label: 'Services', href: '/admin/services', icon: Wrench },
    { label: 'Certifications', href: '/admin/certifications', icon: Sparkles },
];

export default function Dashboard({ stats, recentMessages }: DashboardProps) {
    return (
        <>
            <Head title="Dashboard" />

            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Control panel"
                    title="Dashboard"
                    description="A snapshot of your portfolio content and recent activity."
                    actions={
                        <Button asChild>
                            <Link href="/admin/projects/create">
                                <Plus className="size-4" />
                                New project
                            </Link>
                        </Button>
                    }
                />

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <AdminStatCard
                        label="Projects"
                        value={stats.totalProjects}
                        icon={Briefcase}
                        href="/admin/projects"
                        linkLabel="Manage projects"
                        hint={
                            <>
                                {stats.publishedProjects} published ·{' '}
                                {stats.draftProjects} draft
                            </>
                        }
                    />
                    <AdminStatCard
                        label="Skills"
                        value={stats.skillsCount}
                        icon={BadgeCheck}
                        href="/admin/skills"
                        linkLabel="Manage skills"
                        hint="Listed on your portfolio"
                    />
                    <AdminStatCard
                        label="Messages"
                        value={stats.totalMessages}
                        icon={Mail}
                        href="/admin/messages"
                        linkLabel="Open inbox"
                        hint={
                            stats.unreadMessages > 0 ? (
                                <span className="font-semibold text-primary">
                                    {stats.unreadMessages} unread
                                </span>
                            ) : (
                                'All caught up'
                            )
                        }
                    />
                    <AdminStatCard
                        label="Quick actions"
                        value={<span className="text-lg">Shortcuts</span>}
                        icon={Sparkles}
                        hint="Jump straight into common tasks"
                    />
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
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
                                                {new Date(
                                                    message.created_at,
                                                ).toLocaleDateString()}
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
                            <CardHeader>
                                <CardTitle className="admin-group-label">
                                    Quick actions
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-2">
                                {quickActions.map((action) => (
                                    <Button
                                        key={action.href}
                                        variant="outline"
                                        asChild
                                        className="justify-start"
                                    >
                                        <Link href={action.href}>
                                            <action.icon className="size-4" />
                                            {action.label}
                                        </Link>
                                    </Button>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="section-card">
                            <CardHeader>
                                <CardTitle className="admin-group-label">
                                    Content
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-1">
                                {contentLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="flex items-center gap-3 px-2 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                                    >
                                        <link.icon className="size-4 text-primary" />
                                        {link.label}
                                        <span className="ml-auto text-muted-foreground">
                                            →
                                        </span>
                                    </Link>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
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
