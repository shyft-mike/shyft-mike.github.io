import {
  BriefcaseBusiness,
  Gamepad2,
  Layers3,
  LayoutDashboard,
  UserRound,
  Wrench,
} from 'lucide-react';

export const navigation = [
  { id: 'home', label: 'Home', Icon: LayoutDashboard },
  { id: 'work', label: 'Selected work', Icon: Layers3 },
  { id: 'experience', label: 'Experience', Icon: BriefcaseBusiness },
  { id: 'skills', label: 'Toolbox', Icon: Wrench },
  { id: 'lab', label: 'Side projects', Icon: Gamepad2 },
  { id: 'about', label: 'About', Icon: UserRound },
] as const;

export type SectionId = (typeof navigation)[number]['id'];
