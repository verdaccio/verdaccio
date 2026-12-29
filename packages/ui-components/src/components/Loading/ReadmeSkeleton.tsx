import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Skeleton from '@mui/material/Skeleton';
import React from 'react';

/** The parent owns the loading status so the page skeleton announces it only once. */
const ReadmeSkeleton: React.FC = () => (
  <Card data-testid="readme-skeleton" sx={{ mb: 2 }}>
    <CardContent>
      <Skeleton height={40} variant="text" width="50%" />
      {[95, 88, 92, 70, 85, 60].map((width, index) => (
        <Skeleton key={index} variant="text" width={`${width}%`} />
      ))}
      <Skeleton height={140} sx={{ mt: 2 }} variant="rounded" />
    </CardContent>
  </Card>
);

export default ReadmeSkeleton;
