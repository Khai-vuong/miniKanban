import type { Column, Task } from "../types"
import { useDraggable } from "@dnd-kit/core";


type ColumnProps = {
    column: Column;
}

export default function ColumnComponent(props: ColumnProps) {
    const { column } = props;
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: column.id,
    });

    const style = {
        transform: `translate3d(${transform?.x || 0}px, ${transform?.y || 0}px, 0)`,
        transition: 'transform 250ms ease',
    }

    return (
        <div ref={setNodeRef} {...attributes} {...listeners} style={style}>
            <h2>{column.title}</h2>
            <ul>
                {column.tasks.map(task => (
                    <li key={task.id}>{task.title}</li>
                ))}
            </ul>
        </div>
    );
}
