import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

const CustomerLayout = ({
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
            <Footer />
        </>
    );
};

export default CustomerLayout;
