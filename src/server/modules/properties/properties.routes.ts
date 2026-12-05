import {
  createPropertyController,
  deletePropertyController,
  getPropertyController,
  listPropertiesController,
  updatePropertyController,
} from "./properties.controller";

export const propertiesCollectionRoutes = {
  GET: listPropertiesController,
  POST: createPropertyController,
};

export const propertyItemRoutes = {
  GET: getPropertyController,
  PATCH: updatePropertyController,
  DELETE: deletePropertyController,
};
