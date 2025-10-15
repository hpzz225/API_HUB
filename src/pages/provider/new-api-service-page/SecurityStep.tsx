// import { useState, useEffect } from 'react';

// interface SecurityStepProps {
//     onAgreementChange: (agreed: boolean) => void;
//     initialAgreed?: boolean;
// }
// export function SecurityStep({
//     onAgreementChange,
//     initialAgreed = false,
// }: SecurityStepProps) {
//     const [checked, setChecked] = useState(initialAgreed);

//     useEffect(() => {
//         setChecked(initialAgreed);
//     }, [initialAgreed]);

//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const isChecked = e.target.checked;
//         setChecked(isChecked);
//         onAgreementChange(isChecked);
//     };

//     return (
//         <div className="space-y-6">
//             <h3 className="text-lg font-medium">
//                 API Submission Commitment Policy
//             </h3>
//             <p className="text-sm text-muted-foreground">
//                 Before submitting your API service, please review and agree to
//                 the following terms and commitments. Your agreement ensures
//                 compliance with our platform's standards and security policies.
//             </p>

//             <div className="space-y-4 bg-muted/10 p-4 rounded-md">
//                 <h4 className="text-sm font-medium">Terms of Commitment</h4>
//                 <ul className="list-disc pl-5 text-sm text-muted-foreground">
//                     <li>
//                         I confirm that the API service complies with all
//                         applicable laws and regulations, including data privacy
//                         and security standards.
//                     </li>
//                     <li>
//                         I agree to maintain the integrity and availability of
//                         the API service, ensuring it does not contain malicious
//                         code or vulnerabilities.
//                     </li>
//                     <li>
//                         I commit to providing accurate and up-to-date
//                         information about the API, including its functionality,
//                         usage, and limitations.
//                     </li>
//                     <li>
//                         I acknowledge that the API may be reviewed by our team,
//                         and I will cooperate with any requests for clarification
//                         or modification.
//                     </li>
//                     <li>
//                         I understand that failure to adhere to these terms may
//                         result in the suspension or removal of the API from the
//                         platform.
//                     </li>
//                 </ul>
//             </div>

//             <div>
//                 <label className="flex items-center space-x-2">
//                     <input
//                         type="checkbox"
//                         checked={checked}
//                         onChange={handleChange}
//                     />
//                     <span className="text-sm">
//                         I have read and agree to the API Submission Commitment
//                         Policy
//                     </span>
//                 </label>
//             </div>

//             <p className="text-xs text-muted-foreground">
//                 Note: Your agreement is required to proceed with the submission.
//                 Please contact support if you have any questions.
//             </p>
//         </div>
//     );
// }
'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Shield } from 'lucide-react';

interface SecurityStepProps {
    onAgreementChange: (agreed: boolean) => void;
    initialAgreed: boolean;
}

export const SecurityStep = ({
    onAgreementChange,
    initialAgreed,
}: SecurityStepProps) => {
    return (
        <div className="px-4 py-4 max-w-full">
            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-medium mb-2">
                        Security & Compliance
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        Before submitting your API service, please review our
                        security guidelines and compliance requirements.
                    </p>
                </div>

                <Alert
                    variant="default"
                    className="border-yellow-500/50 bg-yellow-500/10"
                >
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    <AlertTitle>Important Security Notice</AlertTitle>
                    <AlertDescription className="text-sm">
                        Your API service will be reviewed for security
                        vulnerabilities before being published. Please ensure
                        your code follows security best practices.
                    </AlertDescription>
                </Alert>

                <div className="space-y-4 border rounded-md p-4">
                    <h4 className="font-medium">Security Guidelines</h4>
                    <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>
                                Implement proper authentication and
                                authorization mechanisms
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>
                                Validate and sanitize all user inputs to prevent
                                injection attacks
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Use HTTPS for all communications</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>
                                Implement rate limiting to prevent abuse
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>
                                Do not include sensitive information in logs or
                                error messages
                            </span>
                        </li>
                    </ul>
                </div>

                <div className="space-y-4 border rounded-md p-4">
                    <h4 className="font-medium">Data Privacy</h4>
                    <p className="text-sm text-muted-foreground">
                        Your API service must comply with relevant data
                        protection regulations, including but not limited to
                        GDPR, CCPA, and other applicable laws.
                    </p>
                    <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>
                                Collect only necessary data and clearly
                                communicate data collection practices
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>
                                Implement data retention policies and allow
                                users to request data deletion
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>
                                Secure all personal data with appropriate
                                encryption and access controls
                            </span>
                        </li>
                    </ul>
                </div>

                <div className="flex items-start space-x-2 pt-4">
                    <Checkbox
                        id="agreement"
                        checked={initialAgreed}
                        onCheckedChange={(checked) =>
                            onAgreementChange(checked === true)
                        }
                        aria-required="true"
                    />
                    <div className="grid gap-1.5 leading-none">
                        <label
                            htmlFor="agreement"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            I agree to the security guidelines and compliance
                            requirements
                        </label>
                        <p className="text-sm text-muted-foreground">
                            By checking this box, you confirm that your API
                            service follows all security best practices and
                            complies with data protection regulations.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
