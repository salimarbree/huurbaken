import {
  createLeadController,
  deleteLeadController,
  getLeadController,
  listLeadsController,
  updateLeadController,
} from "./leads.controller";

export const leadsCollectionRoutes = {
  GET: listLeadsController,
  POST: createLeadController,
};

export const leadItemRoutes = {
  GET: getLeadController,
  PATCH: updateLeadController,
  DELETE: deleteLeadController,
};
