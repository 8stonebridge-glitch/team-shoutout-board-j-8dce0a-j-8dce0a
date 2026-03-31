import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import KudosDetail from '../components/KudosDetail';
import { useQuery, useMutation } from '../convex/_generated/client';

vi.mock('../convex/_generated/client', () => ({
  useQuery: vi.fn(),
  useMutation: vi.fn(),
}));

describe('View Kudos Detail — happy path', () => {
  it('loads without errors and primary action completes', async () => {
    const mockKudosData = {
      id: '1',
      title: 'Great Job!',
      description: 'You did an excellent job on the project.',
      recipient: 'John Doe',
    };

    const mockPrimaryAction = vi.fn().mockResolvedValue({ success: true });

    (useQuery as jest.Mock).mockReturnValue(mockKudosData);
    (useMutation as jest.Mock).mockReturnValue(mockPrimaryAction);

    render(<KudosDetail kudosId="1" />);

    // Check if the Kudos detail is displayed correctly
    expect(screen.getByText('Great Job!')).toBeInTheDocument();
    expect(screen.getByText('You did an excellent job on the project.')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();

    // Simulate primary action
    const primaryActionButton = screen.getByRole('button', { name: /complete action/i });
    fireEvent.click(primaryActionButton);

    // Assert that the primary action was called
    expect(mockPrimaryAction).toHaveBeenCalledTimes(1);

    // Optionally, check for any success message or state change
    expect(await screen.findByText(/action completed successfully/i)).toBeInTheDocument();
  });
});
