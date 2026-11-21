import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Star, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useState } from 'react';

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
}

export default function MessageShow({ message }: MessageShowProps) {
    const [showDelete, setShowDelete] = useState(false);

    const toggleStar = () => {
        router.put(`/admin/messages/${message.id}`, {
            is_starred: !message.is_starred,
        });
    };

    const handleDelete = () => {
        router.delete(`/admin/messages/${message.id}`, {
            onSuccess: () => router.get('/admin/messages'),
        });
    };

    return (
        <>
            <Head title={message.subject} />

            <div className="space-y-6">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/messages">
                            <ArrowLeft className="size-4" />
                        </Link>
                    </Button>
                    <Heading
                        title={message.subject}
                        description={`From ${message.name}`}
                    />
                </div>

                <Card>
                    <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="font-medium">{message.name}</p>
                                <p className="text-sm text-muted-foreground">
                                    {message.email}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={toggleStar}
                                    aria-label={
                                        message.is_starred ? 'Unstar' : 'Star'
                                    }
                                >
                                    <Star
                                        className={`size-4 ${
                                            message.is_starred
                                                ? 'fill-yellow-400 text-yellow-400'
                                                : ''
                                        }`}
                                    />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setShowDelete(true)}
                                >
                                    <Trash2 className="size-4 text-destructive" />
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="rounded-lg bg-muted p-4">
                            <p className="whitespace-pre-wrap">
                                {message.message}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                            <div>
                                <span className="font-medium">Date:</span>{' '}
                                {new Date(message.created_at).toLocaleString()}
                            </div>
                            {message.ip_address && (
                                <div>
                                    <span className="font-medium">IP:</span>{' '}
                                    {message.ip_address}
                                </div>
                            )}
                            <div className="flex items-center gap-1">
                                <a
                                    href={`mailto:${message.email}`}
                                    className="text-primary hover:underline"
                                >
                                    Reply via email
                                </a>
                            </div>
                        </div>

                        {message.user_agent && (
                            <details className="text-xs text-muted-foreground">
                                <summary className="cursor-pointer font-medium">
                                    User Agent
                                </summary>
                                <p className="mt-1 break-words">
                                    {message.user_agent}
                                </p>
                            </details>
                        )}
                    </CardContent>
                </Card>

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
