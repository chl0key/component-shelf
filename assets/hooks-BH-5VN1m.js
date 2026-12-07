var e=`"use client";
// From Sonner (https://github.com/emilkowalski/sonner), MIT. Copyright (c) 2023 Emil Kowalski.
// Adapted for Chloe's component shelf: copied from sonner v2.0.8 src/ into one folder; full MIT notice in sonner-toaster.tsx.

import React from 'react';

export const useIsDocumentHidden = () => {
  const [isDocumentHidden, setIsDocumentHidden] = React.useState(document.hidden);

  React.useEffect(() => {
    const callback = () => {
      setIsDocumentHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', callback);
    return () => document.removeEventListener('visibilitychange', callback);
  }, []);

  return isDocumentHidden;
};
`;export{e as default};