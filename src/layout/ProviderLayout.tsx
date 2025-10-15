// import ProviderHeader from '@/components/ProviderHeader';

// const ProviderLayout = ({ children }: { children: React.ReactNode }) => {
//     return (
//         <>
//             <ProviderHeader />

//             <main className="min-h-[100vh] flex flex-1 flex-col bg-black ">
//                 <div className="min-h-screen bg-black text-white">
//                     <div className="max-w-7xl mx-auto px-4 py-8">
//                         {children}
//                     </div>
//                 </div>
//             </main>
//         </>
//     );
// };

// export default ProviderLayout;

import Navbar from '@/components/Navbar';

const ProviderLayout = ({
    children,
    layout,
}: {
    children: React.ReactNode;
    layout: 'default' | 'full';
}) => {
    return (
        <>
            <Navbar navbarType={layout} />

            <main className="flex-grow">{children}</main>
        </>
    );
};

export default ProviderLayout;
