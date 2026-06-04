import API from "./api";

export const getAnalytics = async (
  shortCode
) => {
  const response = await API.get(
    `/url/analytics/${shortCode}`
  );

  return response.data;
};