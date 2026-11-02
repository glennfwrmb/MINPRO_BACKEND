
import { Router } from 'express';
import { OrganizerDashboardController } from './organizer-dashboard.controller';
import { authenticate, authorize } from '../../middleware/auths.middleware';

export const OrganizerDashboardRoute = Router();

// FEATURE 2 - NOMOR 3: Dashboard Overview EO
OrganizerDashboardRoute.get(
  '/overview',
  authenticate,
  authorize(['EO']),
  OrganizerDashboardController.getDashboardOverview,
);

// FEATURE 2 - NOMOR 3: Statistics Visualization EO
OrganizerDashboardRoute.get(
  '/statistics',
  authenticate,
  authorize(['EO']),
  OrganizerDashboardController.getDashboardStatistics,
);


// FEATURE 2 - NOMOR 3: Organizer Events EO
OrganizerDashboardRoute.get(
  '/events',
  authenticate,
  authorize(['EO']),
  OrganizerDashboardController.getOrganizerEvents,
);


// FEATURE 2 - NOMOR 3: Organizer Transactions EO
OrganizerDashboardRoute.get(
  '/transactions',
  authenticate,
  authorize(['EO']),
  OrganizerDashboardController.getOrganizerTransactions,
);


