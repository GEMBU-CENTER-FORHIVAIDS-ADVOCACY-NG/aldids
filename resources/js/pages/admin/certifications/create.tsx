import { Head } from '@inertiajs/react';
import { Award } from 'lucide-react';
import { CredentialCreateForm } from '@/components/admin/credential-manager';

export default function CertificationCreate() {
    return (
        <>
            <Head title="Add Certification" />
            <CredentialCreateForm
                resource="certifications"
                singular="Certification"
                plural="Certifications"
                icon={Award}
            />
        </>
    );
}

CertificationCreate.layout = {
    breadcrumbs: [
        { title: 'Certifications', href: '/admin/certifications' },
        { title: 'Add Certification', href: '/admin/certifications/create' },
    ],
};
