"use client"

// This file is no longer used but is kept to avoid breaking imports.
// We are replacing toasts with simple browser `alert()`.
export function useToast() {
  const toast = (options: { title?: string, description: string, variant?: string }) => {
    const message = options.title ? `${options.title}\n${options.description}` : options.description;
    if (typeof window !== 'undefined') {
      window.alert(message);
    }
  };
  return { toast };
}
