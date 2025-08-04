<!-- # useBoardDragAndDrop Hook Documentation

## Overview

The `useBoardDragAndDrop` hook is a comprehensive React hook that encapsulates all drag-and-drop functionality for a Kanban board interface. It provides seamless support for:

- ✅ Column reordering
- ✅ Task movement between columns
- ✅ Task reordering within columns
- ✅ Custom collision detection
- ✅ Visual drag feedback
- ✅ Accessibility support
- ✅ Capacity validation

## Features

### 🎯 Smart Collision Detection

- **Column Priority**: When dragging columns, only other columns are considered as drop targets
- **Task Flexibility**: Tasks can be dropped on columns or other tasks for maximum flexibility
- **Prevents Conflicts**: Eliminates accidental drops that could cause unexpected behavior

### 🖱️ Multi-Input Support

- **Mouse/Touch**: Pointer sensor for standard drag operations
- **Keyboard**: Full keyboard navigation support for accessibility compliance
- **Configurable**: Easy to extend with additional input methods

### 🔄 State Management

- **Redux Integration**: Seamlessly updates global board state
- **Immutable Updates**: Uses `arrayMove` for safe array manipulations
- **Optimistic Updates**: Immediate UI feedback with proper error handling

### 🎨 Visual Feedback

- **Drag Overlays**: Custom styled previews for dragged items
- **Component Separation**: Reusable overlay components for tasks and columns
- **Responsive Design**: Optimized for different screen sizes

## API Reference

### Return Values

```typescript
interface UseBoardDragAndDropReturn {
  sensors: SensorDescriptor[];
  customCollisionDetection: CollisionDetection;
  handleDragStart: (event: DragStartEvent) => void;
  handleDragEnd: (event: DragEndEvent) => void;
  getActiveDragItem: () => JSX.Element | null;
  activeId: string | null;
}
```

### Parameters

This hook takes no parameters but requires:

- Redux store with board state
- Board slice with `setColumns` action
- Column and Task type definitions

## Usage Examples

### Basic Implementation

```tsx
import { useBoardDragAndDrop } from '../hooks/useBoardDragAndDrop';

function KanbanBoard() {
  const {
    sensors,
    customCollisionDetection,
    handleDragStart,
    handleDragEnd,
    getActiveDragItem,
  } = useBoardDragAndDrop();

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={customCollisionDetection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={columnIds}
        strategy={horizontalListSortingStrategy}
      >
        {/* Your columns */}
      </SortableContext>

      <DragOverlay>{getActiveDragItem()}</DragOverlay>
    </DndContext>
  );
}
```

### Advanced Configuration

```tsx
// Custom sensor configuration
const customSensors = useSensors(
  useSensor(PointerSensor, {
    activationConstraint: {
      distance: 8, // Require 8px movement before drag starts
    },
  }),
  useSensor(KeyboardSensor, {
    coordinateGetter: sortableKeyboardCoordinates,
  })
);
```

## State Flow

### Column Drag Flow

1. User starts dragging a column → `handleDragStart` called
2. `customCollisionDetection` filters to only column drop targets
3. User drops column → `handleDragEnd` → `handleColumnDrag`
4. Column order updated in Redux store
5. UI re-renders with new column order

### Task Drag Flow

1. User starts dragging a task → `handleDragStart` called
2. `customCollisionDetection` allows all valid drop targets
3. User drops task → `handleDragEnd` → `handleTaskDrag`
4. Determines if moving between columns or reordering within column
5. Validates capacity limits and updates accordingly
6. Task status updated if moved to different column
7. Redux store updated, UI re-renders

## Error Handling

### Capacity Validation

```typescript
if (targetColumn.tasks.length === targetColumn.bandwidth) {
  toast.error(`Column "${targetColumn.title}" is at full capacity!`);
  return; // Prevents the move
}
```

### Invalid Operations

- Prevents dropping columns on non-column targets
- Validates source and target existence
- Gracefully handles missing data scenarios

## Performance Considerations

### Optimizations

- **Memoized Sensors**: Sensor configuration is stable across re-renders
- **Collision Detection**: Custom algorithm reduces unnecessary calculations
- **State Updates**: Uses immutable updates for optimal React re-rendering

### Best Practices

- Keep drag operations lightweight
- Minimize state updates during drag
- Use proper React keys for list items

## Dependencies

### Required

- `@dnd-kit/core` - Core drag-and-drop functionality
- `@dnd-kit/sortable` - Sortable list utilities
- `react-redux` - Redux state management
- `react-hot-toast` - User notifications

### Optional

- Custom overlay components (`TaskDragOverlay`, `ColumnDragOverlay`)
- Board slice actions and types

## Testing Considerations

### Unit Tests

```typescript
// Test collision detection
test('customCollisionDetection prioritizes columns when dragging column', () => {
  // Mock board state with columns
  // Test that only column containers are returned
});

// Test drag handlers
test('handleTaskMoveToColumn respects capacity limits', () => {
  // Mock full column
  // Verify move is prevented and toast is shown
});
```

### Integration Tests

- Test complete drag-and-drop workflows
- Verify Redux state updates correctly
- Test accessibility with keyboard navigation

## Troubleshooting

### Common Issues

1. **Drag not working**
   - Verify sensors are properly configured
   - Check that items have unique IDs
   - Ensure DndContext wraps sortable components

2. **Unexpected drop behavior**
   - Check collision detection logic
   - Verify drop target validation
   - Review item ID conventions (e.g., 'task\_' prefix)

3. **State not updating**
   - Verify Redux actions are dispatched
   - Check store configuration
   - Ensure proper action types

### Debug Tips

- Enable console logging in drag handlers
- Use React DevTools to inspect state changes
- Test with simplified data structures first

## Migration Guide

### From Inline Implementation

1. Remove drag logic from component files
2. Import and use `useBoardDragAndDrop`
3. Replace inline handlers with hook returns
4. Update DndContext props

### Version Updates

- Check for breaking changes in @dnd-kit versions
- Update TypeScript types if needed
- Test collision detection behavior

## Contributing

When modifying this hook:

1. Maintain backward compatibility
2. Add comprehensive JSDoc comments
3. Include unit tests for new functionality
4. Update this documentation
5. Consider performance implications

## License

This hook is part of the miniKanban project and follows the same license terms. -->
