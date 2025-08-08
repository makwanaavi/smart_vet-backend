import * as logger from '../common/logger/logger';
exports.handler = async (event) => {
  logger.log(event);
  const response = {
    statusCode: 200,
    body: JSON.stringify('Connect event'),
  };
  return response;
};
