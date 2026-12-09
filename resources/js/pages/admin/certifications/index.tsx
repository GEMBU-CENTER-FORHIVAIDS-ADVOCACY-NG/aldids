import { Head } from '@inertiajs/react';
import { Award } from 'lucide-react';
import { CredentialManager } from '@/components/admin/credential-manager';
import type { Certification } from '@/types/portfolio';

interface CertificationsIndexProps {
    certifications: Certification[];
}

export default function CertificationsIndex({
    certifications,
}: CertificationsIndexProps) {
    return (
        <>
            <Head title="Certifications" />
            <CredentialManager
                resource="certifications"
                items={certifications}
                singular="Certification"
                plural="Certifications"
                icon={Award}
            />
        </>
    );
}

CertificationsIndex.layout = {
    breadcrumbs: [{ title: 'Certifications', href: '/admin/certifications' }],
};
