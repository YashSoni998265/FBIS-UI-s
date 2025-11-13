
import React, { useEffect } from 'react';
import { cn } from '../../lib/utils';
import { XIcon } from '../icons';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

const Dialog: React.FC<DialogProps> = ({ open, onOpenChange, children }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onOpenChange]);

  if (!open) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center animate-in fade-in-0"
      onClick={() => onOpenChange(false)}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="relative w-full max-w-lg mx-4 bg-card rounded-lg shadow-subtle-md p-6 animate-in fade-in-0 zoom-in-95"
        onClick={e => e.stopPropagation()}
      >
        {children}
        <button 
          onClick={() => onOpenChange(false)} 
          className="absolute top-4 right-4 p-1 rounded-full text-text/60 hover:text-text hover:bg-gray-100 transition-colors focus-ring"
          aria-label="Close dialog"
        >
          <XIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

const DialogHeader: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <div className={cn("text-center sm:text-left", className)}>
    {children}
  </div>
);

const DialogTitle: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <h2 className={cn("text-lg font-semibold text-text", className)}>{children}</h2>
);

const DialogDescription: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <p className={cn("text-sm text-text/70 mt-2", className)}>{children}</p>
);

const DialogContent: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <div className={cn("mt-4", className)}>{children}</div>
);

const DialogFooter: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <div className={cn("mt-6 flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 space-y-2 space-y-reverse sm:space-y-0", className)}>
    {children}
  </div>
);

export { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogContent, DialogFooter };
