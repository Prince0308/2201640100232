import { addLog } from "../features/logs/logsSlice";

const ACCESS_CODE = "sAWTuR";

const loggingMiddleware = (storeAPI) => (next) => (action) => {
  const logEntry = {
    ts: new Date().toISOString(),
    type: action.type,
    payload: action.payload,
    accessCode: ACCESS_CODE,
  };
  storeAPI.dispatch(addLog(logEntry));
  return next(action);
};

export default loggingMiddleware;
