import { Head, router } from '@inertiajs/react';
import {
    ExternalLink,
    Mail,
    Reply,
    ShieldAlert,
    Star,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';
import {
    FeaturedBadge,
    NewBadge,
    SpamBadge,
} from '@/components/admin/admin-badges';
import { AdminIconTile } from '@/components/admin/admin-icon-tile';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { MessageComposer } from '@/components/admin/message-composer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateTime } from '@/lib/portfolio';

interface SentReply {
    id: number;
    recipient_name: string | null;
    recipient_email: string;
    subject: string;
    body: string;
    created_at: string;
    sender_name: string;
}

interface MessageShowProps {
    message: {
        id: number;
        name: string;
        email: string;
        subject: string;
        message: string;
        ip_address: string | null;
        user_agent: string | null;
        is_starred: boolean;
        is_spam: boolean;
        created_at: string;
        read_at: string | null;
    };
    replies: SentReply[];
}

export default function MessageShow({ message, replies }: MessageShowProps) {
    const [showDelete, setShowDelete] = useState(false);
    const [replyOpen, setReplyOpen] = useState(false);

    const toggleStar = () => {
        router.put(`/admin/messages/${message.id}`, {
            is_starred: !message.is_starred,
        });
    };

    const toggleSpam = () => {
        router.put(`/admin/messages/${message.id}`, {
            is_spam: !message.is_spam,
        });
    };

    const handleDelete = () => {
        router.delete(`/admin/messages/${message.id}`, {
            onSuccess: () => router.get('/admin/messages'),
        });
    };

    const replySubject = message.subject.toLowerCase().startsWith('re:')
        ? message.subject
        : `Re: ${message.subject}`;

    return (
        <>
            <Head title={message.subject} />

            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Inbox"
                    title={message.subject}
                    description={`Received from ${message.name}`}
                    backHref="/admin/messages"
                    actions={
                        <>
                            <Button onClick={() => setReplyOpen(true)}>
                                <Reply />
                                Reply
                            </Button>
                            <Button
                                variant={
                                    message.is_starred ? 'default' : 'outline'
                                }
                                onClick={toggleStar}
                            >
                                <Star
                                    className={
                                        message.is_starred ? 'fill-current' : ''
                                    }
                                />
                                {message.is_starred ? 'Starred' : 'Star'}
                            </Button>
                            <Button
                                variant={
                                    message.is_spam ? 'destructive' : 'outline'
                                }
                                onClick={toggleSpam}
                            >
                                <ShieldAlert />
                                {message.is_spam ? 'Not spam' : 'Mark spam'}
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setShowDelete(true)}
                            >
                                <Trash2 />
                                Delete
                            </Button>
                        </>
                    }
                />

                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="section-card lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                                <AdminIconTile icon={Mail} size="sm" />
                                Message
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex flex-wrap items-center gap-2">
                                {!message.read_at && <NewBadge />}
                                {message.is_starred && <FeaturedBadge />}
                                {message.is_spam && <SpamBadge />}
                            </div>
                            <div className="border border-border bg-muted/40 p-5">
                                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                    {message.message}
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <Button onClick={() => setReplyOpen(true)}>
                                    <Reply />
                                    Reply to {message.name}
                                </Button>
                                <Button variant="outline" asChild>
                                    <a href={`mailto:${message.email}`}>
                                        <Mail />
                                        Open in mail app
                                    </a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        <Card className="section-card">
                            <CardHeader>
                                <CardTitle className="admin-group-label">
                                    Sender
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                <div>
                                    <p className="admin-group-label">Name</p>
                                    <p className="mt-1 font-medium">
                                        {message.name}
                                    </p>
                                </div>
                                <div>
                                    <p className="admin-group-label">Email</p>
                                    <a
                                        href={`mailto:${message.email}`}
                                        className="mt-1 inline-flex items-center gap-1 text-primary hover:underline"
                                    >
                                        {message.email}
                                        <ExternalLink className="size-3" />
                                    </a>
                                </div>
                                <div>
                                    <p className="admin-group-label">
                                        Received
                                    </p>
                                    <p className="mt-1">
                                        {formatDateTime(message.created_at)}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="section-card">
                            <CardHeader>
                                <CardTitle className="admin-group-label">
                                    Technical details
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-xs text-muted-foreground">
                                <div>
                                    <p className="admin-group-label">
                                        IP address
                                    </p>
                                    <p className="mt-1 break-words">
                                        {message.ip_address ?? 'Not recorded'}
                                    </p>
                                </div>
                                <div>
                                    <p className="admin-group-label">Read</p>
                                    <p className="mt-1">
                                        {message.read_at ? 'Yes' : 'Not yet'}
                                    </p>
                                </div>
                                {message.user_agent && (
                                    <details>
                                        <summary className="cursor-pointer font-medium text-foreground">
                                            User agent
                                        </summary>
                                        <p className="mt-1 break-words">
                                            {message.user_agent}
                                        </p>
                                    </details>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <Card className="section-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                            <AdminIconTile icon={Reply} size="sm" />
                            Sent replies
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {replies.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No replies sent yet. Use Reply to send one from
                                the admin panel.
                            </p>
                        ) : (
                            replies.map((reply) => (
                                <div
                                    key={reply.id}
                                    className="border border-border bg-muted/40 p-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="font-medium">
                                            {reply.subject}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {reply.sender_name} ·{' '}
                                            {formatDateTime(reply.created_at)}
                                        </p>
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        To {reply.recipient_name || 'Recipient'}{' '}
                                        · {reply.recipient_email}
                                    </p>
                                    <p className="mt-3 text-sm leading-relaxed whitespace-pre-wrap">
                                        {reply.body}
                                    </p>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                <MessageComposer
                    open={replyOpen}
                    onOpenChange={setReplyOpen}
                    action={`/admin/messages/${message.id}/reply`}
                    title={`Reply to ${message.name}`}
                    description="Send a reply through the configured mailer. A copy is saved in this thread."
                    submitLabel="Send reply"
                    recipientEditable={false}
                    defaults={{
                        recipientName: message.name,
                        recipientEmail: message.email,
                        subject: replySubject,
                    }}
                />

                <ConfirmDialog
                    open={showDelete}
                    onOpenChange={setShowDelete}
                    title="Delete Message"
                    description="Are you sure you want to delete this message? This action cannot be undone."
                    confirmLabel="Delete"
                    variant="destructive"
                    onConfirm={handleDelete}
                />
            </div>
        </>
    );
}

MessageShow.layout = {
    breadcrumbs: [
        { title: 'Messages', href: '/admin/messages' },
        { title: 'Message', href: '/admin/messages' },
    ],
};
