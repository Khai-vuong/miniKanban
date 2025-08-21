import { type Tag } from "../types";

export function TagInDisplay({ tag }: { tag: Tag }) {
    return (
        <div
            className="p-2 px-3 rounded hover:opacity-80 cursor-pointer transition-opacity inline max-w-[200px] text-sm font-semibold"
            style={{ backgroundColor: tag.color }}
        >
            {tag.name}
        </div>
    );
}

export function TagInSelect({ tag, onClick }: { tag: Tag, onClick: (tag: Tag) => void }) {
    return (
        <div
            className="p-2 px-3 rounded hover:opacity-80 cursor-pointer transition-opacity font-semibold"
            style={{ backgroundColor: tag.color }}
            onClick={() => onClick(tag)}
        >
            {tag.name}
        </div>
    );
}
