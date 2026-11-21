import { Head, Link } from '@inertiajs/react';
import {
    BadgeCheck,
    Briefcase,
    Inbox,
    Plus,
    Sparkles,
    UserPlus,
} from 'lucide-react';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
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

export default function Dashboard({ stats, recentMessages }: DashboardProps) {
    return (
        <>
            <Head title="Dashboard" />

            <div className="space-y-6">
                <Heading
                    title="Dashboard"
                    description="Overview of your portfolio"
                />

                {/* Stat Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card className="transition-shadow hover:shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Projects
                            </CardTitle>
                            <div className="flex size-8 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                                <Briefcase className="size-4 text-blue-600 dark:text-blue-400" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tracking-tight">
                                {stats.totalProjects}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {stats.publishedProjects} published ·{' '}
                                {stats.draftProjects} draft
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="transition-shadow hover:shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Skills
                            </CardTitle>
                            <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950">
                                <BadgeCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tracking-tight">
                                {stats.skillsCount}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Total skills
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="transition-shadow hover:shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Messages
                            </CardTitle>
                            <div className="flex size-8 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950">
                                <Inbox className="size-4 text-amber-600 dark:text-amber-400" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tracking-tight">
                                {stats.totalMessages}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {stats.unreadMessages > 0 ? (
                                    <span className="font-medium text-amber-600 dark:text-amber-400">
                                        {stats.unreadMessages} unread
                                    </span>
                                ) : (
                                    'All caught up'
                                )}
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="transition-shadow hover:shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Quick Actions
                            </CardTitle>
                            <div className="flex size-8 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-950">
                                <Sparkles className="size-4 text-purple-600 dark:text-purple-400" />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button
                                asChild
                                size="sm"
                                className="w-full shadow-sm"
                            >
                                <Link href="/admin/projects/create">
                                    <Plus className="mr-1.5 size-3.5" />
                                    Add Project
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="w-full"
                            >
                                <Link href="/admin/skills/create">
                                    <UserPlus className="mr-1.5 size-3.5" />
                                    Add Skill
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Messages */}
                <Card className="transition-shadow hover:shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Inbox className="size-4" />
                            Recent Messages
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {recentMessages.length === 0 ? (
                            <div className="py-12 text-center">
                                <Inbox className="mx-auto size-8 text-muted-foreground/50" />
                                <p className="mt-3 text-sm text-muted-foreground">
                                    No messages yet. They'll appear here when
                                    someone contacts you.
                                </p>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="mt-4"
                                >
                                    <Link href="/admin/messages">
                                        View all messages
                                    </Link>
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {recentMessages.map((message) => (
                                    <div
                                        key={message.id}
                                        className="group flex items-center justify-between rounded-lg border p-4 transition-all hover:border-primary/50 hover:bg-accent/50"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-2">
                                                <p className="truncate text-sm font-medium group-hover:text-primary">
                                                    {message.subject}
                                                </p>
                                                {!message.is_read && (
                                                    <Badge
                                                        variant="default"
                                                        className="ml-2 shrink-0"
                                                    >
                                                        New
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="truncate text-xs text-muted-foreground">
                                                {message.name} · {message.email}
                                            </p>
                                        </div>
                                        <div className="ml-4 shrink-0 text-right">
                                            <p className="text-xs text-muted-foreground">
                                                {new Date(
                                                    message.created_at,
                                                ).toLocaleDateString()}
                                            </p>
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="sm"
                                                className="mt-1 h-auto px-2 text-xs"
                                            >
                                                <Link
                                                    href={`/admin/messages/${message.id}`}
                                                >
                                                    View →
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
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
