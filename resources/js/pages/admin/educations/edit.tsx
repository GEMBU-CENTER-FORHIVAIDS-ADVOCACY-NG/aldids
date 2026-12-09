import { Head } from '@inertiajs/react';
import { GraduationCap } from 'lucide-react';
import { CredentialEditForm } from '@/components/admin/credential-manager';
import type { Education } from '@/types/portfolio';

interface EducationEditProps {
    education: Education;
}

export default function EducationEdit({ education }: EducationEditProps) {
    return (
        <>
            <Head title={`Edit ${education.title}`} />
            <CredentialEditForm
                item={education}
                resource="educations"
                singular="Education"
                icon={GraduationCap}
            />
        </>
    );
}

EducationEdit.layout = {
    breadcrumbs: [
        { title: 'Education', href: '/admin/educations' },
        { title: 'Edit Education', href: '/admin/educations' },
    ],
};
