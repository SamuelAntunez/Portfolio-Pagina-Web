import { Component } from '@angular/core';
import { stackName, type Stack } from '../../data/stack.data';

interface CategoryGroup {
  category: Stack['category'];
  label: string;
  icon: string;
  items: Stack[];
}

@Component({
  selector: 'app-stack-grid',
  standalone: true,
  imports: [],
  templateUrl: './stack-grid.html',
})
export class StackGrid {
  protected readonly categories: CategoryGroup[] = buildCategories();
}

function buildCategories(): CategoryGroup[] {
  const groups: CategoryGroup[] = [
    { category: 'language',  label: 'Lenguajes',         icon: 'code',     items: [] },
    { category: 'frontend',  label: 'Frontend',           icon: 'monitor',  items: [] },
    { category: 'backend',   label: 'Backend',            icon: 'server',   items: [] },
    { category: 'database',  label: 'Bases de Datos',     icon: 'database', items: [] },
    { category: 'infra',     label: 'Infraestructura',    icon: 'box',      items: [] },
  ];

  for (const item of stackName) {
    const group = groups.find((g) => g.category === item.category);
    if (group) group.items.push(item);
  }

  return groups;
}
