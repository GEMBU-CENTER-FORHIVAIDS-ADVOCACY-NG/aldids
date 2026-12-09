import { Head } from '@inertiajs/react';
import { Award } from 'lucide-react';
import { CredentialEditForm } from '@/components/admin/credential-manager';
import type { Certification } from '@/types/portfolio';

interface CertificationEditProps {
    certification: Certification;
}

export default function CertificationEdit({
    certification,
}: CertificationEditProps) {
    return (
        <>
            <Head title={`Edit ${certification.title}`} />
            <CredentialEditForm
                item={certification}
                resource="certifications"
                singular="Certification"
                icon={Award}
            />
        </>
    );
}

CertificationEdit.layout = {
    breadcrumbs: [
        { title: 'Certifications', href: '/admin/certifications' },
        { title: 'Edit Certification', href: '/admin/certifications' },
    ],
};
