import React from 'react';
import { Badge, Card, CardHeader, CardContent } from '@aes/ui';

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
  /**
   * The status of the kudos.
   */
  status: 'Pending' | 'Approved' | 'Rejected';

  /**
   * The title of the kudos.
   */
  title: string;

  /**
   * The description or details of the kudos.
   */
  description: string;
}

/**
 * StatusBadge component to display the status of a kudos entry.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns {JSX.Element} The rendered StatusBadge component.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status, title, description }) => {
  /**
   * Determines the color of the badge based on the status.
   */
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'yellow';
      case 'Approved':
        return 'green';
      case 'Rejected':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <Card>
      <CardHeader>
        <Badge color={getStatusColor(status)}>{status}</Badge>
      </CardHeader>
      <CardContent>
        <h2>{title}</h2>
        <p>{description}</p>
      </CardContent>
    </Card>
  );
};

export default StatusBadge;
