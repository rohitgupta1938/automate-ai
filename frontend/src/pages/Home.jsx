import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bot,
  Layers,
  Plus,
  Settings2,
  TextAlignJustify,
  UserRound,
  LogOutIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/features/auth";
import { setUserData } from "@/redux/userSlice";
const hideScrollbar =
  "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const darkPanel =
  "border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl";
const menuContent =
  "rounded-2xl border border-white/10 bg-[#1d2026]/95 p-1.5 text-zinc-100 shadow-2xl shadow-black/50 backdrop-blur-xl";
const menuItem = "rounded-xl text-zinc-300 focus:bg-white/10 focus:text-white";
const menuSeparator = "bg-white/10";
const iconBtn = "border-0 cursor-pointer hover:text-bold";
const whiteBtn =
  "rounded-xl border-0 bg-white text-zinc-900 hover:bg-zinc-200 hover:text-zinc-900";

function Home() {
  const { userData } = useSelector((state) => state.user);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const dispatch = useDispatch();
  const handleLogout = async () => {
    setLogoutLoading(true);
    await logout();
    setLogoutLoading(false);
    dispatch(setUserData(null));
  };
  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
      />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <header className="z-30 flex h-16 shrink-0 items-center justify-between px-4 sm:px-6">
          <Link to={"/"} className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-white text-zinc-900">
              <Layers size={20} color="red" />
            </span>
            <span className="text-sm font-medium tracking-tight">
              Task Automation
            </span>
          </Link>
          <div className="flex items-center gap-2.5">
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`grid place-items-center ${iconBtn}`}
              >
                <TextAlignJustify size={23} />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className={`w-56 ${menuContent}`}
                initialFocus={false}
              >
                <DropdownMenuItem>
                  <Link to="/agents" className="flex items-center gap-2 py-2">
                    <Bot size={42} strokeWidth={1.25} />
                    My Agents
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className={menuSeparator} />
                <DropdownMenuItem>
                  <Link
                    to="/agents/new"
                    className="flex items-center gap-2 py-2"
                  >
                    <Plus />
                    Create New Agent
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className={menuSeparator} />
                <DropdownMenuItem>
                  <Link
                    to="/integration"
                    className="flex items-center gap-2 py-2"
                  >
                    <Settings2 />
                    Integration
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open profile menu"
                className={`flex size-7 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-white/10 ${iconBtn}`}
              >
                {userData?.profilePicture ? (
                  <img
                    src={userData?.profilePicture}
                    alt="Profile"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                ) : (
                  <UserRound size={28} className="text-zinc-300" />
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className={`w-64 ${menuContent}`}
              >
                <div className="flex items-center gap-3 px-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {userData?.name || "user"}
                    </p>
                    <p className="truncate text-xs text-zinc-500">
                      {userData?.email || "email"}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator className={menuSeparator} />
                <DropdownMenuItem
                  variant="destructive"
                  className="py-3 cursor-pointer"
                  onClick={handleLogout}
                >
                  <LogOutIcon size={16} />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
      </div>
    </div>
  );
}
export default Home;
