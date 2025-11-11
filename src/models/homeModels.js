import { paginate } from "../utils/paginate.js";

export const getHomeData = async (page = 1, limit = 10) => {
  const tour_categories = await paginate("tour_categories", "category_id", page, limit);
  const upcoming_events = await paginate("upcoming_events", "event_id", page, limit);
  const unique_destinations = await paginate("unique_destinations", "destination_id", page, limit);

  return { tour_categories, upcoming_events, unique_destinations };
};