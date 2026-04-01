import AdminProductCard from "@/components/admin/admin-product-card";
import StatsCard from "@/components/admin/stats-card";
import EmptyState from "@/components/common/empty-state";
import SectionHeader from "@/components/common/section-header";
import { getAllProducts } from "@/lib/products/product-select";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { InboxIcon, ShieldIcon } from "lucide-react";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const response = await clerkClient();
  const user = await response.users.getUser(userId!);

  const metadata = user.publicMetadata;
  const isAdmin = metadata?.isAdmin ?? false;

  if (!isAdmin) {
    redirect("/");
  }

  const allProducts = await getAllProducts();

  const approvedProducts = allProducts.filter(
    (product) => product.status === "approved"
  );
  const pendingProducts = allProducts.filter(
    (product) => product.status === "pending"
  );
  const rejectedProducts = allProducts.filter(
    (product) => product.status === "rejected"
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-gray-100 py-16">
      <div className="wrapper max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="mb-12">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
            <SectionHeader
              title="Product Admin"
              icon={ShieldIcon}
              description="Review and manage submitted products"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mb-12">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
            <StatsCard
              approved={approvedProducts.length}
              pending={pendingProducts.length}
              rejected={rejectedProducts.length}
              all={allProducts.length}
            />
          </div>
        </div>

        {/* Pending Section */}
        <section className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
              Pending Products
            </h2>
            <span className="text-xs sm:text-sm font-medium bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
              {pendingProducts.length}
            </span>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 sm:p-6 space-y-4">
            
            {pendingProducts.length === 0 && (
              <EmptyState
                message="No pending products to review"
                icon={InboxIcon}
              />
            )}

            {pendingProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-xl border border-gray-200 bg-gray-50/50 hover:bg-white hover:shadow-md transition-all duration-200 p-3 sm:p-4"
              >
                <AdminProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* All Products */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
              All Products
            </h2>
            <span className="text-xs sm:text-sm font-medium bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
              {allProducts.length}
            </span>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 sm:p-6 space-y-4">
            
            {allProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-xl border border-gray-200 bg-gray-50/50 hover:bg-white hover:shadow-md transition-all duration-200 p-3 sm:p-4"
              >
                <AdminProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}