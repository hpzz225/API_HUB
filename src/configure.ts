import { z } from 'zod';
const configSchema = z.object({
    VITE_PUBLIC_API_ENDPOINT: z.string(),
});

const configProject = configSchema.safeParse({
    VITE_PUBLIC_API_ENDPOINT: import.meta.env.VITE_PUBLIC_API_ENDPOINT,
});
if (!configProject.success) {
    console.error(configProject.error.message);
    throw new Error('Invalid environment variables');
}

const envConfig = configProject.data;
export default envConfig;
