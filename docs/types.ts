export type LookingFor = "Bride" | "Groom";

export type ProfileCreatedBy =
    | "Myself"
    | "Parent"
    | "Guardian"
    | "Relatives"
    | "Friend"
    | "Others";

export type Religion =
    | "Muslim"
    | "Hindu"
    | "Christian"
    | "Buddhist"
    | "Spiritual"
    | "Bahai";

export type MaritalStatus =
    | "Never Married"
    | "Widowed"
    | "Awaiting Divorce"
    | "Annulled"
    | "Divorced";

export type ChildrenOption =
    | "No Children"
    | "Yes living with me"
    | "Yes not living with me"
    | "Yes, more than one not living with me";

export type BangladeshDivision =
    | "Dhaka"
    | "Chattogram"
    | "Sylhet"
    | "Barishal"
    | "Rajshahi"
    | "Mymensingh"
    | "Khulna"
    | "Rangpur";

export type ResidencyStatus =
    | "Citizen"
    | "Permanent Resident"
    | "Student Visa"
    | "Temporary Visa"
    | "Work Permit"
    | "Rental Residence";

export interface MatrimonyChoices {
    categories: ChoiceCategory[];
    relationships: ChoiceRelationship[];
    configurations: {
        age_range?: {
            min: number;
            max: number;
        };
        custom_choice?: {
            triggers: string[];
            field_suffix: string;
            label: string;
            placeholder: string;
        };
        [key: string]: unknown;
    };
    custom_choice: {
        triggers: string[];
        field_suffix: string;
        label: string;
        placeholder: string;
    };
    age_range: {
        min: number;
        max: number;
    };
    profile_created_by: ProfileCreatedBy[];
    looking_for: LookingFor[];
    religions: Religion[];
    marital_statuses: MaritalStatus[];
    children_options: ChildrenOption[];
    countries: string[];
    divisions: string[];
    divisions_bd: BangladeshDivision[];
    country_divisions: Record<string, string[]>;
    residency_statuses: ResidencyStatus[];
    castes: string[];
    educations: string[];
    professions: string[];
}

export interface ChoiceOption {
    id: string;
    value: string;
    label: string;
    sort_order: number;
    requires_custom_answer: boolean;
    country?: {
        id: string;
        value: string;
        label: string;
    };
}

export interface ChoiceCategory {
    name: string;
    label: string;
    description: string;
    is_required: boolean;
    allow_custom: boolean;
    custom_choice_config: Record<string, unknown>;
    options: ChoiceOption[];
}

export interface ChoiceRelationship {
    parent_category: string;
    parent_option_id: string;
    child_category: string;
    child_option_id: string;
    sort_order: number;
}

export interface AuthTokens {
    access: string;
    refresh: string;
}

export interface UserAccount {
    id: number;
    profile_code: string;
    email: string;
    is_email_verified: boolean;
    has_profile: boolean;
}

export interface LoginPayload {
    identifier: string; // Email or Profile ID/Code
    password: string;
    remember_me?: boolean;
}

export interface RegisterPayload {
    email: string;
    password: string;
    password_confirm: string;
    profile_created_by: ProfileCreatedBy;
    looking_for: LookingFor;
    first_name: string;
    last_name: string;
    date_of_birth: string; // YYYY-MM-DD
    religion: Religion;
    caste: string;
    education: string;
    profession: string;
    marital_status: MaritalStatus;
    have_children: ChildrenOption;
    present_country: string;
    present_division?: string;
    present_district?: string;
    present_state?: string;
    present_city?: string;
    residency_status: ResidencyStatus;
    candidate_phone: string;
    guardian_phone?: string;
    agreed_to_terms: boolean;
    custom_choices?: Record<string, string>;
}

export interface RegisterResponse {
    message: string;
    email_verification_sent: boolean;
    user: UserAccount;
    tokens?: AuthTokens;
}

export interface VerifyEmailPayload {
    uid: string;
    token: string;
}

export interface MatrimonyProfileSummary {
    id: number;
    profile_code: string;
    looking_for: LookingFor;
    age: number;
    religion: Religion;
    caste: string;
    education: string;
    profession: string;
    marital_status: MaritalStatus;
    present_country: string;
    present_division: string;
    present_city: string;
    is_verified_member: boolean;
}

export interface MatrimonyProfileDetail extends MatrimonyProfileSummary {
    profile_created_by: ProfileCreatedBy;
    first_name: string;
    last_name: string;
    date_of_birth: string;
    have_children: ChildrenOption;
    present_district: string;
    present_state: string;
    residency_status: ResidencyStatus;
    candidate_phone?: string;
    guardian_phone?: string;
}

export interface PartnerSearchParams {
    looking_for?: LookingFor;
    min_age?: number;
    max_age?: number;
    religion?: string;
    country?: string;
    division?: string;
    education?: string;
    profession?: string;
    page?: number;
}

export interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export interface InquiryPayload {
    name: string;
    email: string;
    phone?: string;
    subject?: string;
    message: string;
    inquiry_type: "contact" | "appointment" | "quick_tour" | "package";
    package_slug?: string;
}