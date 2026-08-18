import {
  MonitorSmartphone,
  Atom,
  FileCode2,
  FileCode,
  Paintbrush,
  Server,
  Hexagon,
  Route,
  Plug,
  Database,
  Leaf,
  Sparkles,
  Bot,
  Search,
  GitBranch,
  Send,
  LayoutDashboard,
  Wrench,
  HelpCircle,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

// Named imports (rather than `import * as Icons`) so unused lucide icons
// get tree-shaken out of the production bundle.
// Add a new entry here whenever a data file (skills.js, services.js, ...)
// references a new icon name.
const ICON_MAP = {
  MonitorSmartphone,
  Atom,
  FileCode2,
  FileCode,
  Paintbrush,
  Server,
  Hexagon,
  Route,
  Plug,
  Database,
  Leaf,
  Sparkles,
  Bot,
  Search,
  GitBranch,
  Send,
  LayoutDashboard,
  Wrench,
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
};

// Renders an icon by name, so data files can stay plain
// strings/objects instead of importing React components directly.
export function Icon({ name, size = 20, ...rest }) {
  const IconComponent = ICON_MAP[name] || HelpCircle;
  return <IconComponent size={size} aria-hidden="true" {...rest} />;
}

export default Icon;
