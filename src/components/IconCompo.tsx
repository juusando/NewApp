import React from 'react';

// Dynamic import of all SVG files in the icons directory using Vite's import.meta.glob
const iconModules = import.meta.glob('../assets/icons/*.svg', {
  query: '?react',
  import: 'default',
  eager: true,
}) as Record<string, React.FC<React.SVGProps<SVGSVGElement>>>;

// Transform the glob object into the iconComponents map
// Keys will be the filename without extension (e.g. "about_b")
const iconComponents: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = Object.keys(
  iconModules
).reduce(
  (acc, path) => {
    // Extract filename without extension from path
    // Example: "../assets/icons/about_b.svg" -> "about_b"
    const fileName = path.split('/').pop()?.replace('.svg', '') || '';
    if (fileName) {
      acc[fileName] = iconModules[path];
    }
    return acc;
  },
  {} as Record<string, React.FC<React.SVGProps<SVGSVGElement>>>
);

interface SvgIcnProps extends React.SVGProps<SVGSVGElement> {
  Name: string;
}

const SvgIcn: React.FC<SvgIcnProps> = ({ Name, ...props }) => {
  const SelectedIcon = iconComponents[Name];
  if (!SelectedIcon) {
    console.warn(`Icon "${Name}" not found`);
    return null;
  }

  return <SelectedIcon {...props} />;
};

export default SvgIcn;
