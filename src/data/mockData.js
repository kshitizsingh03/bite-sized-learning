export const USERS = [
  {
    id: 'u1',
    name: 'Sarah Chen',
    handle: '@sarahcodes',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Senior Frontend Dev | React & UI/UX',
    followers: '12.5k'
  },
  {
    id: 'u2',
    name: 'David Miller',
    handle: '@finance_dave',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    bio: 'Investment Banker turned Educator',
    followers: '45k'
  },
  {
    id: 'u3',
    name: 'Elena Rodriguez',
    handle: '@design_elena',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
    bio: 'Product Designer @ TechFlow',
    followers: '8.2k'
  }
];

export const COURSES = [
  {
    id: 'c1',
    title: 'React Performance Masterclass',
    creatorId: 'u1',
    totalModules: 5,
    level: 'Advanced',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: 'c2',
    title: 'Personal Finance 101',
    creatorId: 'u2',
    totalModules: 8,
    level: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&auto=format&fit=crop&q=60'
  }
];

export const REELS = [
  {
    id: 'r5',
    courseId: null,
    creatorId: 'u1',
    title: 'My Instagram Reel',
    videoUrl: '/videos/my_reel.mp4',
    description: 'Check out this cool video I found on Instagram!',
    likes: 0,
    comments: 0,
    tags: ['Instagram', 'New']
  },
  {
    id: 'r1',
    courseId: 'c1',
    creatorId: 'u1',
    title: 'UseMemo vs UseCallback',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-308-large.mp4',
    description: 'Stop re-rendering your components! Here is when to actually use memoization.',
    likes: 1240,
    comments: 45,
    tags: ['React', 'Performance', 'JavaScript']
  },
  {
    id: 'r2',
    courseId: 'c1',
    creatorId: 'u1',
    title: 'Virtualization for Long Lists',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-typing-on-smartphone-close-up-1565-large.mp4',
    description: 'Rendering 10k items? You need virtualization. Lets build it.',
    likes: 890,
    comments: 23,
    tags: ['React', 'Frontend']
  },
  {
    id: 'r3',
    courseId: 'c2',
    creatorId: 'u2',
    title: 'The 50/30/20 Rule',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-us-dollar-bills-2139-large.mp4',
    description: 'Budgeting doesnt have to be hard. Follow this simple rule.',
    likes: 5600,
    comments: 120,
    tags: ['Finance', 'Budgeting']
  },
  {
    id: 'r4',
    courseId: null,
    creatorId: 'u3',
    title: 'Color Theory Basics',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-ink-swirling-in-water-196-large.mp4',
    description: 'Why do some colors look good together? It is science.',
    likes: 3400,
    comments: 89,
    tags: ['Design', 'Art']
  }
];
