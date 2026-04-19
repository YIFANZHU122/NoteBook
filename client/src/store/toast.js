import { create } from 'zustand'

const useToastStore = create((set) => ({
  showToast: true,
  msg: '',
  type: 'success',
  duration: 2000,
  setShowToast: (showToast) => set({ showToast }),
  setMsg: (msg) => set({ msg }),
  setType: (type) => set({ type }),
  setDuration: (duration) => set({ duration }),

}))

export default useToastStore
