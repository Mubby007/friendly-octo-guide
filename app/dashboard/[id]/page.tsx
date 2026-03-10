import Sidebar from "@/app/component/Sidebars";
import LogOut from "@/app/logOut";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: Props) {
  const { id } = await params;

  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (!token) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* Dashboard Layout */}
      <div className="flex h-screen">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Chat Area */}
        <div className="flex-1 bg-gray-100 flex flex-col items-center justify-center relative">

          <p className="text-black">
            Select a chat to start messaging
          </p>

          <h1 className="text-3xl font-bold text-black mt-4">
            Welcome, {id}
          </h1>

          {/* Logout Button */}
          <div className="absolute top-4 right-4">
            <LogOut />
          </div>

        </div>

      </div>

    </div>
  );
}