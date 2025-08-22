import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import ColumnCreate from "./ColumnCreate";

export default function ColumnPlaceholder() {
    const [isCreatingColumn, setIsCreatingColumn] = useState(false);

    if (isCreatingColumn) {
        return (
            <ColumnCreate onExit={() => setIsCreatingColumn(false)} />
        );
    }

    return (
        <div className="bg-gray-100 shadow-md rounded-lg p-4 m-2 flex flex-col border-2 border-dashed border-gray-400 w-[300px] min-h-[500px] hover:border-gray-500 hover:bg-gray-50 transition-colors">
            {/* Column header placeholder */}
            <div className="border-b-2 border-dashed border-gray-300 p-4">
                <h2 className="text-lg font-bold text-center text-gray-400">
                    Add Column
                </h2>
            </div>

            {/* Add button area */}
            <div className="flex-1 flex items-center justify-center">
                <Button
                    variant="outline"
                    size="lg"
                    className="w-[200px] h-[60px] border-dashed border-2 border-gray-400 hover:border-gray-500 text-gray-600 hover:text-gray-700"
                    onClick={() => setIsCreatingColumn(true)}
                >
                    <Plus className="mr-2" size={24} />
                    Add New Column
                </Button>
            </div>
        </div>
    );
}
