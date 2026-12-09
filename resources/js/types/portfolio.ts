export type Project = {
    id: number;
    title: string;
    slug: string;
    summary: string | null;
    description: string | null;
    thumbnail: string | null;
    thumbnail_url: string | null;
    live_url: string | null;
    repo_url: string | null;
    video_url: string | null;
    role: string | null;
    status: 'draft' | 'published';
    is_featured: boolean;
    sort_order: number;
    started_at: string | null;
    completed_at: string | null;
    created_at: string;
    updated_at: string;
    skills: Skill[];
    images?: ProjectImage[];
};

export type ProjectImage = {
    id: number;
    project_id: number;
    path: string;
    caption: string | null;
    sort_order: number;
};

export type Skill = {
    id: number;
    name: string;
    category: string | null;
    icon: string | null;
    proficiency: number | null;
    is_visible: boolean;
    sort_order: number;
};

export type Experience = {
    id: number;
    company: string;
    position: string;
    description: string | null;
    location: string | null;
    start_date: string;
    end_date: string | null;
    is_current: boolean;
    sort_order: number;
};

export type Education = {
    id: number;
    institution: string;
    title: string;
    description: string | null;
    start_date: string;
    end_date: string | null;
    credential_url: string | null;
    sort_order: number;
};

export type Certification = {
    id: number;
    institution: string;
    title: string;
    description: string | null;
    start_date: string;
    end_date: string | null;
    credential_url: string | null;
    sort_order: number;
};

export type Service = {
    id: number;
    title: string;
    description: string | null;
    icon: string | null;
    sort_order: number;
    is_visible: boolean;
};

export type Testimonial = {
    id: number;
    author_name: string;
    author_role: string | null;
    avatar: string | null;
    quote: string;
    is_visible: boolean;
    sort_order: number;
};

export type SocialLink = {
    id: number;
    platform: string;
    url: string;
    icon: string | null;
    sort_order: number;
    is_visible: boolean;
};

export type SiteSetting = {
    id: number;
    hero_headline: string | null;
    hero_subheadline: string | null;
    hero_cta_text: string | null;
    hero_cta_url: string | null;
    about_title: string | null;
    about_body: string | null;
    profile_photo: string | null;
    public_email: string | null;
    phone: string | null;
    location: string | null;
    resume_file: string | null;
    site_title: string | null;
    meta_description: string | null;
    og_image: string | null;
    available_for_hire: boolean;
    availability_label: string | null;
};

export type PaginatorLink = {
    url: string | null;
    label: string;
    page: number | null;
    active: boolean;
};

/** Shape Laravel paginators actually have when serialized through Inertia. */
export type Paginated<T> = {
    data: T[];
    links: PaginatorLink[];
    current_page: number;
    first_page_url: string | null;
    from: number | null;
    last_page: number;
    last_page_url: string | null;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
};

export type SeoData = {
    title: string;
    description: string;
    ogImage: string | null;
};
