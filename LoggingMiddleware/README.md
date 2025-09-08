# Logging Middleware

This folder contains the custom logging middleware used in the project.

File: `loggingMiddleware.js`

```javascript
const ACCESS_CODE = "sAWTuR";

const loggingMiddleware = (storeAPI) => (next) => (action) => {
  const logEntry = {
    ts: new Date().toISOString(),
    type: action.type,
    payload: action.payload,
    accessCode: ACCESS_CODE,
  };
  storeAPI.dispatch({ type: "logs/addLog", payload: logEntry });
  return next(action);
};

export default loggingMiddleware;
```
