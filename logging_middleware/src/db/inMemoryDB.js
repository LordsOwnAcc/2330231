// In-memory store for logs (replace with real DB if needed)
const logs = [];

const saveLog = (log) => {
  logs.push(log);
};

const getAllLogs = () => logs;

module.exports = { saveLog, getAllLogs };
