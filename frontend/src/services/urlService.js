import API from "./api";

export const createShortUrl = async (data) => {
  const response = await API.post(
    "/url/create",
    data
  );

  return response.data;
};

export const getUserUrls = async () => {
  const response = await API.get(
    "/url/my-urls"
  );

  return response.data;
};

export const getDashboardSummary = async () => {
  const response = await API.get(
    "/url/dashboard"
  );

  return response.data;
};

export const getUrlAnalytics = async (
  shortCode
) => {
  const response = await API.get(
    `/url/analytics/${shortCode}`
  );

  return response.data;
};

export const deleteUrl = async (id) => {
  const response = await API.delete(
    `/url/delete/${id}`
  );

  return response.data;
};