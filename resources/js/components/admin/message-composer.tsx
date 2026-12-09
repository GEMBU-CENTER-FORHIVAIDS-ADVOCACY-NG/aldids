import { LoaderCircle, Send } from 'lucide-react';
import { useEffect, type FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from '@/lib/legacy-form';

interface MessageComposerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    action: string;
    title: string;
    description: string;
    submitLabel?: string;
    recipientEditable?: boolean;
    defaults?: {
        recipientName?: string;
        recipientEmail?: string;
        subject?: string;
    };
}

export function MessageComposer({
    open,
    onOpenChange,
    action,
    title,
    description,
    submitLabel = 'Send message',
    recipientEditable = true,
    defaults = {},
}: MessageComposerProps) {
    const form = useForm({
        recipient_name: defaults.recipientName ?? '',
        recipient_email: defaults.recipientEmail ?? '',
        subject: defaults.subject ?? '',
        body: '',
    });
    const { setData, clearErrors } = form;

    useEffect(() => {
        if (!open) return;

        setData('recipient_name', defaults.recipientName ?? '');
        setData('recipient_email', defaults.recipientEmail ?? '');
        setData('subject', defaults.subject ?? '');
        setData('body', '');
        clearErrors();
        // Defaults are primitives so this only reruns when a value actually changes.
    }, [
        open,
        defaults.recipientName,
        defaults.recipientEmail,
        defaults.subject,
        setData,
        clearErrors,
    ]);

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();

        form.post(action, {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                onOpenChange(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-xl">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>{title}</DialogTitle>
                        <DialogDescription>{description}</DialogDescription>
                    </DialogHeader>

                    {recipientEditable ? (
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="recipient_name">
                                    Recipient name
                                </Label>
                                <Input
                                    id="recipient_name"
                                    name="recipient_name"
                                    value={form.recipient_name}
                                    onChange={form.handleChange}
                                    placeholder="Jane Doe"
                                    autoFocus
                                />
                                <InputError
                                    message={form.errors.recipient_name}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="recipient_email">
                                    Recipient email *
                                </Label>
                                <Input
                                    id="recipient_email"
                                    name="recipient_email"
                                    type="email"
                                    value={form.recipient_email}
                                    onChange={form.handleChange}
                                    placeholder="jane@example.com"
                                    required
                                />
                                <InputError
                                    message={form.errors.recipient_email}
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="border border-border bg-muted/40 p-3 text-sm">
                            <p className="text-xs text-muted-foreground">
                                Sending to
                            </p>
                            <p className="mt-1 font-medium">
                                {defaults.recipientName || 'Recipient'}
                            </p>
                            <p className="text-muted-foreground">
                                {defaults.recipientEmail}
                            </p>
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                            id="subject"
                            name="subject"
                            value={form.subject}
                            onChange={form.handleChange}
                            placeholder="Subject"
                            required
                        />
                        <InputError message={form.errors.subject} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="body">Message *</Label>
                        <Textarea
                            id="body"
                            name="body"
                            value={form.body}
                            onChange={form.handleChange}
                            placeholder="Write your message..."
                            rows={8}
                            required
                        />
                        <InputError message={form.errors.body} />
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={form.processing}>
                            {form.processing ? (
                                <LoaderCircle className="size-4 animate-spin" />
                            ) : (
                                <Send className="size-4" />
                            )}
                            {form.processing ? 'Sending…' : submitLabel}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
