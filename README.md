# byteableai_mvp

Car Dealership CRM + Analytics Dashboard
Project Overview

This project is a Car Dealership CRM MVP built as part of the Byteable AI engineering assignment. The application demonstrates how a modern Customer Relationship Management system can help sales teams manage leads, track deals through a pipeline, monitor activities, and generate intelligent follow-up messages using an AI-driven workflow.

The goal of this project was to build a functional CRM system that includes core CRM capabilities, analytics dashboards, behavioral event tracking, and an agentic automation workflow. The application was developed using the Byteable ecosystem for rapid prototyping and later refined in a local development environment using VS Code.

The CRM allows sales representatives to manage customer contacts, move deals through the dealership sales pipeline, track tasks and follow-ups, and automatically generate contextual follow-up messages based on the stage of the deal.

Tech Stack

Frontend
React
TypeScript
Tailwind CSS

State Management
Zustand

Development Tools
Vite
VS Code
Byteable AI Web IDE
Byteable AI VS Code Extension

Libraries Used
Lucide React Icons
Date-fns
Canvas Confetti (for deal success animation)

Byteable AI Workflow

The development process began with the Byteable Web platform, which was used to rapidly prototype the initial UI and project structure. Byteable AI made it possible to quickly scaffold the application and experiment with different interface layouts without manually configuring the project.

The repository was connected to GitHub using a Personal Access Token (PAT), which allowed the project to be synced directly from the Byteable interface.

After generating the prototype, the development workflow transitioned to VS Code using the Byteable AI extension. This environment allowed for more structured development, implementation of the CRM logic, and organization of the application architecture.

Byteable significantly accelerated the development process by enabling rapid iteration and reducing the time required to set up the initial project structure.

Application Features
Dashboard & Analytics

The dashboard provides a high-level overview of the CRM system and key dealership metrics. It displays information such as the number of new leads, deals won, tasks due, and the total value of the sales pipeline.

The dashboard also includes an activity feed that logs important events occurring within the system, such as contact creation, deal stage updates, and task creation. This helps users monitor system activity and track the progress of the sales pipeline in real time.

Contact Management

The contacts module allows sales representatives to manage customer leads and store important customer information. Each contact contains details such as the customer's name, contact information, company, and the vehicle they are interested in purchasing.

The interface also provides a search feature that allows users to quickly filter contacts by name or vehicle interest, enabling sales teams to efficiently manage and retrieve customer information.

Sales Pipeline (Deal Management)

The sales pipeline is implemented as a Kanban-style board representing the dealership sales workflow. Deals progress through several stages including:

Lead
Test Drive
Negotiation
Financing
Closed Won
Closed Lost

Sales representatives can drag and drop deals between these stages to update the status of each sale. When a deal moves to a new stage, the CRM updates the system state and records the activity in the event log.

When a deal is successfully closed, the system triggers a visual confirmation animation to indicate the successful completion of the sale.

Tasks and Follow-ups

The tasks module allows sales representatives to track follow-up activities and commitments related to deals and customer interactions. Tasks include details such as the task title, due date, and task type.

Users can mark tasks as completed, which updates the interface and helps ensure that important follow-ups such as confirming test drives or sending contracts are not missed during the sales process.

AI Follow-up Agent

One of the key features of this CRM system is the AI-powered follow-up agent. The agent analyzes the deal stage and customer information to generate personalized follow-up messages for sales representatives.

For example:

If a deal is in the Test Drive stage, the system generates a message asking the customer about their experience with the vehicle.

If the deal is in the Negotiation stage, the message references pricing discussions.

If the deal is in the Financing stage, the message references the financing application process.

This automation helps sales teams quickly generate professional customer communications without manually writing follow-up emails.

Event Tracking System

The application includes an event tracking system that records key actions performed within the CRM. Events such as contact creation, deal stage updates, and task creation are logged and displayed on the dashboard activity feed.

This feature provides transparency into system activity and allows sales managers to monitor how the CRM is being used by the team.

Project Architecture

The project follows a modular architecture to keep the codebase organized and maintainable.

src/components
Reusable UI components such as the sidebar and navigation elements.

src/pages
Main application views including Dashboard, Contacts, Deals, Tasks, and Notes.

src/store
Global state management using Zustand for contacts, deals, tasks, and activities.

src/services
Utility services such as event tracking and shared logic.

src/agents
Contains the AI follow-up agent logic.

src/types
TypeScript interfaces that define CRM data models.

src/data
Mock data used for initializing the CRM system.

This modular structure makes the application easier to extend and maintain as additional features are added.

Running the Project Locally

Clone the repository

git clone <repository-url>

Navigate to the project directory

cd lumina-car-crm

Install dependencies

npm install

Start the development server

npm run dev

The application will be available at:

http://localhost:5173

Future Improvements

While this project demonstrates a functional CRM MVP, several enhancements could be implemented in future versions.

Integration with real authentication such as Google OAuth
Email automation for sending generated AI follow-ups
Integration with external APIs for vehicle inventory
Real database integration instead of mock data
Advanced analytics and sales forecasting
Integration with real AI models such as OpenAI or LangChain

Conclusion

This project demonstrates how a CRM system can be rapidly developed using the Byteable AI ecosystem combined with modern frontend technologies. The application includes core CRM capabilities, analytics dashboards, workflow automation, and an AI-driven follow-up agent.

Byteable AI significantly accelerated the development workflow by enabling rapid UI prototyping, seamless GitHub integration, and efficient iteration during the development process.