export interface NavItem {
  path: string;
  label: string;
  icon: string;
  section?: string;
}

export const navigationItems: NavItem[] = [
  { path: '/', label: 'Home', icon: '🏠', section: 'main' },
  { path: '/arrays', label: 'Arrays & Lists', icon: '📊', section: 'data-structures' },
  { path: '/linked-lists', label: 'Linked Lists', icon: '🔗', section: 'data-structures' },
  { path: '/stacks-queues', label: 'Stacks & Queues', icon: '📚', section: 'data-structures' },
  { path: '/hash-tables', label: 'Hash Tables', icon: '🗂️', section: 'data-structures' },
  { path: '/trees', label: 'Trees & Binary Trees', icon: '🌳', section: 'data-structures' },
  { path: '/graphs', label: 'Graphs', icon: '🕸️', section: 'data-structures' },
  { path: '/sorting', label: 'Sorting Algorithms', icon: '🔄', section: 'algorithms' },
  { path: '/searching', label: 'Searching Algorithms', icon: '🔍', section: 'algorithms' },
  { path: '/dynamic-programming', label: 'Dynamic Programming', icon: '⚡', section: 'algorithms' },
  { path: '/greedy', label: 'Greedy Algorithms', icon: '💰', section: 'algorithms' },
  { path: '/backtracking', label: 'Backtracking', icon: '🔙', section: 'algorithms' },
  { path: '/rb-trees', label: 'Red-Black Trees', icon: '🔴', section: 'clrs' },
  { path: '/b-trees', label: 'B-Trees', icon: '🌲', section: 'clrs' },
  { path: '/heaps-priority', label: 'Heaps & Priority Queues', icon: '🛗', section: 'clrs' },
  { path: '/mst', label: 'Minimum Spanning Trees', icon: '🕸️', section: 'clrs' },
  { path: '/shortest-paths', label: 'Shortest Paths', icon: '🛣️', section: 'clrs' },
  { path: '/string-matching', label: 'String Matching', icon: '🔎', section: 'clrs' },
  { path: '/max-flow', label: 'Max Flow', icon: '🌊', section: 'clrs' },
];

export const getSectionTitle = (section: string): string => {
  const titles: Record<string, string> = {
    'main': 'Main',
    'data-structures': 'Data Structures',
    'algorithms': 'Algorithms',
    'clrs': 'CLRS Algorithms',
  };
  return titles[section] || section;
};


