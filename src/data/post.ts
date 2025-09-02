// src/data/posts.ts

import type { Post } from "../types/types";

export const posts: Post[] = [
  {
    id: "1",
    title: "Understanding React and TypeScript",
    author: "Ashwini Mangar",
    date: "July 7, 2025",
    tags: ["ReactJS", "TypeScript"],
    excerpt:
      "Get started with React and TypeScript by learning the fundamentals and project structure...",
    images: "/blogs/blog01.jpg",
    content: `TypeScript offers type safety and helps catch bugs early. It adds optional static typing to JavaScript, improving developer productivity and code maintainability.\n\n### Benefits\n- Strong typing\n- Better tooling\n- Easier refactoring\n\n### Use Cases\nUse TypeScript in large-scale projects, React apps, and when multiple developers are involved.`,
  },
  {
    id: "2",
    title: "Mastering Spring Boot Microservices",
    author: "Ashwini Mangar",
    date: "July 6, 2025",
    tags: ["Java", "Spring Boot", "Microservices"],
    excerpt:
      "Build scalable Java applications with Spring Boot and Microservices architecture...",
    images: "/blogs/blog02.jpg",
    content: `This post dives deep into building microservices using Spring Boot. You'll learn about RESTful APIs, service discovery, configuration, and resilience with real-world examples.`,
  },
];
