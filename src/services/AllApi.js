import { BaseUrl } from "./BaseUrl";
import commonApi from "./commonApi";

export const addRecipe = async (reqBody) => {
  return await commonApi("post", `${BaseUrl}/addRecipe`,reqBody);
};

export const getAllRecipe = async () => {
  return await commonApi("get", `${BaseUrl}/getAllRecipe`, "");
};

export const deleteRecipe = async (id) => {
  return await commonApi("delete", `${BaseUrl}/${id}/deleteRecipe`);
};
