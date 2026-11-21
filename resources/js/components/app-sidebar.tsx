import { Link } from '@inertiajs/react';
import {
    Award,
    Briefcase,
    GraduationCap,
    LayoutGrid,
    Link2,
    Mail,
    Settings,
    Star,
    Wrench,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Projects',
        href: '/admin/projects',
        icon: Wrench,
    },
    {
        title: 'Skills',
        href: '/admin/skills',
        icon: Star,
    },
    {
        title: 'Messages',
        href: '/admin/messages',
        icon: Mail,
    },
    {
        title: 'Experience',
        href: '/admin/experiences',
        icon: Briefcase,
    },
    {
        title: 'Education',
        href: '/admin/educations',
        icon: GraduationCap,
    },
    {
        title: 'Certifications',
        href: '/admin/certifications',
        icon: Award,
    },
    {
        title: 'Services',
        href: '/admin/services',
        icon: Wrench,
    },
    {
        title: 'Testimonials',
        href: '/admin/testimonials',
        icon: Star,
    },
    {
        title: 'Social Links',
        href: '/admin/social-links',
        icon: Link2,
    },
    {
        title: 'Site Settings',
        href: '/admin/settings',
        icon: Settings,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'View Portfolio',
        href: '/',
        icon: LayoutGrid,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
