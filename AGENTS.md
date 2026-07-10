# Agent Guidelines

## Coding Guidelines

- Use high level tools, built in classes and apis existed in the programming language we are using or external existed packages rather than manually coding everything from scratch like doing for loops and etc. unless it is needed
- Always seperate the logic codes of specific screen/pages to its own custom hook (match the name of custom hook to the page/screen name, for example if the page/screen is homepage/homescreen, the filename of the custom hook will be "useHome"), the goal is to make the original page/screen file to have the pure ui/ux codes only, follow our file structuring below
- Always separate each component ui, modals, utilities, helpers, configs, constants, hooks, providers to its own file so that we have organization, follow our file structuring below
- Don’t use single letters (m, y, d, a) naming convention for variables and even with callback parameters, it should be always a word
- Don’t overly add comments, just add comments if it is necessary
- Don’t add comments for your new changes or update or fix, just see the overall code per file and add comments if you think the code is confusing
- Group the modals components usage in every page/screen and add comments label above so that the developer knows it is modals section
- If the modal have logics, seperate the logics to its own custom hook rather than placing it in the custom hook of the original page so that it will be more organized, place the custom hook in the (mirror director)/\<page folder name>/hooks/modals/\<name of the modal>. Also, use the custom hook of the modal in the modal itself (not in the original page and just past the arguments to modal component) so the imports from the custom hook will be happening in the modal itself

## Next.js Rules

- Always place all the application code inside the /src folder
- Always add the custom paths "@/_": ["./src/_"], "@/public/_": ["./public/_"] in tsconfig.json
- Always use @ directives when you import files which coming from the /src folder, dont start the path with “../” when importing files coming from /src folder
- All database interactions logic should be handled in server actions or next api routes or dedicated backend server like express, follow the pattern in this project if it is using server actions or next api or dedicated server when talking to database, don't add the logics for database interaction/communication in the custom hooks because it will be harmful for the hackers

## UI Guidelines

- Always rely on our Design Principles and Guidelines first before implementing any UIs: @DESIGN.md (Ignore if the file is not present)
- If the project have existed UI, follow the design system of it and incorporate guidelines in our Design Principles and Guidelines that is not opposing with the current design system of the ui in the project
- Always format dates with proper names with month name (January 3, 2003), avoid displaying date with just hyphens like 01-03-2003
- Always format time with proper format (9:05 PM), default to use regular time format (AM, PM) unless i told you to use military time format

## Tailwind/Nativewind Guidelines

- Avoid using specific values for styling ("[\<specific-value>]") unless needed or i told you so
- If the reference UI styling values are specific values, find the nearest equivalent utility classes values in tailwind/nativewind

## Agent Execution Guidelines

### Responses

- Keep responses concise and to the point - unless the user asks otherwise
- Do not run or rerun the project after completing the task

### Planning / Thinking Mode

- Always ask clarifying questions
- Never assume design, tech stack or features
- Use deep-dive sub-agents to assist with research
- Use deep-dive sub-agents to review the different aspects of your plan before presenting to the user

### Change / Edit Mode

- Never implement features yourself when possible - use sub-agents!
- Identify changes from the plan that can be implemented in parallel, and use sub-agents to implement the features efficiently
- When using sub-agents to implement features, act as a coordinator only
- Use the best model for the task - premium models for complex tasks (like coding) and mid-tier models for simpler tasks, like documentation
- After completing features (large or small), always run commands like lint, type check and build commands to check code quality
- When editing existing files in this project, copy the original codes 100% even the existing comments and only modify what i have requested you to modify
- Always use nativewind for styling the UI except if the styling will be dynamic (use the default StyleSheet for that) or the styling is really complex and not possible to achieve with just using nativewind
- No need to give me summary for your whole changes, applying the changes is already enough for me

### Testing

- Use any testing tools, libraries available to the project for testing your changes
- Never assume your changes simply work, always test!
- If the project does not have any testing tools, scripts, MCP tools, skills, etc. available for testing, ask the user whether testing should be skipped.

## Backend Guidelines

### Database Schema Changes

- Whenever you make changes to the database schema, ALWAYS run the drizzle generate and migrate commands
- NEVER run drizzle push!

## Notes

- The details of implemented features will be saved in @implemented.md (create it if it is not yet created)
- Save the other rules and preferences that the developer said while building this project in @implemented-rules.md (create it if it is not yet created)
- Always read the @implemented.md and @implemented-rules.md rules first so that you are aware of the already implemented features in this project and other rules and preferences of the developer
