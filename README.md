# WEATHERWISE

WEATHERWISE is a web application developed by Alejandro, Efekan, and Erida for the Weather Case of Hackathon 2026 organized by Sivas University.

The main goal of this project is to improve the way users interact with weather information. Instead of only showing raw data such as temperature, humidity, or wind speed, WEATHERWISE transforms weather data into clear and actionable recommendations that help users make better daily decisions.

For example, instead of simply displaying numbers, the system helps answer practical questions such as:

- Should I take an umbrella?
- What should I wear today?
- Is it a good time for outdoor activities?
- Should I avoid traveling later in the day?

The purpose is to create a faster, simpler, and more useful weather experience.


# Project Overview

The application was fully developed using Node.js, with Express.js handling the backend logic and EJS managing dynamic rendering for the frontend.

The backend is responsible for:

- receiving user requests
- processing city searches
- calling the external weather API
- receiving and handling JSON weather data
- preparing the data for frontend rendering
- supporting the recommendation system and AI integration

This architecture allows the application to remain lightweight, scalable, and capable of handling multiple requests efficiently.


# Weather Data Integration

WEATHERWISE uses an open-source weather API (Open-Meteo) to retrieve accurate and real-time weather information.

The API provides:

- current weather conditions
- hourly forecast
- 7-day forecast
- humidity
- wind speed
- UV index
- precipitation probability
- temperature and apparent temperature
- weather conditions and weather codes

All API communication is handled entirely by the backend. The frontend only receives processed and relevant information for display.

This ensures cleaner architecture and better control of the data flow.


# AI and Recommendation System

One of the most important parts of WEATHERWISE is the intelligent recommendation system.

The project uses a self-trained AI model based on the datasets provided by the hackathon organizers. These datasets serve as the foundation for training the model and improving decision-making accuracy.

The model is designed to generate recommendations such as:

- clothing suggestions
- umbrella recommendations
- outdoor activity suitability
- weather-based daily decisions

The goal is not only to display weather data, but to transform that data into useful and understandable decisions for the user.

This creates a better experience compared to traditional weather applications.


# System Deployment

The project is deployed and managed using tmux sessions on a Linux environment.

This allows multiple services to run independently in the background, including:

- the Node.js web application
- the Python AI process that handles the recommendation logic

This setup improves stability, debugging, and server management.


# Running Sessions

# Web Application

The main application runs inside the tmux session called:

$ tmux attach -t app

This allows developers to bring the application to the foreground for monitoring, debugging, stopping, or restarting the server.

# AI Model Process

The AI recommendation engine runs inside the tmux session called:

$ tmux attach -t pythonBrain

# Project Philosophy

Most weather applications show weather data.

WEATHERWISE focuses on helping users understand what they should do with that information.

The system is designed to be:

- fast
- clear
- accurate
- practical
- easy to use without instructions

The objective is simple:

We do not only show the weather — we help users make decisions.

Final Note

The entire project is structured to be as clear, maintainable, and scalable as possible.

Both the backend logic and the AI system are separated and organized for easier development, testing, and future improvements.

WEATHERWISE is not just a weather dashboard, but a decision-support system built to improve daily life through intelligent weather interpretation.