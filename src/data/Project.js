/*
 * All project content lives here.
 * Edit this file to update, add, or remove projects.
 */

export const projects = [
  {
    id: "yolov8-object-detection",
    number: "01",

    name: "Object Detection System using YOLOv8",

    tagline: "Real-time computer vision for images and live video",

    description:
      "Real-time Computer Vision application developed using YOLOv8 to detect and classify multiple objects from images and live video streams.",

    overview:
      "A Computer Vision application built with Python and YOLOv8 that detects and classifies multiple objects from uploaded images as well as live webcam video streams, presented through an interactive Streamlit interface.",

    problem:
      "Detecting and classifying multiple objects in images and live video requires a pipeline that handles frame capture, inference and visualisation together, with an interface that is usable without writing code.",

    solution:
      "An end-to-end detection pipeline using YOLOv8 for inference and OpenCV for image and video processing, wrapped in a Streamlit UI that supports both image upload and webcam detection, with testing across different scenarios.",

    technologies: [
      "Python",
      "YOLOv8",
      "OpenCV",
      "Streamlit",
      "Computer Vision",
    ],

    features: [
      "Real-time object detection",
      "Image upload",
      "Webcam detection",
      "Object classification",
      "OpenCV image and video processing",
      "Streamlit interface",
      "Model testing and optimization",
    ],

    responsibilities: [
      "Developed the object detection pipeline using Python and YOLOv8.",
      "Integrated OpenCV for image and live video processing.",
      "Built an interactive Streamlit interface.",
      "Implemented image upload and webcam detection.",
      "Tested the system across different scenarios.",
      "Evaluated detection speed, accuracy, and reliability.",
    ],

    github: "https://github.com/vrushalivpatil19",

    liveDemo: null,

    screenshots: [],
  },

  {
    id: "gemini-ai-chatbot",
    number: "02",

    name: "AI Chatbot using Google Gemini",

    tagline:
      "Context-aware Generative AI assistant with document understanding",

    description:
      "Generative AI chatbot developed using the Google Gemini LLM API to provide intelligent and context-aware responses.",

    overview:
      "A Generative AI chatbot built with Python and the Google Gemini API. It handles conversational queries, accepts document uploads, processes their content and generates insights, with LangChain managing the prompt flow.",

    problem:
      "General-purpose chat models answer without awareness of a user's own documents, and unstructured prompts lead to inconsistent, hard-to-reproduce responses.",

    solution:
      "A chatbot that combines the Google Gemini LLM API with document upload and processing, LangChain-based prompt flow and deliberate prompt engineering, validated against edge-case queries for response reliability.",

    technologies: [
      "Python",
      "Google Gemini API",
      "LangChain",
      "Prompt Engineering",
      "LLM",
      "Generative AI",
    ],

    features: [
      "Context-aware AI responses",
      "Document upload",
      "Document processing",
      "Insight generation",
      "Prompt engineering",
      "Conversational response handling",
      "LangChain integration",
    ],

    responsibilities: [
      "Developed the chatbot using Python and Google Gemini API.",
      "Implemented document upload and processing.",
      "Integrated LangChain for prompt flow.",
      "Applied prompt engineering techniques.",
      "Tested edge-case queries.",
      "Evaluated response reliability.",
    ],

    github: "https://github.com/vrushalivpatil19",

    liveDemo: null,

    screenshots: [],
  },
];