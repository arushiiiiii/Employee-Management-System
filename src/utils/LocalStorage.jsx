localStorage.clear()

const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",

    taskCount: {
      active: 1,
      newTask: 2,
      completed: 3,
      failed: 1
    },

    tasks: [
      {
        title: "Fix login bug",
        description: "Resolve issue with login authentication",
        date: "2026-04-20",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update UI",
        description: "Improve dashboard UI design",
        date: "2026-04-18",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Write API docs",
        description: "Document all backend APIs",
        date: "2026-04-15",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 2,
    firstName: "Diya",
    email: "employee2@example.com",
    password: "123",

    taskCount: {
      active: 2,
      newTask: 1,
      completed: 4,
      failed: 1
    },

    tasks: [
      {
        title: "Create signup page",
        description: "Build responsive signup form",
        date: "2026-04-21",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix navbar",
        description: "Resolve mobile responsiveness issues",
        date: "2026-04-19",
        category: "UI",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Database schema",
        description: "Design initial DB schema",
        date: "2026-04-17",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Test APIs",
        description: "Perform API testing using Postman",
        date: "2026-04-22",
        category: "Testing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 3,
    firstName: "Kabir",
    email: "employee3@example.com",
    password: "123",

    taskCount: {
      active: 0,
      newTask: 1,
      completed: 2,
      failed: 3
    },

    tasks: [
      {
        title: "Deploy app",
        description: "Deploy project on Netlify",
        date: "2026-04-23",
        category: "DevOps",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix CSS issues",
        description: "Resolve alignment problems",
        date: "2026-04-19",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Write unit tests",
        description: "Add Jest test cases",
        date: "2026-04-16",
        category: "Testing",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 4,
    firstName: "Ananya",
    email: "employee4@example.com",
    password: "123",

    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        title: "Optimize images",
        description: "Compress images for faster loading",
        date: "2026-04-20",
        category: "Performance",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "SEO improvements",
        description: "Improve SEO tags",
        date: "2026-04-18",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix bugs",
        description: "Resolve reported issues",
        date: "2026-04-17",
        category: "Debugging",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Add animations",
        description: "Enhance UI with animations",
        date: "2026-04-22",
        category: "UI",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 5,
    firstName: "Rohan",
    email: "employee5@example.com",
    password: "123",

    taskCount: {
      active: 1,
      newTask: 2,
      completed: 5,
      failed: 2
    },

    tasks: [
      {
        title: "Research tools",
        description: "Explore new frontend tools",
        date: "2026-04-21",
        category: "Research",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix API errors",
        description: "Handle error responses",
        date: "2026-04-19",
        category: "Backend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Refactor code",
        description: "Improve code structure",
        date: "2026-04-16",
        category: "Development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin = [
  {
    id: 101,
    firstName: "Raj",
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage = ()=>{
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees, admin}
}