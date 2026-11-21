import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { home } from '@/routes';

export default function NotFound() {
    return (
        <>
            <Head title="Page Not Found" />

            <div className="flex min-h-screen items-center justify-center bg-background px-4">
                <div className="text-center">
                    <p className="text-9xl font-bold tracking-tight text-muted-foreground">
                        404
                    </p>
                    <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                        Page not found
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Sorry, we couldn't find the page you're looking for.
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
