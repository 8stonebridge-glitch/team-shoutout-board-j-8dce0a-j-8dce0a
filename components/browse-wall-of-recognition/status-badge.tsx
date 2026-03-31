import React from 'react';
import { Badge, Card, CardHeader, CardContent } from '@aes/ui';

interface StatusBadgeProps {
  status: 'New' | 'In Progress' | 'Completed';
  title: string;
  description: string;
}

/**
 * StatusBadge component displays a card with a status badge, title, and description.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @param {'New' | 'In Progress' | 'Completed'} props.status - The status of the kudo entry.
 * @param {string} props.title - The title of the kudo entry.
 * @param {string} props.description - The description of the kudo entry.
 * @returns {JSX.Element} The rendered StatusBadge component.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status, title, description }) => {
  return (
    <Card>
      <CardHeader>
        <Badge>{status}</Badge>
      </CardHeader>
      <CardContent>
        <h3>{title}</h3>
        <p>{description}</p>
      </CardContent>
    </Card>
  );
};

export default StatusBadge;
