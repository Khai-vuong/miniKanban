import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemberInSelect } from './ramdonUI';
import { describe, it, expect, vi } from 'vitest';
import "@testing-library/jest-dom"

describe('MemberInSelect Component', () => {
    it('Render with full params', () => {
        render(<MemberInSelect member="John Doe" onClick={() => { }} />);
        expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('calls onClick with correct member name when clicked', () => {
        // Create a mock function (spy)
        const mockOnClick = vi.fn();
        const memberName = "Jane Smith";

        // Render component with the mock function
        render(<MemberInSelect member={memberName} onClick={mockOnClick} />);

        // Find the clickable element (the div container)
        const memberDiv = screen.getByText(memberName).closest('div');

        // Simulate a click event
        fireEvent.click(memberDiv!);

        // Verify the onClick was called exactly once with the correct argument
        expect(mockOnClick).toHaveBeenCalledTimes(1);
        expect(mockOnClick).toHaveBeenCalledWith(memberName);
    });

    it('renders Circle icon and member text', () => {
        const mockOnClick = vi.fn();
        render(<MemberInSelect member="Test User" onClick={mockOnClick} />);

        // Check that both the icon and text are rendered
        expect(screen.getByText('Test User')).toBeInTheDocument();

        // The Circle component should be in the DOM (though testing icon presence 
        // is tricky, we can at least verify the structure)
        const memberDiv = screen.getByText('Test User').closest('div');
        expect(memberDiv).toHaveClass('flex', 'items-center', 'p-2');
    });

    it('has correct hover classes for styling', () => {
        const mockOnClick = vi.fn();
        render(<MemberInSelect member="Hover Test" onClick={mockOnClick} />);

        const memberDiv = screen.getByText('Hover Test').closest('div');
        expect(memberDiv).toHaveClass('hover:bg-gray-200', 'hover:cursor-pointer');
    });
});