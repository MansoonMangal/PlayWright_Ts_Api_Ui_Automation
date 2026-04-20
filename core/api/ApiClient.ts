import { APIRequestContext, APIResponse } from '@playwright/test';
import { logger } from '../../utils/logger';

export class ApiClient {
  constructor(private requestContext: APIRequestContext) {}

  async get(endpoint: string, options?: any): Promise<APIResponse> {
    logger.info(`API GET Request to ${endpoint}`);
    const response = await this.requestContext.get(endpoint, options);
    logger.info(`Response Status: ${response.status()}`);
    return response;
  }

  async post(endpoint: string, options?: any): Promise<APIResponse> {
    logger.info(`API POST Request to ${endpoint}`);
    const response = await this.requestContext.post(endpoint, options);
    logger.info(`Response Status: ${response.status()}`);
    return response;
  }

  async put(endpoint: string, options?: any): Promise<APIResponse> {
    logger.info(`API PUT Request to ${endpoint}`);
    const response = await this.requestContext.put(endpoint, options);
    logger.info(`Response Status: ${response.status()}`);
    return response;
  }

  async delete(endpoint: string, options?: any): Promise<APIResponse> {
    logger.info(`API DELETE Request to ${endpoint}`);
    const response = await this.requestContext.delete(endpoint, options);
    logger.info(`Response Status: ${response.status()}`);
    return response;
  }
}
