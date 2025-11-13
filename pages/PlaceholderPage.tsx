
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="flex justify-center items-center py-12">
      <Card className="w-full max-w-2xl text-center">
        <CardHeader>
          <CardTitle className="text-3xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-text/70">This page is under construction.</p>
          <p className="mt-2 text-text/70">Please check back later for updates.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlaceholderPage;
