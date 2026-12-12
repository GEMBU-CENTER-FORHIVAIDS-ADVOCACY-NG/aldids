import { Head, router, usePoll } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { Download, Eye, Search, Send, Star, Trash2 } from 'lucide-react';
import { NewBadge, SpamBadge } from '@/components/admin/admin-badges';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { EmptyState } from '@/components/admin/empty-state';
import { MessageComposer } from '@/components/admin/message-composer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatDate } from '@/lib/portfolio';
import { useState } from 'react';
import type { Paginated } from '@/types/portfolio';

interface Message {
    id: number;
    name: string;
    email: string;
    subject: string;
    created_at: string;
    is_read: boolean;
    is_starred: boolean;
    is_spam: boolean;
}

interface SentMessage {
    id: number;
    message_id: number | null;
    recipient_name: string | null;
    recipient_email: string;
    subject: string;
    created_at: string;
    sender_name: string;
}

interface MessagesIndexProps {
    messages: Paginated<Message>;
    sentMessages: SentMessage[];
    filters: {
        current: string | null;
        search: string | null;
    };
}

export default function MessagesIndex({
    messages,
    sentMessages,
    filters,
}: MessagesIndexProps) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [bulkAction, setBulkAction] = useState<string | null>(null);
    const [search, setSearch] = useState(filters.search || '');
    const [composeOpen, setComposeOpen] = useState(false);

    // Auto-refresh the inbox instead of relying on queued jobs/workers:
    // new contact submissions appear here within ~15 seconds. Polling
    // pauses while the tab is hidden and preserves local UI state.
    usePoll(15000);

    const handleDelete = (id: number) => {
        router.delete(`/admin/messages/${id}`, {
            onSuccess: () => setDeleteId(null),
        });
    };

    const handleBulkAction = () => {
        if (!bulkAction || selectedIds.length === 0) return;
        router.post('/admin/messages/bulk-action', {
            message_ids: selectedIds,
            action: bulkAction,
        });
        setSelectedIds([]);
        setBulkAction(null);
    };

    const toggleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedIds(messages.data.map((m) => m.id));
        } else {
            setSelectedIds([]);
        }
    };

    const toggleSelect = (id: number, checked: boolean) => {
        if (checked) {
            setSelectedIds([...selectedIds, id]);
        } else {
            setSelectedIds(selectedIds.filter((i) => i !== id));
        }
    };

    return (
        <>
            <Head title="Messages" />

            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Inbox"
                    title="Messages"
                    description="View contact form submissions (auto-refreshes every 15 seconds)"
                    actions={
                        <>
                            <Button
                                size="sm"
                                onClick={() => setComposeOpen(true)}
                            >
                                <Send />
                                Compose
                            </Button>
                            <Button variant="outline" size="sm" asChild>
                                <a
                                    href={`/admin/messages/export${filters.current ? `?filter=${filters.current}` : ''}${filters.search ? `&search=${filters.search}` : ''}`}
                                >
                                    <Download className="size-4" />
                                    Export CSV
                                </a>
                            </Button>
                        </>
                    }
                />

                {/* Filters */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search messages..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    router.get(
                                        '/admin/messages',
                                        {
                                            search,
                                            filter: filters.current,
                                        },
                                        {
                                            preserveState: true,
                                        },
                                    );
                                }
                            }}
                        />
                    </div>
                    <Select
                        value={filters.current || 'all'}
                        onValueChange={(value) => {
                            router.get(
                                '/admin/messages',
                                {
                                    filter: value === 'all' ? null : value,
                                    search,
                                },
                                {
                                    preserveState: true,
                                },
                            );
                        }}
                    >
                        <SelectTrigger className="w-[160px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="unread">Unread</SelectItem>
                            <SelectItem value="starred">Starred</SelectItem>
                            <SelectItem value="spam">Spam</SelectItem>
                        </SelectContent>
                    </Select>

                    {selectedIds.length > 0 && (
                        <div className="flex items-center gap-2">
                            <Select
                                value={bulkAction || ''}
                                onValueChange={setBulkAction}
                            >
                                <SelectTrigger className="w-[160px]">
                                    <SelectValue placeholder="Bulk action" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="mark_read">
                                        Mark Read
                                    </SelectItem>
                                    <SelectItem value="mark_unread">
                                        Mark Unread
                                    </SelectItem>
                                    <SelectItem value="star">Star</SelectItem>
                                    <SelectItem value="unstar">
                                        Unstar
                                    </SelectItem>
                                    <SelectItem value="mark_spam">
                                        Mark Spam
                                    </SelectItem>
                                    <SelectItem value="delete">
                                        Delete
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                            <Button size="sm" onClick={handleBulkAction}>
                                Apply
                            </Button>
                        </div>
                    )}
                </div>

                {messages.data.length === 0 ? (
                    <EmptyState
                        title="No messages"
                        description="Contact form submissions will appear here."
                    />
                ) : (
                    <div className="space-y-2">
                        {/* Select All Header */}
                        <div className="hidden items-center gap-2 px-4 py-2 text-sm text-muted-foreground sm:flex">
                            <Checkbox
                                checked={
                                    selectedIds.length ===
                                        messages.data.length &&
                                    messages.data.length > 0
                                }
                                onCheckedChange={toggleSelectAll}
                            />
                            <span>Select all</span>
                        </div>

                        {messages.data.map((message) => (
                            <div
                                key={message.id}
                                className="admin-list-row flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                                data-unread={!message.is_read}
                            >
                                <div className="flex min-w-0 flex-1 items-center gap-3">
                                    <Checkbox
                                        checked={selectedIds.includes(
                                            message.id,
                                        )}
                                        onCheckedChange={(checked) =>
                                            toggleSelect(
                                                message.id,
                                                checked as boolean,
                                            )
                                        }
                                    />
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p
                                                className={`truncate font-medium ${!message.is_read ? 'text-foreground' : 'text-muted-foreground'}`}
                                            >
                                                {message.subject}
                                            </p>
                                            {!message.is_read && <NewBadge />}
                                            {message.is_starred && (
                                                <Badge variant="secondary">
                                                    <Star />
                                                    Starred
                                                </Badge>
                                            )}
                                            {message.is_spam && <SpamBadge />}
                                        </div>
                                        <p className="truncate text-sm text-muted-foreground">
                                            {message.name} · {message.email}
                                        </p>
                                    </div>
                                </div>
                                <div className="ml-4 flex shrink-0 items-center gap-3">
                                    <p className="hidden text-xs text-muted-foreground sm:block">
                                        {formatDate(message.created_at)}
                                    </p>
                                    <div className="admin-inline-actions">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            asChild
                                            className="h-8 w-8"
                                        >
                                            <Link
                                                href={`/admin/messages/${message.id}`}
                                                aria-label="View"
                                                title="View"
                                            >
                                                <Eye className="size-4" />
                                            </Link>
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() =>
                                                setDeleteId(message.id)
                                            }
                                            aria-label="Delete"
                                            title="Delete"
                                        >
                                            <Trash2 className="size-4 text-destructive" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {messages.last_page > 1 && (
                    <div className="pagination-bar flex flex-wrap items-center justify-center gap-2 border border-border">
                        {messages.prev_page_url ? (
                            <Button variant="outline" size="sm" asChild>
                                <a href={messages.prev_page_url}>Previous</a>
                            </Button>
                        ) : (
                            <Button variant="outline" size="sm" disabled>
                                Previous
                            </Button>
                        )}
                        <span className="px-2 text-sm text-muted-foreground">
                            Page {messages.current_page} of {messages.last_page}
                        </span>
                        {messages.next_page_url ? (
                            <Button variant="outline" size="sm" asChild>
                                <a href={messages.next_page_url}>Next</a>
                            </Button>
                        ) : (
                            <Button variant="outline" size="sm" disabled>
                                Next
                            </Button>
                        )}
                    </div>
                )}

                {sentMessages.length > 0 && (
                    <Card className="section-card">
                        <CardHeader>
                            <CardTitle>Sent messages</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {sentMessages.map((sent) => (
                                <div
                                    key={sent.id}
                                    className="admin-list-row flex flex-col gap-1 p-3 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate font-medium">
                                            {sent.subject}
                                        </p>
                                        <p className="truncate text-sm text-muted-foreground">
                                            To{' '}
                                            {sent.recipient_name || 'Recipient'}{' '}
                                            · {sent.recipient_email}
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
                                        <span>
                                            {sent.sender_name} ·{' '}
                                            {formatDate(sent.created_at)}
                                        </span>
                                        {sent.message_id && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                asChild
                                            >
                                                <Link
                                                    href={`/admin/messages/${sent.message_id}`}
                                                >
                                                    View thread
                                                </Link>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}

                <MessageComposer
                    open={composeOpen}
                    onOpenChange={setComposeOpen}
                    action="/admin/messages/compose"
                    title="Compose message"
                    description="Send a new email to any address. A copy is saved here."
                    submitLabel="Send message"
                />

                <ConfirmDialog
                    open={deleteId !== null}
                    onOpenChange={(open) => !open && setDeleteId(null)}
                    title="Delete Message"
                    description="Are you sure you want to delete this message?"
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

MessagesIndex.layout = {
    breadcrumbs: [{ title: 'Messages', href: '/admin/messages' }],
};
