import { Link, usePage } from '@inertiajs/react';
import {
    ArrowUpRight,
    ExternalLink,
    Github,
    Globe,
    LayoutDashboard,
    Linkedin,
    Lock,
    Mail,
    Menu,
    MessageCircle,
    Moon,
    Twitter,
    X,
    Sun,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { useAppearance } from '@/hooks/use-appearance';
import { appContainerClass } from '@/lib/layout';
import { cn } from '@/lib/utils';
import { contact, dashboard, home, login } from '@/routes';
import { index as projectsIndex } from '@/routes/projects';
import type { SocialLink } from '@/types/portfolio';

const navItems = [
    { label: 'Home', href: home(), activeOn: '/' },
    { label: 'Work', href: projectsIndex(), activeOn: '/projects' },
    { label: 'Contact', href: contact(), activeOn: '/contact' },
];

function SocialIcon({
    platform,
    icon,
}: {
    platform: string;
    icon?: string | null;
}) {
    const p = platform.toLowerCase();
    if (icon) return <span className="text-sm leading-none">{icon}</span>;
    if (p === 'github') return <Github className="size-4" />;
    if (p === 'linkedin') return <Linkedin className="size-4" />;
    if (p === 'twitter' || p === 'x') return <Twitter className="size-4" />;
    if (p === 'whatsapp') return <MessageCircle className="size-4" />;
    if (p === 'website' || p === 'portfolio')
        return <Globe className="size-4" />;
    return <Mail className="size-4" />;
}

function Wordmark({ compact = false }: { compact?: boolean }) {
    return (
        <Link
            href={home()}
            className="group flex items-center gap-2.5"
            aria-label="ALDIDS — Alpha Digital Developers home"
        >
            <span className="flex size-8 items-center justify-center border border-primary/50 bg-primary/5 text-pf-accent transition-colors group-hover:bg-primary/15">
                <AppLogoIcon className="size-4" />
            </span>
            {!compact && (
                <span className="text-base font-bold tracking-tight">
                    ALDIDS<span className="text-pf-accent">.</span>
                </span>
            )}
        </Link>
    );
}

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { appearance, updateAppearance } = useAppearance();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const { url, props } = usePage();

    const socialLinks = (props.socialLinks as SocialLink[] | undefined) ?? [];
    const admin = Boolean(props.auth?.user);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
            const scrollEl = document.documentElement;
            const totalHeight = scrollEl.scrollHeight - window.innerHeight;
            setScrollProgress(
                totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0,
            );
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [url]);

    const toggleTheme = () => {
        updateAppearance(appearance === 'dark' ? 'light' : 'dark');
    };

    const isActive = (href: string) => {
        const hrefStr = href.toString();
        if (hrefStr === '/' && url === '/') return true;
        if (hrefStr !== '/' && url.startsWith(hrefStr)) return true;
        return false;
    };

    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
            {/* Scroll progress */}
            <div className="fixed inset-x-0 top-0 z-[60] h-px">
                <div
                    className="h-full bg-primary transition-[width] duration-150"
                    style={{ width: `${scrollProgress}%` }}
                />
            </div>

            {/* Header */}
            <header
                className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
                    isScrolled || isMobileMenuOpen
                        ? 'border-border bg-background/90 backdrop-blur-md'
                        : 'border-transparent bg-transparent'
                }`}
            >
                <div className={appContainerClass}>
                    <div className="flex h-16 items-center justify-between">
                        <Wordmark />

                        <nav
                            className="hidden items-center gap-1 md:flex"
                            aria-label="Main navigation"
                        >
                            {navItems.map((item, index) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`group relative px-4 py-2 font-mono text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                                        isActive(item.activeOn)
                                            ? 'text-pf-accent'
                                            : 'text-pf-muted hover:text-foreground'
                                    }`}
                                >
                                    <span className="mr-2 text-[9px] text-pf-faint">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    {item.label}
                                    <span
                                        className={`absolute inset-x-4 bottom-0 h-px origin-left bg-primary transition-transform duration-300 ${
                                            isActive(item.activeOn)
                                                ? 'scale-x-100'
                                                : 'scale-x-0 group-hover:scale-x-100'
                                        }`}
                                    />
                                </Link>
                            ))}
                        </nav>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={toggleTheme}
                                className="hover:text-pf-accent"
                                aria-label="Toggle theme"
                            >
                                <Sun className="hidden size-4 dark:block" />
                                <Moon className="size-4 dark:hidden" />
                            </Button>

                            <Button
                                asChild
                                size="sm"
                                className="hidden h-9 px-4 sm:inline-flex"
                            >
                                <Link href={contact()}>
                                    Let&apos;s talk
                                    <ArrowUpRight className="ml-1.5 size-3.5" />
                                </Link>
                            </Button>

                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                    setIsMobileMenuOpen((open) => !open)
                                }
                                className="md:hidden"
                                aria-label={
                                    isMobileMenuOpen
                                        ? 'Close menu'
                                        : 'Open menu'
                                }
                                aria-expanded={isMobileMenuOpen}
                            >
                                {isMobileMenuOpen ? (
                                    <X className="size-5" />
                                ) : (
                                    <Menu className="size-5" />
                                )}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                {isMobileMenuOpen && (
                    <div className="border-t bg-background/95 backdrop-blur-md md:hidden">
                        <nav
                            className={cn(
                                appContainerClass,
                                'flex flex-col py-4',
                            )}
                            aria-label="Mobile navigation"
                        >
                            {navItems.map((item, index) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`flex items-center justify-between border-b border-border/60 py-4 font-mono text-xs tracking-[0.18em] uppercase ${
                                        isActive(item.activeOn)
                                            ? 'text-pf-accent'
                                            : 'text-pf-muted'
                                    }`}
                                >
                                    <span>
                                        <span className="mr-3 text-pf-faint">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        {item.label}
                                    </span>
                                    <ArrowUpRight className="size-4" />
                                </Link>
                            ))}
                            <div className="flex items-center gap-3 pt-5">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.id}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={link.platform}
                                        className="flex size-9 items-center justify-center border border-border text-pf-muted transition-colors hover:border-primary/50 hover:text-pf-accent"
                                    >
                                        <SocialIcon
                                            platform={link.platform}
                                            icon={link.icon}
                                        />
                                    </a>
                                ))}
                            </div>
                        </nav>
                    </div>
                )}
            </header>

            <main className="flex-1 pt-16">{children}</main>

            {/* Footer */}
            <footer className="border-t border-border bg-card/30">
                <div className={cn(appContainerClass, 'py-14')}>
                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="lg:col-span-2">
                            <Wordmark />
                            <p className="mt-5 max-w-sm text-sm leading-relaxed text-pf-muted">
                                Alpha Digital Developers builds fast, thoughtful
                                digital products with Laravel, React, and a
                                healthy dose of curiosity.
                            </p>
                            <div className="mt-6 flex gap-2">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.id}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={link.platform}
                                        className="flex size-9 items-center justify-center border border-border text-pf-muted transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-pf-accent"
                                    >
                                        <SocialIcon
                                            platform={link.platform}
                                            icon={link.icon}
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="font-mono text-[10px] font-semibold tracking-[0.22em] text-pf-accent uppercase">
                                Navigate
                            </h3>
                            <div className="mt-5 flex flex-col gap-3">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className="inline-flex w-fit items-center gap-1.5 text-sm text-pf-muted transition-colors hover:text-foreground"
                                    >
                                        {item.label}
                                        <ExternalLink className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="font-mono text-[10px] font-semibold tracking-[0.22em] text-pf-accent uppercase">
                                Get in touch
                            </h3>
                            <p className="mt-5 text-sm leading-relaxed text-pf-muted">
                                Have a project in mind?
                                <br />
                                Let&apos;s make it happen.
                            </p>
                            <Link
                                href={contact()}
                                className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-pf-accent uppercase hover:underline"
                            >
                                Start a conversation
                                <ArrowUpRight className="size-3.5" />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
                        <p className="font-mono text-[10px] tracking-[0.16em] text-pf-faint uppercase">
                            © {new Date().getFullYear()} ALDIDS. All rights
                            reserved.
                        </p>
                        <div className="flex items-center gap-4">
                            <p className="font-mono text-[10px] tracking-[0.16em] text-pf-faint uppercase">
                                Built with Laravel &amp; React
                            </p>
                            <span
                                className="h-3 w-px bg-border"
                                aria-hidden="true"
                            />
                            <Link
                                href={admin ? dashboard() : login()}
                                title={
                                    admin ? 'Admin dashboard' : 'Admin login'
                                }
                                aria-label={
                                    admin ? 'Admin dashboard' : 'Admin login'
                                }
                                className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-pf-faint uppercase transition-colors hover:text-pf-accent"
                            >
                                {admin ? (
                                    <LayoutDashboard className="size-3" />
                                ) : (
                                    <Lock className="size-3" />
                                )}
                                {admin ? 'Dashboard' : 'Admin'}
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
