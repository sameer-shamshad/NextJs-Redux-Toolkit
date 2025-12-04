import { Tool } from "@/types";
const TOOL_STATE_KEY = 'redux_tool_state';

type ToolState = {
  tools: Tool[];
  error: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  pagination: { page: number; limit: number; totalTools: number, totalPages: number } | null;
}

export const loadToolState = (): ToolState | undefined => {
  try {
    const serializedState = localStorage.getItem(TOOL_STATE_KEY);
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState) as ToolState;
  } catch (err) {
    console.error('Error loading tool state from localStorage:', err);
    return undefined;
  }
};

export const saveToolState = (state: ToolState) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(TOOL_STATE_KEY, serializedState);
  } catch (err) {
    console.error('Error saving tool state to localStorage:', err);
  }
};

