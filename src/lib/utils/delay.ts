export const randomDelay = (min: number = 300, max: number = 900): Promise<void> => {
  const delay = Math.random() * (max - min) + min;
  return new Promise(resolve => setTimeout(resolve, delay));
};

export const shouldFail = (failureRate: number = 0.1): boolean => {
  return Math.random() < failureRate;
};
