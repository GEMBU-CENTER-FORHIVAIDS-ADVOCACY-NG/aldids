import { Head, router } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { Download, Eye, Search, Star, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { EmptyState } from '@/components/admin/empty-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useState } from 'react';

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

interface MessagesIndexProps {
    messages: {
        data: Message[];
        links: {
            first: string;
            last: string;
            prev: string | null;
            next: string | null;
        };
        meta: {
            current_page: number;
            from: number;
            last_page: number;
            path: string;
            per_page: number;
            to: number;
            total: number;
        };
    };
    filters: {
        current: string | null;
        search: string | null;
    };
}

export default function MessagesIndex({
    messages,
    filters,
}: MessagesIndexProps) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [bulkAction, setBulkAction] = useState<string | null>(null);
    const [search, setSearch] = useState(filters.search || '');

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
                <div className="flex items-center justify-between">
                    <Heading
                        title="Messages"
                        description="View contact form submissions"
                    />
                    <a
                        href={`/admin/messages/export${filters.current ? `?filter=${filters.current}` : ''}${filters.search ? `&search=${filters.search}` : ''}`}
                    >
                        <Button variant="outline" size="sm">
                            <Download className="mr-2 size-4" />
                            Export CSV
                        </Button>
                    </a>
                </div>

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
                                className={`group flex items-center justify-between rounded-lg border p-4 transition-all hover:-translate-y-px hover:shadow-md ${
                                    !message.is_read
                                        ? 'border-l-4 border-l-primary bg-primary/5'
                                        : ''
                                }`}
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
                                            {!message.is_read && (
                                                <Badge
                                                    variant="default"
                                                    className="shrink-0"
                                                >
                                                    New
                                                </Badge>
                                            )}
                                            {message.is_starred && (
                                                <Badge
                                                    variant="secondary"
                                                    className="shrink-0"
                                                >
                                                    <Star className="mr-1 size-3" />
                                                    Starred
                                                </Badge>
                                            )}
                                            {message.is_spam && (
                                                <Badge
                                                    variant="destructive"
                                                    className="shrink-0"
                                                >
                                                    Spam
                                                </Badge>
                                            )}
                                        </div>
                                        <p className="truncate text-sm text-muted-foreground">
                                            {message.name} · {message.email}
                                        </p>
                                    </div>
                                </div>
                                <div className="ml-4 flex shrink-0 items-center gap-3">
                                    <p className="hidden text-xs text-muted-foreground sm:block">
                                        {new Date(
                                            message.created_at,
                                        ).toLocaleDateString()}
                                    </p>
                                    <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            asChild
                                            className="h-8 w-8"
                                        >
                                            <Link
                                                href={`/admin/messages/${message.id}`}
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
                {messages.meta.last_page > 1 && (
                    <div className="flex justify-center">
                        <div className="flex gap-2">
                            {messages.links.prev && (
                                <Button variant="outline" size="sm" asChild>
                                    <a href={messages.links.prev}>Previous</a>
                                </Button>
                            )}
                            <span className="flex items-center px-4 text-sm text-muted-foreground">
                                Page {messages.meta.current_page} of{' '}
                                {messages.meta.last_page}
                            </span>
                            {messages.links.next && (
                                <Button variant="outline" size="sm" asChild>
                                    <a href={messages.links.next}>Next</a>
                                </Button>
                            )}
                        </div>
                    </div>
                )}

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
