import config from 'react-native-config';

const envConfig = {
  ENVIRONMENT: config.ENVIRONMENT,
  API_URL: config.API_URL,
};

// Validate all values are set and not empty
let missingEnvVars = [];
for (let key in envConfig) {
  if (!envConfig[key]) {
    missingEnvVars.push(key);
  }
}
if (missingEnvVars.length > 0) {
  throw new Error(
    `Missing environment variables: ${missingEnvVars.join(
      ', ',
    )}. Please add the missing values then clean/build the app.`,
  );
}
export default envConfig;
