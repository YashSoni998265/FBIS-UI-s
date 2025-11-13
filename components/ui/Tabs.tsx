
import React, { useState } from 'react';
import { cn } from '../../lib/utils';

interface TabsProps {
  tabs: { value: string; label: string; content: React.ReactNode }[];
  defaultValue: string;
}

const Tabs: React.FC<TabsProps> = ({ tabs, defaultValue }) => {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <div>
      <div className="flex border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              'px-4 py-2 -mb-px text-sm font-medium border-b-2 transition-colors focus-ring rounded-t-md',
              activeTab === tab.value
                ? 'border-primary text-primary'
                : 'border-transparent text-text/60 hover:text-text/80'
            )}
            role="tab"
            aria-selected={activeTab === tab.value}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4" role="tabpanel">
        {tabs.find(tab => tab.value === activeTab)?.content}
      </div>
    </div>
  );
};

export default Tabs;
