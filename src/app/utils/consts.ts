import { getTodayDateString } from "./UtilFunctions";

const todayDateString = getTodayDateString()

export const LINKS = [
    {
      label: "Food Store",
      href: "/foodstore"
    },
    {
      label: "Add food for today",
      href: "/addfood"
    },
    {
      label: "View food for today",
      href: `/history/${todayDateString}`
    },
    {
      label: "View history",
      href: "/history"
    }
  ]