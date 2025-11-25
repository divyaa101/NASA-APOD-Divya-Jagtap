import { config } from './config.js';
import { cacheService } from './cache.js';

class NasaService {
  constructor() {
    this.baseUrl = config.nasaApiBaseUrl;
    this.apiKey = config.nasaApiKey;
  }

  getCacheKey(date = null, startDate = null, endDate = null) {
    if (startDate && endDate) {
      return `apod:range:${startDate}:${endDate}`;
    }
    return `apod:${date || 'today'}`;
  }

  async fetchApod(params = {}) {
    const queryParams = new URLSearchParams({
      api_key: this.apiKey,
      ...params,
    });

    const url = `${this.baseUrl}/planetary/apod?${queryParams}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.msg || error.error?.message || `NASA API error: ${response.status}`);
    }
    
    return response.json();
  }

  async getTodayApod() {
    const cacheKey = this.getCacheKey();
    const cached = cacheService.get(cacheKey);
    if (cached) return cached;
    
    const data = await this.fetchApod();
    cacheService.set(cacheKey, data, 1800);
    return data;
  }

  async getApodByDate(date) {
    const cacheKey = this.getCacheKey(date);
    const cached = cacheService.get(cacheKey);
    if (cached) return cached;
    
    const data = await this.fetchApod({ date });
    cacheService.set(cacheKey, data, config.cacheTTL);
    return data;
  }

  async getApodRange(startDate, endDate) {
    const cacheKey = this.getCacheKey(null, startDate, endDate);
    const cached = cacheService.get(cacheKey);
    if (cached) return cached;
    
    const data = await this.fetchApod({ start_date: startDate, end_date: endDate });
    cacheService.set(cacheKey, data, config.cacheTTL);
    return data;
  }

  async getRandomApods(count = 5) {
    const data = await this.fetchApod({ count });
    return data;
  }
}

export const nasaService = new NasaService();
