import Navbar from "@/components/Navbar";

const TicketLayout = ({
  children,
  layout,
}: {
  children: React.ReactNode;
  layout: "default" | "full";
}) => {
  return (
    <>
      <Navbar navbarType={layout} />

      <main className="flex flex-1 flex-col">{children}</main>
    </>
  );
};

export default TicketLayout;
