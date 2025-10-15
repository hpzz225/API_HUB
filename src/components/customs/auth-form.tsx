import { ReactNode } from 'react';

interface AuthFormProps {
    title: string;
    children: ReactNode;
}

const AuthForm = ({ title, children }: AuthFormProps) => {
    return (
        <div className="mt-28 max-w-lg mx-auto p-6 bg-white rounded-lg shadow-lg border border-gray-200 mb-10">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {title}
                </h1>
            </div>

            <div className="space-y-5">{children}</div>
        </div>
    );
};

export default AuthForm;
