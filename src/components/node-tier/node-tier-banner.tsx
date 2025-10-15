// import { ViewType } from '@/pages/node-tier/NodeTiersPage';

interface NodeTierBannerProps {
    activeTab: ('client' | 'provider') | undefined;
}
export const NodeTierBanner = ({ activeTab }: NodeTierBannerProps) => {
    return (
        <div
            className={`py-20 mt-20 ${
                activeTab === 'provider'
                    ? 'bg-gradient-to-b from-purple-900 to-indigo-900'
                    : 'bg-gradient-to-b from-gray-900 to-black'
            } text-white`}
        >
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    {activeTab === 'provider'
                        ? 'Provider Node Tier Pricing'
                        : 'Node Tier Pricing'}
                </h1>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                    {activeTab === 'provider'
                        ? 'Choose the right provider tier to host your APIs and services with optimal performance and reliability.'
                        : 'Select the node tier that fits your needs to consume APIs with a balance of resources and cost.'}
                </p>
            </div>
        </div>
    );
};
