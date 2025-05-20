import BusinessManagementClient from "@/components/client/business-management-client";

export const metadata = {
  title: "Business Management | NexusFactoryAI",
  description: "Streamline complex company tasks and cut budget expenses with AI.",
};

export default function BusinessManagementPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-foreground">Business Management & Optimization</h1>
      <BusinessManagementClient />
    </div>
  );
}
