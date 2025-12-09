# Portfolio Documentation

This document provides instructions on how to manage and update the content of the portfolio.

## 🖼️ How to Add Images

The project uses a structured approach for managing images in the `public/assets/images` directory.

1.  **Prepare your image**:
    *   Ensure the image is high quality but optimized (e.g., using TinyPNG).
    *   Recommended formats: `.png`, `.jpg`, `.webp`, or `.svg`.

2.  **Add to the folder**:
    *   Place your image in `public/assets/images/`.
    *   For company logos (like in Socials), use `public/assets/images/companies/`.
    *   For project screenshots, you can create a new folder under `projects` if preferred, or keep them in the root images folder.

3.  **Usage in Code**:
    *   In Next.js, references to the `public` folder start from the root `/`.
    *   Example: If your image is at `public/assets/images/my-image.png`, the path in code is `/assets/images/my-image.png`.

## 🚀 How to Add New Projects

Projects are managed via a data file, making it easy to add new ones without touching the component code.

1.  **Open the projects data file**:
    *   Navigate to `src/data/projects.ts` (or similar file where project data is stored - *check your specific file structure if different*).

2.  **Add a new object**:
    *   Add a new object to the `projectsData` array.
    *   Follow this structure:

```typescript
{
  id: "unique-id", // formatted-like-this
  title: "Project Title",
  image: "/assets/images/your-project-image.png", // Path to your image
  category: "Web Development", // or Mobile App, etc.
  description: "A brief description of the project.",
  demoUrl: "https://your-demo-link.com",
  githubUrl: "https://github.com/your/repo",
  stacks: ["React", "Next.js", "Tailwind"] // List of technologies used
}
```

3.  **Save**:
    *   Save the file. The portfolio usually updates automatically to include the new project card.

## 🔗 How to Add Social Links

Social links are defined in `src/data/socials.ts`.

1.  **Open** `src/data/socials.ts`.
2.  **Add a new object** to the `socialLinks` array:

```typescript
// For React Icons
{
  name: 'Platform Name',
  url: 'https://platform.com/user',
  icon: FaSomeIcon, // Import this from react-icons
}

// For Custom Image Icons (e.g. Kwork)
{
  name: 'Kwork',
  url: 'https://kwork.com/user/username',
  icon: '/assets/images/companies/kwork.png', // Path to image
  class: 'kwork' // Optional class for specific styling
}
```

3.  **Styling**:
    *   If adding a new platform, you may need to update `src/components/Socials.tsx` to add a specific brand color in the `getBrandStyles` function.
