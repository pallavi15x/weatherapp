export const convertTemp = (tempInCelsius, unit) => {
  if (unit === 'F') {
    return Math.round(tempInCelsius * (9 / 5) + 32);
  }
  return Math.round(tempInCelsius);
};
