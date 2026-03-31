import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import KudosWall from '../components/KudosWall';
import { useMutation, useQuery } from '../convex/_generated/client';

vi.mock('../convex/_generated/client', () => ({
  useMutation: vi.fn(),
  useQuery: vi.fn(),
}));

describe('Post Kudos Happy Path', () => {
  it('Kudos is posted and visible on the wall', async () => {
    const mockPostKudos = vi.fn();
    const mockGetKudos = vi.fn().mockReturnValue([
      { id: '1', message: 'Great job!', author: 'Alice' },
    ]);

    useMutation.mockReturnValue(mockPostKudos);
    useQuery.mockReturnValue(mockGetKudos);

    render(<KudosWall />);

    const input = screen.getByPlaceholderText('Write your kudos...');
    const postButton = screen.getByRole('button', { name: /post kudos/i });

    fireEvent.change(input, { target: { value: 'Well done!' } });
    fireEvent.click(postButton);

    expect(mockPostKudos).toHaveBeenCalledWith({ message: 'Well done!' });

    // Simulate the kudos being added to the wall
    mockGetKudos.mockReturnValueOnce([
      { id: '1', message: 'Great job!', author: 'Alice' },
      { id: '2', message: 'Well done!', author: 'Bob' },
    ]);

    // Re-render to reflect the updated state
    render(<KudosWall />);

    expect(screen.getByText('Well done!')).toBeInTheDocument();
  });
});
