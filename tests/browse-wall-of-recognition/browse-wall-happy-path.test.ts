import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import WallOfRecognition from '../components/WallOfRecognition';
import { useQuery } from '../convex/_generated/react';

// Mock the Convex useQuery hook
vi.mock('../convex/_generated/react', () => ({
  useQuery: vi.fn(),
}));

describe('Browse Wall of Recognition', () => {
  it('should display all kudos entries on the wall', () => {
    // Mock data for kudos entries
    const mockKudosEntries = [
      { id: '1', message: 'Great job on the project!', author: 'Alice' },
      { id: '2', message: 'Thanks for the help!', author: 'Bob' },
      { id: '3', message: 'Excellent presentation!', author: 'Charlie' },
    ];

    // Mock the useQuery hook to return the mock kudos entries
    (useQuery as jest.Mock).mockReturnValue(mockKudosEntries);

    // Render the WallOfRecognition component
    render(<WallOfRecognition />);

    // Assert that all kudos entries are visible on the wall
    mockKudosEntries.forEach((entry) => {
      expect(screen.getByText(entry.message)).toBeInTheDocument();
      expect(screen.getByText(`- ${entry.author}`)).toBeInTheDocument();
    });
  });
});
