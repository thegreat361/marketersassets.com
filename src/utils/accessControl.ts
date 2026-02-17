export type PlanType = 'App Builder' | 'Video Creator' | 'Professional' | 'Empire' | 'Agency';

export type ModuleCategory = 'Intelligence' | 'Fabrication' | 'Distribution' | 'Fortress' | 'White-Label';

export interface PlanPermissions {
  modules: ModuleCategory[];
  maxExportsPerMonth: number;
  prioritySupport: boolean;
  batchProcessing: boolean;
  collaborativeWorkspaces: boolean;
}

export const getPlanPermissions = (plan: PlanType): PlanPermissions => {
  const permissions: Record<PlanType, PlanPermissions> = {
    'App Builder': {
      modules: ['Intelligence'],
      maxExportsPerMonth: 3,
      prioritySupport: false,
      batchProcessing: true,
      collaborativeWorkspaces: false
    },
    'Video Creator': {
      modules: ['Fabrication'],
      maxExportsPerMonth: 5,
      prioritySupport: false,
      batchProcessing: true,
      collaborativeWorkspaces: false
    },
    'Professional': {
      modules: ['Intelligence', 'Fabrication', 'Distribution'],
      maxExportsPerMonth: 10,
      prioritySupport: true,
      batchProcessing: true,
      collaborativeWorkspaces: true
    },
    'Empire': {
      modules: ['Intelligence', 'Fabrication', 'Distribution', 'Fortress'],
      maxExportsPerMonth: 50,
      prioritySupport: true,
      batchProcessing: true,
      collaborativeWorkspaces: true
    },
    'Agency': {
      modules: ['Intelligence', 'Fabrication', 'Distribution', 'Fortress', 'White-Label'],
      maxExportsPerMonth: -1,
      prioritySupport: true,
      batchProcessing: true,
      collaborativeWorkspaces: true
    }
  };

  return permissions[plan];
};

export const hasModuleAccess = (userPlan: PlanType, requiredModule: ModuleCategory): boolean => {
  const permissions = getPlanPermissions(userPlan);
  return permissions.modules.includes(requiredModule);
};

export const canExport = (userPlan: PlanType, currentExports: number): boolean => {
  const permissions = getPlanPermissions(userPlan);
  if (permissions.maxExportsPerMonth === -1) return true;
  return currentExports < permissions.maxExportsPerMonth;
};
