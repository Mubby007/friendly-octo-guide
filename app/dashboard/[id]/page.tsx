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
      <div className="flex h-screen overflow-hidden">

        {/* Sidebar — desktop only */}
        <div className="hidden md:flex">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gray-100 flex flex-col relative">

          {/* Top bar — desktop only */}
          <div className="hidden md:flex items-center justify-between p-1 md:p-4 bg-gray-800 text-white">
            <h1 className="text-lg font-semibold">Chat</h1>
            <LogOut />
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col items-center justify-center md:px-4 px-0 text-center pb-20 md:pb-0">
            <p className="text-gray-100 text-[10px] h-[30%] w-[30%] md:w-auto md:h-auto md:text-base md:text-black">
              Select a chat to start messaging
            </p>
            <h1 className="text-gray-100 text-2xl md:text-3xl font-bold md:text-black mt-4">
              Welcome, {id}
            </h1>
          </div>

        </div>
      </div>

      {/* Mobile bottom footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between px-4 py-2">
          <Sidebar />
          <LogOut />
        </div>
      </div>

    </div>
  );
}