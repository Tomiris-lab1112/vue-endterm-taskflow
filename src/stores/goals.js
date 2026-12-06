import { defineStore } from 'pinia'
const KEY='endterm-taskflow-goals'
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }
export const useGoalsStore = defineStore('goals', {
  state: () => ({ goals: load() }),
  getters: { count: state => Object.values(state.goals).filter(Boolean).length },
  actions: {
    setGoal(key, text) {
      this.goals[key] = text.trim()
      localStorage.setItem(KEY, JSON.stringify(this.goals))
    },
  },
})
