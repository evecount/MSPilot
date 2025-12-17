// This file is no longer needed with the removal of shadcn/ui and complex styling, but we keep it to avoid breaking imports.
export function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
