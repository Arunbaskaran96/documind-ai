import { Router } from 'express';
import { fetchDashBoardInfo } from './dashboard.service';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const data = await fetchDashBoardInfo(req?.user!.id);
    return res.status(200).json({
      message: 'Dashboard info fetched successfully',
      data,
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
