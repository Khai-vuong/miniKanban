import { Plus } from "lucide-react";
import { Button, Input } from "./ui";
import { useRef } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setColumns } from "../store/Slices/Board.slice";
import type { RootState } from "../store/store";
import type { Column } from "../types";

type ColumnCreateProps = {
    onExit?: () => void;
};

export default function ColumnCreate(props: ColumnCreateProps) {
    const { onExit } = props;
    const titleInputRef = useRef<HTMLInputElement>(null);
    const bandwidthInputRef = useRef<HTMLInputElement>(null);
    const dispatch = useDispatch();
    const { columns } = useSelector((state: RootState) => state.board);

    const createNewColumn = () => {
        const columnTitle = titleInputRef.current?.value?.trim();
        const bandwidth = bandwidthInputRef.current?.value?.trim();

        if (!columnTitle) {
            toast.error("Please enter a column title");
            return;
        }

        try {
            const newColumn: Column = {
                id: `${columnTitle}`,
                order: columns.length,
                title: columnTitle,
                tasks: [],
                bandwidth: bandwidth ? parseInt(bandwidth) : undefined,
            };

            const updatedColumns = [...columns, newColumn];
            dispatch(setColumns(updatedColumns));

            toast.success(`Column "${columnTitle}" created successfully!`);

            // Reset form
            if (titleInputRef.current) titleInputRef.current.value = '';
            if (bandwidthInputRef.current) bandwidthInputRef.current.value = '';

            if (onExit) {
                onExit();
            }
        } catch (error) {
            toast.error("Failed to create column. Please try again.");
            console.error("Error creating column:", error);
        }
    };

    return (
        <div className="bg-slate-200 shadow-md rounded-lg p-4 m-2 flex flex-col border-2 border-dashed border-gray-400 w-[300px] min-h-[500px]">
            {/* Column header */}
            <div className="border-b-2 p-4">
                <h2 className="text-lg font-bold text-center text-gray-600">
                    New Column
                </h2>
            </div>

            {/* Form area */}
            <div className="flex-1 flex flex-col justify-center space-y-4 p-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Column Title *
                    </label>
                    <Input
                        ref={titleInputRef}
                        placeholder="Enter column title"
                        className="w-full"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Task Limit (Optional)
                    </label>
                    <Input
                        ref={bandwidthInputRef}
                        type="number"
                        placeholder="No limit"
                        className="w-full"
                        min="1"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        Leave empty for unlimited tasks
                    </p>
                </div>

                <div className="flex flex-col gap-2 mt-6">
                    <Button
                        variant="default"
                        className="w-full"
                        onClick={createNewColumn}
                    >
                        <Plus className="mr-2" size={16} />
                        Create Column
                    </Button>
                    <Button
                        variant="outline"
                        className="w-full"
                        onClick={onExit}
                    >
                        Cancel
                    </Button>
                </div>
            </div>
        </div>
    );
}
