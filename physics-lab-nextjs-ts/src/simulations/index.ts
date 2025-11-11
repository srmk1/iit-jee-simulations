import LimitingFrictionLab from './Laws of Motion/friction/InclineLab';
import ProjectileCanvas from './Laws of Motion/projectile/ProjectileCanvas';

export type SimulationItem = {
  id: string;
  title: string;
  category: string;
  component: React.ComponentType;
};

export const SimulationList: SimulationItem[] = [
  { id: 'friction-incline', title: 'Limiting Friction — Interactive Lab', category: 'Laws of Motion', component: LimitingFrictionLab },
  { id: 'projectile-canvas', title: 'Projectile Motion — Canvas Animation', category: 'Kinematics', component: ProjectileCanvas },
];
