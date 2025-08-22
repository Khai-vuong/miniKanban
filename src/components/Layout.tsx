import { Outlet } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useRef } from "react";
import toast from "react-hot-toast";

export function Layout() {
    const inputRef = useRef<HTMLInputElement>(null);
    const search = () => {
        const searchValue = inputRef.current?.value;
        toast(`Searched for "${searchValue}"`, {
            duration: 2000,
            style: {
                background: '#333',
                color: '#fff',
                fontSize: '16px',
                padding: '10px 20px',
                borderRadius: '8px',
            }
        });
    }

    return (
        <div className="flex flex-col h-screen">
            <header className="grid grid-cols-10 grid-rows-1 w-screen bg-red-400 p-4 items-center">
                <p className="col-start-1 text-2xl font-bold">Mini Kanban</p>
                <div className="col-start-3 col-end-8 flex flex-row">
                    <Input
                        placeholder="Search..."
                        ref={inputRef}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                search();
                                e.currentTarget.value = "";
                            }
                        }}
                    />
                    <Button variant="ghost" className="ml-2 z-10" type="button" onClick={search}>
                        <Search className="h-5 w-5" />
                    </Button>
                </div>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    );
}
