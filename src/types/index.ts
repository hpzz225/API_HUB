import { NodeSchemaType, NodeTierResType } from '@/validation/nodetierSchema';

export type NavbarType = 'default' | 'full';

export interface Route {
    path: string;
    component: React.ComponentType<{ children?: React.ReactNode }>;
    layout: React.ComponentType<{
        layout: NavbarType;
        children: React.ReactNode;
    }>;
    navbarType?: NavbarType;
    condition?: boolean;
    public?: boolean;
    roles?: string[];
}

export interface NavbarProps {
    navbarType: NavbarType;
}

export interface NodeStats {
    cpu: number;
    memory: number;
    requests: number;
    actualCpuMillicores?: number;
    actualMemoryMiB?: number;
}

export interface LogEntry {
    timestamp: string;
    level: string;
    message: string;
    service: string;
}
export interface NodeWithTier extends NodeSchemaType {
    tierInfo?: NodeTierResType['data'];
    expiresIn?: number;
}

export interface SupportTicketType {
    id: string;
    clientId: string;
    staffId: string | null;
    providerId: string | null;
    relatedServiceId: string;
    subject: string;
    message: string;
    state: string;
    responseCount: number;
    updatedAt: string;
    isDeleted: boolean;
    createdAt: string;
}
// export enum StepId {
//     Information = 'information',
//     Configure = 'configure',
//     Security = 'security',
//     Review = 'review',
// }
export enum StepId {
    Information = 'basic-info',
    DockerCompose = 'docker-compose',
    Services = 'services',
    Environment = 'environment',
    Review = 'review',
}

export interface Step {
    id: StepId;
    label: string;
}
export const STEPS: Step[] = [
    { id: StepId.Information, label: 'Basic Information' },
    { id: StepId.DockerCompose, label: 'Docker Compose' },
    { id: StepId.Services, label: 'Services' },
    { id: StepId.Environment, label: 'Environment' },
];

// export const STEPS: Step[] = [
//     { id: StepId.Information, label: 'Information' },
//     { id: StepId.Configure, label: 'Configure' },
//     { id: StepId.Security, label: 'Security' },
//     { id: StepId.Review, label: 'Review' },
// ];
