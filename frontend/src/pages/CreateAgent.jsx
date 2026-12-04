import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Layers,
  UserRound,
  LogOutIcon,
  ArrowLeft,
  Bot,
  Check,
} from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { createAgent } from "@/features/agent";

const menuContent =
  "rounded-2xl border border-white/10 bg-[#1d2026]/95 p-1.5 text-zinc-100 shadow-2xl shadow-black/50 backdrop-blur-xl";
const menuSeparator = "bg-white/10";
const iconBtn = "border-0 cursor-pointer hover:font-bold";
const darkPanel =
  "border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl";
const fieldCls =
  "rounded-xl border-white/10 bg-white/[0.04] text-sm text-white backdrop-blur-xl placeholder:text-zinc-500 focus-visible:border-white/25 focus-visible:ring-0";

const availableTools = [
  {
    id: "calculator",
    name: "Calculator",
    description: "Perform mathematical calculations",
  },
  {
    id: "web.search",
    name: "Web Search",
    description: "Search for information on the web",
  },
  {
    id: "gmail.read",
    name: "Read Emails",
    description: "Read and summarize emails",
  },
  {
    id: "gmail.send",
    name: "Send Emails",
    description: "Draft and send emails",
  },
];

function CreateAgent() {
  const [name, setName] = useState("");
  const [instructions, setInstruction] = useState("");
  const [knowledgeBase, setKnowledgeBase] = useState("");
  const [tools, setTools] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const toggleTool = (tool) => {
    setTools((prevTools) => {
      if (prevTools.includes(tool)) {
        return prevTools.filter((t) => t != tool);
      } else {
        return [...prevTools, tool];
      }
    });
  };

  const { userData } = useSelector((state) => state.user);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const dispatch = useDispatch();

  const handleLogout = async () => {
    setLogoutLoading(true);
    await logout();
    setLogoutLoading(false);
    dispatch(setUserData(null));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await createAgent({
        name,
        instructions,
        knowledgeBase,
        tools,
      });
      console.log(data);
      setLoading(false);
      navigate("/agents")
    } catch (error) {
      console.log(error);
      setError(error.response.data.message || "Unable to create Agent");
      setLoading(false);
    }
  };
  return (
    <div className="relative min-h-screen bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
      />
      <div className="relative z-10">
        <header className="z-30 flex h-16 shrink-0 items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-white text-zinc-900">
              <Layers size={20} color="red" />
            </span>
            <span className="text-sm font-medium tracking-tight">
              Task Automation
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft size={14} />
              <span>Back to chat</span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open profile menu"
                className={`flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-white/10 ${iconBtn}`}
              >
                {userData?.profilePicture ? (
                  <img
                    src={userData?.profilePicture}
                    alt="Profile"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                ) : (
                  <UserRound size={20} className="text-zinc-300" />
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

        <main className="mx-auto w-full max-w-2xl px-5 pb-12 pt-6 sm:px-4 sm:pt-10">
          <div className="mb-9">
            <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-white text-zinc-900 shadow-[0_10px_40px_rgba(255,255,255,0.12)]">
              <Bot size={24} color="red" />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Create an agent
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Configure your AI agent and define what it can do.
            </p>
          </div>

          <form className={`space-y-0 rounded-3xl p-5 sm:p-7 ${darkPanel}`}>
            <section className="space-y-5">
              <div>
                <label
                  htmlFor="agent-name"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Agent Name
                </label>
                <Input
                  onChange={(e) => setName(e.target.value)}
                  id="agent-name"
                  value={name}
                  placeholder="e.g Technical Assistant"
                  maxLength={100}
                  required
                  className={`h-11 ${fieldCls}`}
                />
              </div>

              <div>
                <label
                  htmlFor="instruction"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Instructions
                </label>
                <Input
                  onChange={(e) => setInstruction(e.target.value)}
                  value={instructions}
                  id="instruction"
                  placeholder="e.g. Act as an expert Research Assistant. Your role is to research."
                  required
                  className={`h-11 ${fieldCls}`}
                />
              </div>

              <div>
                <label
                  htmlFor="knowledgeBase"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Knowledge Base
                </label>
                <Textarea
                  onChange={(e) => setKnowledgeBase(e.target.value)}
                  value={knowledgeBase}
                  id="knowledgeBase"
                  placeholder="You are a helpful AI assistant. Your job is to understand user instructions, plan tasks, and execute them through intelligent automation...."
                  required
                  className={`min-h-30 resize-y leading-6 ${fieldCls}`}
                />
              </div>
            </section>
            <section>
              <div className="mt-5">
                <h2 className="mt-1 block text-sm font-medium text-zinc-300">
                  Tools
                </h2>
                <p className=" text-xs text-zinc-500">
                  Select the capabilities available available to your agent.
                </p>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                {availableTools.map((t, index) => {
                  const selected = tools.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={(e) => {e.preventDefault(); toggleTool(t.id)}}
                      className={`flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition ${
                        index !== 0 ? "border-t border-white/[0.08]" : ""
                      } ${
                        selected
                          ? "bg-white/[0.09]"
                          : "bg-white/[0.02] hover:bg-white/[0.05]"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-medium text-zinc-100">
                          {t.name}
                        </p>
                        <p className="mt-1 text-[11px] text-zinc-500">
                          {t.description}
                        </p>
                      </div>
                      <span
                        className={`flex size-[18px] shrink-0 items-center justify-center rounded-2xl border ${
                          selected
                            ? "border-white bg-white text-zinc-900"
                            : "border-white/20 text-transparent"
                        }`}
                      >
                        {selected && <Check size={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-xs text-red-300"
              >
                {error}
              </p>
            )}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <Button
                onClick={() => navigate("/")}
                type="button"
                variant="ghost"
                className="rounded-xl text-xs cursor-pointer text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                type="submit"
                className="h-10 rounded-xl bg-white px-5 cursor-pointer text-xs font-medium text-zinc-900 hover:bg-zinc-200"
              >
                {loading? "Creating..." : "Create Agent"}
              </Button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default CreateAgent;
