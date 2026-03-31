import React from 'react';
import { Badge, Card, CardHeader, CardContent } from '@aes/ui';

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
  /**
   * The status of the kudos post.
   * Can be 'draft', 'submitted', or 'approved'.
   */
  status: 'draft' | 'submitted' | 'approved';
}

/**
 * StatusBadge component to display the status of a kudos post.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns {JSX.Element} The rendered StatusBadge component.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  /**
   * Get the color and label for the badge based on the status.
   */
  const getStatusDetails = () => {
    switch (status) {
      case 'draft':
        return { color: 'gray', label: 'Draft' };
      case 'submitted':
        return { color: 'blue', label: 'Submitted' };
      case 'approved':
        return { color: 'green', label: 'Approved' };
      default:
        return { color: 'gray', label: 'Unknown' };
    }
  };

  const { color, label } = getStatusDetails();

  return (
    <Card>
      <CardHeader>
        <Badge color={color}>{label}</Badge>
      </CardHeader>
      <CardContent>
        {/* Additional content can be added here if needed */}
      </CardContent>
    </Card>
  );
};

export default StatusBadge;
