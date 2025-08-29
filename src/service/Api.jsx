import { SCHEMES } from "../data/schemes";

export const fetchSchemes = async () => {
  // simulate network delay so loaders still work
  await new Promise((r) => setTimeout(r, 300));
  return SCHEMES;
};
