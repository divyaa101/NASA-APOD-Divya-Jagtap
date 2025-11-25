import NodeCache from 'node-cache';
import { config } from './config.js';

class CacheService {
  constructor() {
    this.cache = new NodeCache({
      stdTTL: config.cacheTTL,
      checkperiod: 120,
      maxKeys: config.cacheMaxKeys,
      useClones: false,
    });
    this.stats = { hits: 0, misses: 0 };
  }

  get(key) {
    const value = this.cache.get(key);
    if (value !== undefined) {
      this.stats.hits++;
    } else {
      this.stats.misses++;
    }
    return value;
  }

  set(key, value, ttl = config.cacheTTL) {
    if (this.cache.keys().length >= config.cacheMaxKeys) {
      const keys = this.cache.keys();
      if (keys.length > 0) {
        this.cache.del(keys[0]);
      }
    }
    this.cache.set(key, value, ttl);
  }

  del(key) {
    this.cache.del(key);
  }

  flush() {
    this.cache.flushAll();
  }

  getStats() {
    const keys = this.cache.keys();
    return {
      ...this.stats,
      keys: keys.length,
      maxKeys: config.cacheMaxKeys,
      ttl: config.cacheTTL,
      hitRate: this.stats.hits + this.stats.misses > 0 
        ? ((this.stats.hits / (this.stats.hits + this.stats.misses)) * 100).toFixed(2) + '%'
        : '0%',
    };
  }
}

export const cacheService = new CacheService();
