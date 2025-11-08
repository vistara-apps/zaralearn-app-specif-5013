export const mockUser = {
  fid: 12345,
  walletAddress: "0x1234...5678",
  zaraBalance: 0, // Will be set to 10 on wallet connection
  totalEarned: 0,
  totalSpent: 0,
  reputationScore: 3,
  joinedAt: "2024-01-15T10:00:00Z",
  learningStreak: 5,
  enrolledCourses: [],
  completedLessons: []
};

export const mockCourses = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    description: "Learn the basics of JavaScript programming from variables to functions",
    creatorFid: 67890,
    priceInZara: 8,
    difficulty: "beginner",
    totalLessons: 5,
    averageRating: 4.8,
    totalEnrollments: 234,
    status: "published",
    createdAt: "2024-01-10T10:00:00Z",
    lessons: [
      {
        id: 101,
        courseId: 1,
        title: "Variables and Data Types",
        contentType: "video",
        contentUrl: "/lesson/101",
        earnableZara: 2,
        estimatedMinutes: 15,
        sequence: 1
      },
      {
        id: 102,
        courseId: 1,
        title: "Functions and Scope",
        contentType: "interactive",
        contentUrl: "/lesson/102",
        earnableZara: 3,
        estimatedMinutes: 20,
        sequence: 2
      }
    ]
  },
  {
    id: 2,
    title: "React Hooks Mastery",
    description: "Master React Hooks with practical examples and real-world projects",
    creatorFid: 54321,
    priceInZara: 15,
    difficulty: "intermediate",
    totalLessons: 8,
    averageRating: 4.9,
    totalEnrollments: 156,
    status: "published",
    createdAt: "2024-01-12T14:30:00Z",
    lessons: [
      {
        id: 201,
        courseId: 2,
        title: "useState and useEffect",
        contentType: "video",
        contentUrl: "/lesson/201",
        earnableZara: 3,
        estimatedMinutes: 25,
        sequence: 1
      }
    ]
  },
  {
    id: 3,
    title: "Python for Data Science",
    description: "Learn Python programming specifically for data analysis and machine learning",
    creatorFid: 98765,
    priceInZara: 12,
    difficulty: "beginner",
    totalLessons: 6,
    averageRating: 4.7,
    totalEnrollments: 189,
    status: "published",
    createdAt: "2024-01-08T09:15:00Z",
    lessons: [
      {
        id: 301,
        courseId: 3,
        title: "Python Basics for Data",
        contentType: "text",
        contentUrl: "/lesson/301",
        earnableZara: 2,
        estimatedMinutes: 18,
        sequence: 1
      }
    ]
  },
  {
    id: 4,
    title: "Advanced TypeScript",
    description: "Deep dive into TypeScript's advanced features and patterns",
    creatorFid: 11111,
    priceInZara: 20,
    difficulty: "advanced",
    totalLessons: 10,
    averageRating: 4.6,
    totalEnrollments: 87,
    status: "published",
    createdAt: "2024-01-05T16:45:00Z",
    lessons: [
      {
        id: 401,
        courseId: 4,
        title: "Generic Types and Constraints",
        contentType: "video",
        contentUrl: "/lesson/401",
        earnableZara: 4,
        estimatedMinutes: 30,
        sequence: 1
      }
    ]
  },
  {
    id: 5,
    title: "Web3 Development Basics",
    description: "Introduction to blockchain development and smart contracts",
    creatorFid: 22222,
    priceInZara: 25,
    difficulty: "intermediate",
    totalLessons: 7,
    averageRating: 4.5,
    totalEnrollments: 92,
    status: "published",
    createdAt: "2024-01-03T11:20:00Z",
    lessons: [
      {
        id: 501,
        courseId: 5,
        title: "Blockchain Fundamentals",
        contentType: "video",
        contentUrl: "/lesson/501",
        earnableZara: 5,
        estimatedMinutes: 35,
        sequence: 1
      }
    ]
  },
  {
    id: 6,
    title: "UI/UX Design Principles",
    description: "Learn the fundamentals of user interface and user experience design",
    creatorFid: 33333,
    priceInZara: 10,
    difficulty: "beginner",
    totalLessons: 4,
    averageRating: 4.8,
    totalEnrollments: 203,
    status: "published",
    createdAt: "2024-01-01T08:00:00Z",
    lessons: [
      {
        id: 601,
        courseId: 6,
        title: "Design Thinking Process",
        contentType: "interactive",
        contentUrl: "/lesson/601",
        earnableZara: 3,
        estimatedMinutes: 22,
        sequence: 1
      }
    ]
  }
];

export const mockFeedItems = [
  {
    id: 1,
    type: "achievement",
    user: "Alice",
    course: "JavaScript Fundamentals",
    zaraEarned: 8,
    timeAgo: "2 hours ago",
    likes: 12,
    comments: 3
  },
  {
    id: 2,
    type: "helpRequest",
    user: "Bob",
    lesson: "React Hooks - useState",
    question: "I'm having trouble understanding when to use useState vs useRef. Can someone explain the difference?",
    bountyZara: 3,
    timeAgo: "4 hours ago",
    likes: 5,
    comments: 8
  },
  {
    id: 3,
    type: "newCourse",
    creator: "Charlie",
    course: "Advanced CSS Grid",
    price: 15,
    timeAgo: "1 day ago",
    likes: 24,
    comments: 7
  },
  {
    id: 4,
    type: "achievement",
    user: "Diana",
    course: "Python for Data Science",
    zaraEarned: 12,
    timeAgo: "1 day ago",
    likes: 18,
    comments: 5
  },
  {
    id: 5,
    type: "helpRequest",
    user: "Eve",
    lesson: "TypeScript Generics",
    question: "How do I create a generic function that works with multiple types but maintains type safety?",
    bountyZara: 5,
    timeAgo: "2 days ago",
    likes: 8,
    comments: 12
  }
];