import { GraduationCap } from 'lucide-react';
import { CredentialCreateForm } from '@/components/admin/credential-manager';

export default function EducationCreate() {
    return (
        <CredentialCreateForm
            resource="educations"
            singular="Education"
            plural="Education"
            icon={GraduationCap}
        />
    );
}

EducationCreate.layout = {
    breadcrumbs: [
        { title: 'Education', href: '/admin/educations' },
        { title: 'Add Education', href: '/admin/educations/create' },
    ],
};
