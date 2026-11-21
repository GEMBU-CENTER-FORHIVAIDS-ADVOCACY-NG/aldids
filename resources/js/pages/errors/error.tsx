import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { home } from '@/routes';

export default function Error() {
    return (
        <>
            <Head title="Server Error" />

            <div className="flex min-h-screen items-center justify-center bg-background px-4">
                <div className="text-center">
                    <p className="text-9xl font-bold tracking-tight text-muted-foreground">
                        500
                    </p>
                    <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                        Something went wrong
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        We're sorry, but something went wrong. Please try again
                        later.
                    </p>
                    <div className="mt-8">
                        <Button asChild>
                            <Link href={home()}>
                                <ArrowLeft className="mr-2 size-4" />
                                Back to Home
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}
