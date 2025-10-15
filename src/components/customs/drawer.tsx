import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaChevronDown,
    FaRegFolder,
    FaChartBar,
    FaDollarSign,
    FaHeadset,
    FaTimes,
    FaPlus,
    FaEdit,
    FaEye,
} from 'react-icons/fa';

interface DrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

const Drawer = ({ isOpen, onClose }: DrawerProps) => {
    const [isApiPackageManagementOpen, setApiPackageManagementOpen] =
        useState(false);
    const [isApiMonitoringOpen, setApiMonitoringOpen] = useState(false);
    const [isFinancialManagementOpen, setFinancialManagementOpen] =
        useState(false);
    const [isClientInteractionOpen, setClientInteractionOpen] = useState(false);

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black opacity-50 z-10"
                    onClick={onClose}
                ></div>
            )}

            <div
                className={`fixed top-0 left-0 z-20 bg-white w-80 h-full transition-transform transform ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between p-4">
                    <h2 className="text-xl font-bold">APIHub</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-800"
                    >
                        <FaTimes />
                    </button>
                </div>

                <div className="overflow-y-auto max-h-[calc(100vh-96px)]">
                    {/* API Package Management */}
                    <div className="p-4 ">
                        <button
                            onClick={() =>
                                setApiPackageManagementOpen(
                                    !isApiPackageManagementOpen
                                )
                            }
                            className="flex items-center justify-between w-full text-left font-bold text-gray-800"
                        >
                            <div className="flex items-center">
                                <FaRegFolder className="mr-2" />
                                API Package Management
                            </div>
                            <FaChevronDown
                                className={`${
                                    isApiPackageManagementOpen
                                        ? 'rotate-180'
                                        : ''
                                } transition-transform`}
                            />
                        </button>
                        {isApiPackageManagementOpen && (
                            <ul className="pl-6 space-y-2 p-4">
                                <li>
                                    <Link
                                        to="/submit-api-package"
                                        className="flex items-center py-2"
                                    >
                                        <FaPlus className="mr-2" />
                                        Submit API Package
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/manage-api-packages"
                                        className="flex items-center py-2"
                                    >
                                        <FaEdit className="mr-2" />
                                        Edit/Manage Packages
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/view-package-status"
                                        className="flex items-center py-2"
                                    >
                                        <FaEye className="mr-2" />
                                        View Package Status
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </div>

                    {/* API Monitoring */}
                    <div className="p-4">
                        <button
                            onClick={() =>
                                setApiMonitoringOpen(!isApiMonitoringOpen)
                            }
                            className="flex items-center justify-between w-full text-left font-bold text-gray-800"
                        >
                            <div className="flex items-center">
                                <FaChartBar className="mr-2" />
                                API Monitoring
                            </div>
                            <FaChevronDown
                                className={`${
                                    isApiMonitoringOpen ? 'rotate-180' : ''
                                } transition-transform`}
                            />
                        </button>
                        {isApiMonitoringOpen && (
                            <ul className="pl-6 space-y-2 p-4">
                                <li>
                                    <Link
                                        to="/api-logs"
                                        className="flex items-center py-2"
                                    >
                                        <FaEye className="mr-2" />
                                        View API Logs
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/api-metrics"
                                        className="flex items-center py-2"
                                    >
                                        <FaChartBar className="mr-2" />
                                        View Metrics
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/set-api-quotas"
                                        className="flex items-center py-2"
                                    >
                                        <FaDollarSign className="mr-2" />
                                        Set Request Limits
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </div>

                    {/* Financial Management */}
                    <div className="p-4">
                        <button
                            onClick={() =>
                                setFinancialManagementOpen(
                                    !isFinancialManagementOpen
                                )
                            }
                            className="flex items-center justify-between w-full text-left font-bold text-gray-800"
                        >
                            <div className="flex items-center">
                                <FaDollarSign className="mr-2" />
                                Financial Management
                            </div>
                            <FaChevronDown
                                className={`${
                                    isFinancialManagementOpen
                                        ? 'rotate-180'
                                        : ''
                                } transition-transform`}
                            />
                        </button>
                        {isFinancialManagementOpen && (
                            <ul className="pl-6 space-y-2 p-4">
                                <li>
                                    <Link
                                        to="/set-pricing"
                                        className="flex items-center py-2"
                                    >
                                        <FaPlus className="mr-2" />
                                        Set Pricing
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/view-revenue"
                                        className="flex items-center py-2"
                                    >
                                        <FaEye className="mr-2" />
                                        View Revenue Reports
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/withdraw-funds"
                                        className="flex items-center py-2"
                                    >
                                        <FaDollarSign className="mr-2" />
                                        Withdraw Funds
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </div>

                    {/* Client Interaction */}
                    <div className="p-4">
                        <button
                            onClick={() =>
                                setClientInteractionOpen(
                                    !isClientInteractionOpen
                                )
                            }
                            className="flex items-center justify-between w-full text-left font-bold text-gray-800"
                        >
                            <div className="flex items-center">
                                <FaHeadset className="mr-2" />
                                Client Interaction
                            </div>
                            <FaChevronDown
                                className={`${
                                    isClientInteractionOpen ? 'rotate-180' : ''
                                } transition-transform`}
                            />
                        </button>
                        {isClientInteractionOpen && (
                            <ul className="pl-6 space-y-2 p-4">
                                <li>
                                    <Link
                                        to="/respond-client-requests"
                                        className="flex items-center py-2"
                                    >
                                        <FaHeadset className="mr-2" />
                                        Respond to Client Inquiries
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/support-guides"
                                        className="flex items-center py-2"
                                    >
                                        <FaHeadset className="mr-2" />
                                        Support/FAQs
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Drawer;
