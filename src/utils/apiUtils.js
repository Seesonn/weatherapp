export const safeJsonParse = async (response) => {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch (error) {
    console.error('Failed to parse JSON:', text);
    throw new Error(`API returned invalid JSON: ${text.substring(0, 100)}...`);
  }
};

export const handleApiError = (error, context = '') => {
  console.error(`${context} API Error:`, error.message);
  
  if (error.message.includes('401')) {
    return 'Weather API authentication failed. Please check your API key.';
  }
  
  if (error.message.includes('404')) {
    return error.message;
  }
  
  if (error.message.includes('429')) {
    return 'API rate limit exceeded. Please try again later.';
  }
  
  if (error.message.includes('500')) {
    return 'Weather service is temporarily unavailable. Please try again later.';
  }
  
  return `Failed to fetch weather data: ${error.message}`;
};
