import { Head } from '@inertiajs/react';
import { GraduationCap } from 'lucide-react';
import { CredentialManager } from '@/components/admin/credential-manager';
import type { Education } from '@/types/portfolio';

interface EducationsIndexProps {
    educations: Education[];
}

export default function EducationsIndex({ educations }: EducationsIndexProps) {
    return (
        <>
            <Head title="Education" />
            <CredentialManager
                resource="educations"
                items={educations}
                singular="Education"
                plural="Education"
                icon={GraduationCap}
            />
        </>
    );
}

EducationsIndex.layout = {
    breadcrumbs: [{ title: 'Education', href: '/admin/educations' }],
};
