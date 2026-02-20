import NavBar from "@/components/Nav";
import AdminSidebar from "../../../components/adminSideBar";
export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div>
            <AdminSidebar />
            {children}
        </div>
    );
}
