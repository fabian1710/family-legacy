import { Router } from 'express';
import * as FamilyController from '../controllers/family.controller';

const router = Router();

router.get('/', FamilyController.getMembers);
router.get('/:id', FamilyController.getMemberById);
router.post('/', FamilyController.createMember);
router.put('/:id', FamilyController.updateMember);
router.delete('/:id', FamilyController.deleteMember);

export default router;
