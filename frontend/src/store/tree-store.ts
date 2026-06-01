import { create } from 'zustand';
import api, { unwrap } from '../api';

type TreeState = {
  selectedFolderCode: string | null;
  expandedCodes: string[];
  childrenByCode: Record<string, any[]>;
  setSelectedFolderCode: (code: string | null) => void;
  toggleExpanded: (code: string) => void;
  loadChildren: (code: string, portalMode?: boolean) => Promise<any[]>;
};

export const useTreeStore = create<TreeState>((set, get) => ({
  selectedFolderCode: null,
  expandedCodes: [],
  childrenByCode: {},
  setSelectedFolderCode: (code) => set({ selectedFolderCode: code }),
  toggleExpanded: (code) => {
    const expandedCodes = get().expandedCodes;
    set({ expandedCodes: expandedCodes.includes(code) ? expandedCodes.filter((item) => item !== code) : [...expandedCodes, code] });
  },
  loadChildren: async (code, portalMode = false) => {
    const response = await api.get(`/folders/${code}/children`, { params: { portalMode } });
    const children = unwrap(response) || [];
    set({ childrenByCode: { ...get().childrenByCode, [code]: children } });
    return children;
  }
}));
