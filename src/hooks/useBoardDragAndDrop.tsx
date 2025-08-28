/**
 * @fileoverview Custom React hook for managing drag-and-drop functionality in a Kanban board
 * 
 * This hook encapsulates all the complex logic for handling drag-and-drop operations
 * for both columns and tasks within a Kanban board interface. It provides collision
 * detection, drag handlers, and visual feedback components.
 * 
 * @author [Your Name]
 * @version 1.0.0
 * @since 2025-08-04
 */

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    type DragEndEvent,
    type DragStartEvent,
    useSensors,
    useSensor,
    PointerSensor,
    KeyboardSensor,
    closestCenter,
    type CollisionDetection
} from "@dnd-kit/core";
import {
    arrayMove,
    sortableKeyboardCoordinates
} from "@dnd-kit/sortable";
import { toast } from "react-hot-toast";

import type { RootState } from "../store/store";
import { setColumns, setTasks } from "../store/Slices/Board.slice";
import { TaskDragOverlay, ColumnDragOverlay } from "../components/DragOverlays";
import type { Column } from '../types';

/**
 * Custom hook for managing Kanban board drag-and-drop functionality
 * 
 * @description Provides comprehensive drag-and-drop support for a Kanban board,
 * including column reordering, task movement between columns, and task reordering
 * within columns. Features custom collision detection and visual feedback.
 * 
 * @returns {Object} Hook return object containing drag handlers and utilities
 * @returns {SensorDescriptor[]} returns.sensors - Configured drag sensors for pointer and keyboard
 * @returns {CollisionDetection} returns.customCollisionDetection - Custom collision detection algorithm
 * @returns {Function} returns.handleDragStart - Handler for drag start events
 * @returns {Function} returns.handleDragEnd - Handler for drag end events
 * @returns {Function} returns.getActiveDragItem - Function to render drag overlay components
 * @returns {string|null} returns.activeId - ID of currently dragged item
 * 
 * @example
 * ```tsx
 * function BoardComponent() {
 *   const {
 *     sensors,
 *     customCollisionDetection,
 *     handleDragStart,
 *     handleDragEnd,
 *     getActiveDragItem
 *   } = useBoardDragAndDrop();
 * 
 *   return (
 *     <DndContext
 *       sensors={sensors}
 *       collisionDetection={customCollisionDetection}
 *       onDragStart={handleDragStart}
 *       onDragEnd={handleDragEnd}
 *     >
 *       {/* Your board content *\/}
 *       <DragOverlay>{getActiveDragItem()}</DragOverlay>
 *     </DndContext>
 *   );
 * }
 * ```
 */
export function useBoardDragAndDrop() {
    // Redux state and dispatch
    const board = useSelector((state: RootState) => state.board);
    const dispatch = useDispatch();

    // Local state for tracking the currently dragged item
    const [activeId, setActiveId] = useState<string | null>(null);

    /**
     * Configured drag sensors for different input methods
     * - PointerSensor: Handles mouse and touch interactions
     * - KeyboardSensor: Enables keyboard-based drag operations for accessibility
     */
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 4,    // Require 4px movement
            }
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    /**
     * Custom collision detection algorithm that prioritizes columns when dragging columns
     * 
     * @description This prevents columns from being accidentally dropped onto tasks or
     * other non-column elements, ensuring predictable column reordering behavior.
     * 
     * @param {CollisionDetectionArgs} args - Collision detection arguments from @dnd-kit
     * @returns {Collision[]} Array of collision detections
     * 
     * @algorithm
     * 1. If no item is being dragged, use default closest center detection
     * 2. If dragging a column, filter droppable containers to only include other columns
     * 3. If dragging a task, use normal collision detection for flexibility
     */
    const customCollisionDetection: CollisionDetection = (args) => {
        if (!activeId) return closestCenter(args);

        const isColumnDrag = board.columns.some(col => col.id === activeId);

        if (isColumnDrag) {
            // When dragging columns, only consider column droppables
            const columnDroppables = args.droppableContainers.filter(container =>
                board.columns.some(col => col.id === container.id)
            );

            return closestCenter({
                ...args,
                droppableContainers: columnDroppables
            });
        }

        // For tasks, use normal collision detection
        return closestCenter(args);
    };

    /**
     * Handles the start of a drag operation
     * 
     * @param {DragStartEvent} event - Drag start event from @dnd-kit
     * @description Sets the activeId to track which item is being dragged.
     * This is used by collision detection and overlay rendering.
     */
    function handleDragStart(event: DragStartEvent) {
        setActiveId(event.active.id as string);
    }

    /**
     * Handles the end of a drag operation and determines the appropriate action
     * 
     * @param {DragEndEvent} event - Drag end event containing active and over elements
     * @description Main orchestrator that determines whether a column or task was dragged
     * and delegates to the appropriate handler function.
     * 
     * @workflow
     * 1. Extract active (dragged) and over (drop target) elements
     * 2. Reset activeId state
     * 3. Determine if dragging a column or task
     * 4. Delegate to appropriate handler function
     */
    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;
        console.log(`Active: ${active.id}, Over: ${over?.id}`);

        setActiveId(null); // Reset active id

        if (!over) return;

        // Check if we're dragging a column (column IDs should match column.id)
        const isColumnDrag = board.columns.some(col => col.id === active.id);

        if (isColumnDrag) {
            handleColumnDrag(active, over);
        } else {
            handleTaskDrag(active, over);
        }
    }

    /**
     * Handles column reordering when a column is dragged and dropped
     * 
     * @param {Active} active - The dragged column element
     * @param {Over} over - The drop target element
     * @description Reorders columns in the board when a column is dropped onto another column.
     * Uses arrayMove utility to maintain array immutability.
     * 
     * @validation
     * - Ensures drop target is actually a column
     * - Prevents dropping a column onto itself
     * - Validates that both source and target indices exist
     */
    function handleColumnDrag(active: any, over: any) {
        // Handle column reordering - ensure we're dropping on another column
        const targetColumnId = over.id as string;
        const isDropOnColumn = board.columns.some(col => col.id === targetColumnId);

        if (isDropOnColumn && active.id !== targetColumnId) {
            const oldColIndex = board.columns.findIndex(col => col.id === active.id);
            const newColIndex = board.columns.findIndex(col => col.id === targetColumnId);

            if (oldColIndex !== -1 && newColIndex !== -1) {
                dispatch(setColumns(arrayMove(board.columns, oldColIndex, newColIndex)));
            }
        }
    }

    /**
     * Handles task drag operations - determines whether to move between columns or reorder within column
     * 
     * @param {Active} active - The dragged task element
     * @param {Over} over - The drop target element
     * @description Orchestrates task drag operations by determining the drop target type
     * and delegating to appropriate handler functions.
     * 
     * @logic
     * 1. Find the dragged task in the board data
     * 2. Identify the source column containing the task
     * 3. Determine if dropping onto a task (reorder or move to target's column) or dropping on a column (move)
     * 4. Delegate to appropriate handler function
     */
    function handleTaskDrag(active: any, over: any) {
        const activeTask = board.columns
            .flatMap(col => col.tasks)
            .find(task => task.id === active.id);

        if (!activeTask) return;

        const sourceColumn = board.columns.find(col =>
            col.tasks.some(task => task.id === active.id)
        );

        const overId = over.id as string;
        const isOverTask = overId.startsWith('task_');

        if (!isOverTask) {
            // Dropping on a column directly
            handleTaskMoveToColumn(activeTask, sourceColumn as Column, over);
        } else {
            // Dropping on another task - check if they're in different columns
            const overTask = board.columns
                .flatMap(col => col.tasks)
                .find(task => task.id === overId);

            if (!overTask) return;

            const targetColumn = board.columns.find(col =>
                col.tasks.some(task => task.id === overId)
            );

            if (sourceColumn?.id !== targetColumn?.id) {
                // Tasks are in different columns - move to target column
                handleTaskMoveToColumn(activeTask, sourceColumn as Column, { id: targetColumn?.id });
            } else {
                // Tasks are in same column - reorder within column
                handleTaskReorder(activeTask, sourceColumn as Column, over);
            }
        }
    }

    /**
     * Handles moving a task from one column to another
     * 
     * @param {Task} activeTask - The task being moved
     * @param {Column} sourceColumn - The column the task is being moved from
     * @param {Over} over - The drop target (target column)
     * @description Moves a task between columns, updating task status and managing column capacity.
     * 
     * @validation
     * - Ensures valid source and target columns
     * - Prevents moving to the same column
     * - Checks target column capacity limits
     * - Shows user-friendly error messages
     * 
     * @sideEffects
     * - Updates task status to match target column title
     * - Removes task from source column
     * - Adds task to target column
     * - Dispatches Redux action to update state
     * - Shows toast notifications for errors
     */
    function handleTaskMoveToColumn(activeTask: any, sourceColumn: Column, over: any) {
        const targetColumn = board.columns.find(col => col.id === over.id);

        if (!sourceColumn || !targetColumn) {
            toast.error("Invalid source or target column");
            return;
        }

        if (sourceColumn.id === targetColumn.id) {
            return;
        }

        if (targetColumn.tasks.length === targetColumn.bandwidth) {
            toast.error(`Column "${targetColumn.title}" is at full capacity!`, {
                position: 'top-right',
            });
            return;
        }

        const updatedSourceColumn = {
            ...sourceColumn,
            tasks: sourceColumn.tasks.filter(task => task.id !== activeTask.id)
        };

        const updatedTask = {
            ...activeTask,
            status: targetColumn.title
        };

        const updatedTargetColumn = {
            ...targetColumn,
            tasks: [...targetColumn.tasks, updatedTask]
        };

        const updatedColumns = board.columns.map(col => {
            if (col.id === sourceColumn.id) return updatedSourceColumn;
            if (col.id === targetColumn.id) return updatedTargetColumn;
            return col;
        });

        const updatedTasks = board.tasks.map(task => task.id === updatedTask.id ? updatedTask : task);

        dispatch(setColumns(updatedColumns));
        dispatch(setTasks(updatedTasks));
    }

    /**
     * Handles reordering tasks within the same column
     * 
     * @param {Task} activeTask - The task being reordered
     * @param {Column} sourceColumn - The column containing the task
     * @param {Over} over - The drop target (another task in the same column)
     * @description Reorders tasks within a single column using drag and drop.
     * 
     * @validation
     * - Ensures source column exists
     * - Validates both old and new task positions exist
     * - Prevents unnecessary operations when dropping on the same position
     * 
     * @algorithm
     * 1. Find the current position of the dragged task
     * 2. Find the position of the drop target task
     * 3. Use arrayMove to reorder the tasks array
     * 4. Update the column with the new task order
     * 5. Dispatch the updated columns to Redux store
     */
    function handleTaskReorder(activeTask: any, sourceColumn: Column, over: any) {
        if (!sourceColumn) return;

        const oldTaskIndex = sourceColumn.tasks.findIndex(task => task.id === activeTask.id);
        const overTaskIndex = sourceColumn.tasks.findIndex(task => task.id === over.id);

        if (oldTaskIndex !== -1 && overTaskIndex !== -1 && oldTaskIndex !== overTaskIndex) {
            const updatedTasks = arrayMove(sourceColumn.tasks, oldTaskIndex, overTaskIndex);
            const updatedColumns = board.columns.map(col =>
                col.id === sourceColumn.id
                    ? { ...col, tasks: updatedTasks }
                    : col
            );
            dispatch(setColumns(updatedColumns));
        }
    }

    /**
     * Renders the appropriate drag overlay component for the currently dragged item
     * 
     * @returns {JSX.Element|null} The drag overlay component or null if nothing is being dragged
     * @description Provides visual feedback during drag operations by rendering a styled
     * preview of the item being dragged. Supports both task and column overlays.
     * 
     * @behavior
     * - Returns null when no item is being dragged
     * - For tasks: Renders TaskDragOverlay with task data
     * - For columns: Renders ColumnDragOverlay with column data
     * - Automatically determines item type based on board data
     * 
     * @usage Used with DragOverlay component from @dnd-kit to show drag preview
     */
    const getActiveDragItem = () => {
        if (!activeId) return null;

        // Check if it's a task
        const activeTask = board.columns
            .flatMap(col => col.tasks)
            .find(task => task.id === activeId);

        if (activeTask) {
            return <TaskDragOverlay task={activeTask} />;
        }

        // Check if it's a column
        const activeColumn = board.columns.find(col => col.id === activeId);
        if (activeColumn) {
            return <ColumnDragOverlay column={activeColumn} />;
        }

        return null;
    };

    return {
        sensors,
        customCollisionDetection,
        handleDragStart,
        handleDragEnd,
        getActiveDragItem,
        activeId
    };
}
