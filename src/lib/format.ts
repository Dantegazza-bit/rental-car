export const formatMileage = (value: number): string => {
  return `${value.toLocaleString("uk-UA")} km`;
};

export const getCityCountry = (address: string) => {
  const parts = address.split(",").map((item) => item.trim());

  return {
    city: parts[1] || "",
    country: parts[2] || "",
  };
};