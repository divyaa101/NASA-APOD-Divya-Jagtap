import { Router } from 'express';
import { nasaService } from '../nasaService.js';
import { cacheService } from '../cache.js';

const router = Router();

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return null;
  return date.toISOString().split('T')[0];
};

const validateDate = (dateStr) => {
  const date = new Date(dateStr);
  const today = new Date();
  const apodStart = new Date('1995-06-16');
  
  if (isNaN(date.getTime())) {
    return { valid: false, error: 'Invalid date format. Use YYYY-MM-DD' };
  }
  if (date > today) {
    return { valid: false, error: 'Date cannot be in the future' };
  }
  if (date < apodStart) {
    return { valid: false, error: 'APOD data not available before June 16, 1995' };
  }
  return { valid: true };
};

router.get('/', async (req, res, next) => {
  try {
    const data = await nasaService.getTodayApod();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
});

router.get('/random', async (req, res, next) => {
  try {
    let count = parseInt(req.query.count || '5', 10);
    count = Math.min(Math.max(count, 1), 20);
    const data = await nasaService.getRandomApods(count);
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
});

router.get('/range', async (req, res, next) => {
  try {
    const { start_date, end_date } = req.query;
    
    if (!start_date || !end_date) {
      return res.status(400).json({ success: false, error: 'Both start_date and end_date are required' });
    }
    
    const startValidation = validateDate(start_date);
    if (!startValidation.valid) {
      return res.status(400).json({ success: false, error: `start_date: ${startValidation.error}` });
    }
    
    const endValidation = validateDate(end_date);
    if (!endValidation.valid) {
      return res.status(400).json({ success: false, error: `end_date: ${endValidation.error}` });
    }
    
    if (new Date(start_date) > new Date(end_date)) {
      return res.status(400).json({ success: false, error: 'start_date must be before or equal to end_date' });
    }
    
    const data = await nasaService.getApodRange(start_date, end_date);
    const dataArray = Array.isArray(data) ? data : [data];
    res.json({ success: true, count: dataArray.length, data: dataArray });
  } catch (error) {
    next(error);
  }
});

router.get('/cache/stats', (req, res) => {
  const stats = cacheService.getStats();
  res.json({ success: true, data: stats });
});

router.delete('/cache', (req, res) => {
  cacheService.flush();
  res.json({ success: true, message: 'Cache cleared successfully' });
});

router.get('/:date', async (req, res, next) => {
  try {
    const { date } = req.params;
    const validation = validateDate(date);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }
    const formattedDate = formatDate(date);
    const data = await nasaService.getApodByDate(formattedDate);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
});

export default router;
