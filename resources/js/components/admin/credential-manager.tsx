import {
    Head,
    Link,
    router,
    useForm,
    type InertiaFormProps,
} from '@inertiajs/react';
import {
    ArrowLeft,
    Calendar,
    Eye,
    ExternalLink,
    Plus,
    Trash2,
} from 'lucide-react';
import { useState, type ComponentType } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { EmptyState } from '@/components/admin/empty-state';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { formatDateRange } from '@/lib/portfolio';
import type { Certification, Education } from '@/types/portfolio';

export type Credential = Education | Certification;
export type CredentialResource = 'educations' | 'certifications';

interface CredentialFormData {
    institution: string;
    title: string;
    description: string;
    start_date: string;
    end_date: string;
    credential_url: string;
    sort_order: string;
}

interface CredentialFieldsProps {
    form: InertiaFormProps<CredentialFormData>;
}

function CredentialFields({ form }: CredentialFieldsProps) {
    const bind = (field: keyof CredentialFormData) => ({
        name: field,
        value: form.data[field],
        onChange: (
            event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
        ) => form.setData(field, event.target.value),
    });

    return (
        <>
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                    <Label htmlFor="institution">Institution *</Label>
                    <Input
                        id="institution"
                        {...bind('institution')}
                        placeholder="Stanford University"
                        required
                    />
                    <InputError message={form.errors.institution} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input
                        id="title"
                        {...bind('title')}
                        placeholder="BSc in Computer Science"
                        required
                    />
                    <InputError message={form.errors.title} />
                </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="grid gap-2">
                    <Label htmlFor="start_date">Start Date *</Label>
                    <Input
                        id="start_date"
                        {...bind('start_date')}
                        type="date"
                        required
                    />
                    <InputError message={form.errors.start_date} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="end_date">End Date</Label>
                    <Input id="end_date" {...bind('end_date')} type="date" />
                    <InputError message={form.errors.end_date} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="sort_order">Sort Order</Label>
                    <Input
                        id="sort_order"
                        {...bind('sort_order')}
                        type="number"
                        min="0"
                    />
                    <InputError message={form.errors.sort_order} />
                </div>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="credential_url">Credential URL</Label>
                <Input
                    id="credential_url"
                    {...bind('credential_url')}
                    type="url"
                    placeholder="https://..."
                />
                <InputError message={form.errors.credential_url} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" {...bind('description')} rows={3} />
                <InputError message={form.errors.description} />
            </div>
        </>
    );
}

interface CredentialManagerProps {
    resource: CredentialResource;
    items: Credential[];
    singular: string;
    plural: string;
    icon: ComponentType<{ className?: string }>;
}

export function CredentialManager({
    resource,
    items,
    singular,
    plural,
    icon: Icon,
}: CredentialManagerProps) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);
    const base = `/admin/${resource}`;

    const form = useForm<CredentialFormData>({
        institution: '',
        title: '',
        description: '',
        start_date: '',
        end_date: '',
        credential_url: '',
        sort_order: '0',
    });

    const handleCreate = (event: React.FormEvent) => {
        event.preventDefault();
        form.post(base, {
            onSuccess: () => {
                form.reset();
                setShowForm(false);
            },
        });
    };

    const handleDelete = (id: number) => {
        router.delete(`${base}/${id}`, {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <>
            <Head title={plural} />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Heading
                        title={plural}
                        description={`Manage your ${plural.toLowerCase()}`}
                    />
                    <Button onClick={() => setShowForm(!showForm)}>
                        <Plus className="mr-2 size-4" />
                        {showForm ? 'Cancel' : `Add ${singular}`}
                    </Button>
                </div>

                {showForm && (
                    <Card className="border-primary/20">
                        <CardContent className="space-y-4 pt-6">
                            <CredentialFields form={form} />
                            <div className="flex gap-2">
                                <Button
                                    type="submit"
                                    disabled={form.processing}
                                    onClick={handleCreate}
                                >
                                    {form.processing
                                        ? 'Saving...'
                                        : `Create ${singular}`}
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {items.length === 0 ? (
                    <EmptyState
                        title={`No ${plural.toLowerCase()} yet`}
                        description={`Add your first ${singular.toLowerCase()}.`}
                        actionLabel={`Add ${singular}`}
                        actionHref={`${base}/create`}
                    />
                ) : (
                    <div className="space-y-4">
                        {items.map((item) => (
                            <Card
                                key={item.id}
                                className="transition-all hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <CardContent className="flex items-start justify-between gap-4 p-5">
                                    <div className="flex min-w-0 flex-1 items-start gap-4">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                                            <Icon className="size-5 text-primary" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="font-semibold">
                                                    {item.title}
                                                </p>
                                                {item.credential_url && (
                                                    <a
                                                        href={
                                                            item.credential_url
                                                        }
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        title="View credential"
                                                    >
                                                        <ExternalLink className="size-3.5 text-muted-foreground hover:text-primary" />
                                                    </a>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                {item.institution}
                                            </p>
                                            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                                <Calendar className="size-3" />
                                                <span>
                                                    {formatDateRange(
                                                        item.start_date,
                                                        item.end_date,
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-1">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            asChild
                                            className="h-8 w-8"
                                        >
                                            <Link
                                                href={`${base}/${item.id}`}
                                                title="Edit"
                                            >
                                                <Eye className="size-4" />
                                            </Link>
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => setDeleteId(item.id)}
                                            title="Delete"
                                        >
                                            <Trash2 className="size-4 text-destructive" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                <ConfirmDialog
                    open={deleteId !== null}
                    onOpenChange={(open) => !open && setDeleteId(null)}
                    title={`Delete ${singular}`}
                    description={`Are you sure you want to delete this ${singular.toLowerCase()}?`}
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

interface CredentialCreateFormProps {
    resource: CredentialResource;
    singular: string;
    plural: string;
    icon: ComponentType<{ className?: string }>;
}

export function CredentialCreateForm({
    resource,
    singular,
    plural,
    icon: Icon,
}: CredentialCreateFormProps) {
    const base = `/admin/${resource}`;
    const form = useForm<CredentialFormData>({
        institution: '',
        title: '',
        description: '',
        start_date: '',
        end_date: '',
        credential_url: '',
        sort_order: '0',
    });

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        form.post(base, { preserveScroll: true });
    };

    return (
        <>
            <Head title={`Add ${singular}`} />
            <div className="space-y-6">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href={base}>
                            <ArrowLeft className="size-4" />
                        </Link>
                    </Button>
                    <Heading
                        title={`Add ${singular}`}
                        description={`Create a new ${singular.toLowerCase()} entry`}
                    />
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                                    <Icon className="size-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">
                                        {singular} Details
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Add a new entry to your{' '}
                                        {plural.toLowerCase()}
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <CredentialFields form={form} />
                        </CardContent>
                    </Card>

                    <div className="flex items-center gap-4">
                        <Button type="submit" disabled={form.processing}>
                            {form.processing
                                ? 'Saving...'
                                : `Create ${singular}`}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href={base}>Cancel</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

interface CredentialEditFormProps {
    item: Credential;
    resource: CredentialResource;
    singular: string;
    icon: ComponentType<{ className?: string }>;
}

export function CredentialEditForm({
    item,
    resource,
    singular,
    icon: Icon,
}: CredentialEditFormProps) {
    const base = `/admin/${resource}`;
    const form = useForm<CredentialFormData>({
        institution: item.institution,
        title: item.title,
        description: item.description ?? '',
        start_date: item.start_date.split('T')[0],
        end_date: item.end_date ? item.end_date.split('T')[0] : '',
        credential_url: item.credential_url ?? '',
        sort_order: String(item.sort_order ?? 0),
    });

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        form.put(`${base}/${item.id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title={`Edit ${singular}`} />
            <div className="space-y-6">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href={base}>
                            <ArrowLeft className="size-4" />
                        </Link>
                    </Button>
                    <Heading
                        title={`Edit ${singular}`}
                        description={`Update ${singular.toLowerCase()} details`}
                    />
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                                    <Icon className="size-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">
                                        {singular} Details
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        Institution, dates, and credential link
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <CredentialFields form={form} />
                        </CardContent>
                    </Card>

                    <div className="flex items-center gap-4">
                        <Button type="submit" disabled={form.processing}>
                            {form.processing ? 'Saving...' : 'Update'}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href={base}>Cancel</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}
