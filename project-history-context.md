# Project History Context for AI

Use this file when another AI needs context about projects James Ricarte has already worked on and how those projects can be represented in the portfolio.

Generated from local project folders on July 10, 2026:

- `/Users/jamesricarte/Documents/Projects/dev/palenque-mart`
- `/Users/jamesricarte/Documents/Projects/dev/booking-system-prototype-simplified`
- `/Users/jamesricarte/Documents/Projects/dev/abe-review-application`
- `/Users/jamesricarte/Documents/Projects/dev/web_system_and_technologies_prelim_system`
- Current portfolio reference: `/Users/jamesricarte/Documents/Projects/dev/portfolio-v2`

## Portfolio Information Pattern

The current portfolio displays projects using a card plus a case-study detail page.

Common card fields:

- Project name and a strong one-sentence title.
- Accent/category label such as "Mobile Marketplace + Admin Dashboard".
- Short description of the product, users, and core stack.
- Meta tags for technologies or project traits.
- Three small stats that summarize platform, backend, and domain scope.
- Initial mark/monogram and project detail URL.

Common detail page sections:

- Hero: project name, one-line value proposition, short product description, calls to explore case study, tech stack, and source code.
- Stats: usually three high-signal facts about platform, backend, and roles/workflow.
- Overview: problem, solution, and impact.
- App screens or interface snapshots.
- Key features.
- Tech stack.
- Challenges and implementation decisions.

When creating portfolio entries for these projects, use concrete implementation details from this file and avoid overstating unfinished features.

## Palenque Mart

Suggested portfolio name: Palenque Mart

Source folder: `/Users/jamesricarte/Documents/Projects/dev/palenque-mart`

Suggested category/accent: Multi-Role Mobile Marketplace + Realtime Delivery

Suggested one-line title:

Palenque Mart is a mobile wet-market marketplace connecting customers, local sellers, delivery partners, and platform administrators.

Suggested short description:

A multi-role mobile commerce application built with Expo, React Native, Express, and MySQL. It covers product discovery, cart and checkout, multi-seller orders, pre-orders, bargaining through chat, seller operations, delivery assignment and live location tracking, seller livestreams, reviews, notifications, and admin approval workflows.

Tech stack:

- Expo 54
- React Native 0.81
- React 19
- React Navigation
- NativeWind and Tailwind CSS
- Axios
- AsyncStorage
- React Native Maps and Expo Location
- Expo Camera, Image Picker, and Document Picker
- Express 5
- MySQL with `mysql2`
- JSON Web Tokens and bcryptjs
- WebSockets using `ws`
- Supabase Storage
- Multer
- Nodemailer
- Livepeer
- Native Android Java/Kotlin modules for RTMP camera streaming
- Janus Gateway and FFmpeg bridge code for livestream transport

Implemented user-facing features:

- Email and mobile-number account registration with verification flows, login, JWT-backed sessions, profile viewing, and profile updates.
- Customer marketplace with home data, category browsing, vendor listings, product search and suggestions, filters, product details, seller store pages, and product preparation options.
- Shopping cart with quantity changes, item removal, item counts, regular-price items, and accepted bargain offers.
- Address management with add, update, delete, recipient details, and delivery address selection.
- Checkout that groups items into separate orders per seller, applies vouchers, calculates seller-specific delivery fees, accepts delivery notes, and supports cash-on-delivery records.
- Order history and order details with status filtering, cancellation, status history, and delivery tracking views.
- Pre-order products with availability dates, deposit and remaining-balance records, quantity limits, and a dedicated pre-orders screen.
- Product and seller review submission for eligible completed orders, optional review media, verified-purchase records, and helpful/unhelpful voting.
- Customer-to-seller and order-related chat, including bargain offers, counteroffers, accepted offers, and rejected offers inside conversations.
- Notifications with individual and mark-all-as-read actions, plus realtime notification delivery through WebSockets.
- Seller application workflow with account type, business information, store profile, map-based address selection, document uploads, review submission, application status, rejected-document resubmission, and approval handling.
- Seller dashboard with store statistics, product creation/editing, inventory options, order management, order status updates, transactions, analytics, customer chat, delivery-partner chat, and store profile editing.
- Seller livestream setup, featured product selection, session controls, comments, viewer count, livestream history, and session summary screens.
- Delivery-partner application workflow with identity, license, vehicle, emergency-contact, and document information, followed by application review and status handling.
- Delivery-partner dashboard with online/offline status, available delivery requests, assignment acceptance/status updates, delivery details, history, statistics, profile editing, and seller/customer chat.
- Realtime delivery-partner location updates and customer/seller tracking through WebSockets and map-based mobile screens.
- Admin mobile dashboard for seller and delivery-partner application overviews, application details, document review, approval, rejection, and signed document access.

Backend/data notes:

- The Express API is organized into authentication, users, products, cart, addresses, orders, sellers, delivery partners, admin applications, chat, bargaining, notifications, reviews, and livestream routes.
- Core relational data is stored in MySQL. Supabase is configured with a service-role client for uploaded files such as application documents, product images, profile/store assets, and review media.
- Authentication uses signed JWTs, bcrypt password hashing, active-user checks, and role data loaded from MySQL.
- The WebSocket server tracks connected customers, sellers, and delivery partners. It pushes notifications, chat-related events, and live delivery locations to active trackers.
- Orders are transactionally grouped by seller and preserve product pricing, preparation options, bargain references, delivery details, voucher discounts, delivery fees, order type, and payment state.
- Livestream creation integrates with Livepeer and stores stream metadata, featured products, viewers, comments, and analytics. The mobile project also contains native Android RTMP camera-streaming code and an FFmpeg bridge for forwarding media.
- The database schema includes 34 tables covering users, seller and delivery-partner applications, products, carts, orders, pre-orders, delivery assignments, chats, bargains, notifications, reviews, livestreams, addresses, and vouchers.
- Main tables include `users`, `products`, `cart`, `orders`, `order_items`, `preorder_items`, `sellers`, `seller_applications`, `delivery_partners`, `delivery_assignments`, `conversations`, `messages`, `bargain_offers`, `notifications`, `product_reviews`, `seller_reviews`, `livestreams`, `livestream_products`, `user_addresses`, and `vouchers`.

Important completion notes:

- The inspected project is a React Native mobile application with an Express/MySQL backend. Admin functionality is implemented as mobile screens in the same Expo app; no separate Next.js admin application was present in this source folder.
- Supabase is used for storage in the inspected server, while the main relational database and authentication records are handled through MySQL and the Express API.
- The product-details screen contains a "Video playback coming soon" fallback. Do not claim complete product-video playback without later evidence.
- The database supports an `online_payment` value, but the inspected order creation and checkout flow primarily records cash on delivery. Do not claim an integrated online payment gateway without later evidence.

Good portfolio stats:

- Platform: Expo/React Native + Express
- Roles: Customer, seller, delivery partner, and admin
- Realtime systems: Chat, notifications, and delivery tracking with WebSockets

Portfolio problem/solution/impact framing:

- Problem: traditional wet-market commerce has separate, largely manual workflows for product discovery, seller coordination, price negotiation, fulfillment, and local delivery.
- Solution: build one role-based mobile marketplace that connects customers, sellers, delivery partners, and admins through shared product, order, messaging, approval, livestream, and tracking systems.
- Impact: demonstrates an end-to-end commerce architecture spanning multi-seller checkout, operational dashboards, application verification, realtime communication, delivery coordination, and local-market selling patterns such as bargaining and pre-orders.

Notable challenges:

- Coordinating four user roles with distinct navigation, permissions, application states, dashboards, and shared order data.
- Creating transactional multi-seller orders while preserving vouchers, delivery fees, stock changes, bargain pricing, and pre-order rules.
- Designing realtime WebSocket state for chat, notifications, delivery-partner availability, and location tracking across customers and sellers.
- Building seller and delivery-partner verification workflows with multi-file uploads, document-level review, rejection, resubmission, and admin approval.
- Integrating mobile livestream capture with native Android modules and Livepeer playback while associating products, viewers, comments, history, and analytics with each stream.
- Modeling a large relational schema that keeps commerce, delivery, reviews, bargaining, messaging, and livestream features connected without collapsing their separate lifecycles.

## Classroom Booking System

Suggested portfolio name: Classroom Booking System

Source folder: `/Users/jamesricarte/Documents/Projects/dev/booking-system-prototype-simplified`

Suggested category/accent: Classroom Scheduling + Room Occupancy System

Suggested one-line title:

Classroom Booking System helps professors reserve rooms, manage class schedules, and track occupancy in real time.

Suggested short description:

A classroom and room-occupancy management platform built with React, Vite, Express, MySQL, and WebSockets. It supports professor accounts, room booking, reservations, recurring class schedules, booking conflict checks, live occupancy updates, account recovery, profile management, admin views, and PDF occupancy reporting.

Tech stack:

- React 19
- Vite
- React Router
- Tailwind CSS
- Axios
- Express
- MySQL with `mysql2`
- WebSocket server using `ws`
- Node Cron
- Nodemailer
- Multer
- bcryptjs
- jsPDF and jspdf-autotable

Implemented user-facing features:

- Authentication flow with login, registration, protected dashboard routes, admin-protected routes, and account recovery.
- Email verification code flow for password reset using Nodemailer.
- Professor dashboard routes for bookings, room details, class schedules, and user profile.
- Room details workflow with current booking, reservation, booking detail popup, booking edit, cancellation, and end-now actions.
- Time-slot filtering and conflict handling for current bookings and reservations.
- My Class Schedule page for viewing schedules by day, adding schedules, editing schedules, and deleting schedules.
- Realtime booking refresh using WebSockets when room or occupancy data changes.
- User profile management with image upload, image deletion, profile information updates, password changes, and booking color preferences.
- Admin routes for all bookings, admin room details, occupancy history, and admin profile.
- Occupancy history page with search, date filtering, pagination, and PDF export.
- Server cron job that generates daily bookings from stored class schedules.

Backend/data notes:

- Express API is organized into user, room, booking, schedule, and miscellaneous routes.
- MySQL schema includes `bookings`, `class_schedules`, `classes`, `cron_log`, `occupancy_history`, `professors`, `rooms`, `subjects`, `timeslots`, and `users`.
- Bookings store room, professor, class, start/end time slots, optional subject, purpose, booking type, and date.
- Class schedules store recurring day-of-week schedules tied to professors, rooms, classes, subjects, and time slots.
- Occupancy history records booking usage with user, time-in, and time-out data.

Good portfolio stats:

- Full-stack web app: React + Express
- Database and realtime: MySQL + WebSockets
- Domain scope: bookings, reservations, schedules, occupancy reports

Portfolio problem/solution/impact framing:

- Problem: classroom availability and professor schedules are hard to coordinate manually, especially when rooms can be reserved, occupied, or released during the day.
- Solution: provide a web dashboard where professors can see room schedules, book or reserve time slots, manage recurring schedules, and update occupancy.
- Impact: reduces scheduling conflicts, makes room status visible faster, and gives admins searchable/exportable occupancy history.

Notable challenges:

- Preventing room and professor conflicts across immediate bookings, future reservations, and recurring class schedules.
- Keeping room views updated for multiple users through WebSocket broadcasts.
- Turning recurring class schedules into daily booking records through a cron workflow.
- Building exportable occupancy reports with date/search filtering.

## Review Center Application

Suggested portfolio name: ABE Review Application

Source folder: `/Users/jamesricarte/Documents/Projects/dev/abe-review-application`

Suggested category/accent: Review Center Platform + Question Bank

Suggested one-line title:

ABE Review Application gives review centers a role-based platform for managing reviewees and organized question banks.

Suggested short description:

A Next.js and Supabase review center application with role-based authentication, admin-invited reviewee accounts, protected admin/reviewee routes, and an admin question bank for organizing subjects, game types, difficulty levels, questions, and answer choices.

Tech stack:

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- Supabase Auth
- Supabase PostgreSQL
- Supabase SSR helpers
- Server Actions
- Row Level Security
- Heroicons
- Lucide React

Implemented user-facing features:

- Login flow that redirects admins to the admin question bank and reviewees to the reviewee dashboard based on token roles.
- Invite-based signup flow for reviewees.
- Request registration access flow when an invite link is invalid or expired.
- Auth provider and route protection utilities.
- Admin layout with header/navbar components.
- Reviewee layout and reviewee dashboard.
- Reviewee dashboard entry cards for Solo Mode, Battle Mode, and Quiz.
- Admin reviewees area that reuses dashboard user-management logic.
- Admin question bank page with subject area loading, search/filtering, subject intro card, subject area sections, success banner, add subject modal, and subject details modal.
- Question bank management for subject areas, subjects, question sets, questions, and answer options.
- Question list modal where individual question edit and delete actions live.
- Delete question confirmation modal and server action that removes options before deleting the question.

Important completion note:

- The reviewee dashboard has entry points for Solo Mode, Battle Mode, and Quiz.
- The inspected Solo Game and Battle Game pages are placeholders. Do not describe full gameplay as completed unless later files prove it was implemented.

Backend/data notes:

- Supabase clients are separated for browser, server component, server action, and proxy usage.
- Admin database interactions are handled through server actions.
- Role checks use token roles and Supabase-backed role data.
- Question bank migration creates:
  - `question_sets`
  - `questions`
  - `question_options`
- Question sets are unique by subject, game type, and difficulty.
- Supported game types in the migration are `Guess the Word`, `AB-Solution`, and `Situationship`.
- Supported difficulties are `Easy`, `Medium`, and `Hard`.
- Question options enforce sort order from 1 to 4, one option per sort order, and one correct answer per question through a unique partial index.
- Row Level Security is enabled for question-bank tables, with policies allowing authenticated admins to manage data.

Good portfolio stats:

- Platform: Next.js + Supabase
- Access model: Admin and reviewee roles
- Content system: Subject areas, subjects, question sets, MCQ options

Portfolio problem/solution/impact framing:

- Problem: review centers need a cleaner way to manage students/reviewees, organize question content, and prepare different study modes.
- Solution: create a role-gated web app with admin-managed question banks and a reviewee-facing dashboard for learning modes.
- Impact: centralizes review content, protects admin workflows, and prepares the foundation for interactive review sessions.

Notable challenges:

- Keeping auth/session logic compatible across server actions, server components, client components, and protected routes.
- Designing question-bank tables that support multiple game types and difficulties without duplicating subject content.
- Enforcing admin-only question management with Supabase Row Level Security.
- Moving modal logic into modal-specific hooks while keeping the page focused on UI composition.

## School Attendance Tracking System

Suggested portfolio name: School Attendance Tracking System

Source folder: `/Users/jamesricarte/Documents/Projects/dev/web_system_and_technologies_prelim_system`

Suggested category/accent: Vanilla PHP Attendance + Student Records System

Suggested one-line title:

School Attendance Tracking System helps faculty manage students, attendance statuses, and subject schedules in a PHP/MySQL dashboard.

Suggested short description:

A vanilla PHP and MySQL attendance tracking system for faculty users. It supports registration, login, session-protected pages, student record management, attendance status updates, subject schedule assignment, profile editing, profile picture upload, and password updates.

Tech stack:

- Vanilla PHP
- MySQL/MariaDB
- mysqli prepared statements
- HTML
- CSS
- JavaScript
- phpMyAdmin SQL dump

Implemented user-facing features:

- Faculty registration and login using username/email and password.
- Password hashing with PHP `password_hash` and verification with `password_verify`.
- Session-protected dashboard pages.
- Dashboard table of students owned by the logged-in faculty account.
- Add, edit, and delete student workflows.
- Attendance status controls for Present, Absent, and Late.
- Asynchronous status update endpoint that accepts JSON and updates student status.
- Student subjects page showing selected student's profile details and enrolled subject schedules.
- Add subject and delete subject flows for a student.
- Profile page with editable profile details, profile picture controls, and password update form.
- Confirmation-password modal for sensitive profile updates.
- Sidebar and navigation partials with persisted/minimized sidebar state.

Backend/data notes:

- Database name: `web_systems_and_technologies_prelim_system`.
- Schema tables include `blocks`, `courses`, `login`, `registration`, `rooms`, `schedules`, `statuses`, `students`, `student_schedules`, `subjects`, and `teachers`.
- `registration` stores faculty/user details such as faculty ID, name, email, birthday, age, and profile picture.
- `login` stores usernames and hashed passwords linked to `registration`.
- `students` are tied to the logged-in faculty registration record.
- `student_schedules` links students to class schedules.
- `schedules` connect subjects, blocks, rooms, teachers, and courses with day/time data.
- Foreign keys cascade updates/deletes across login/registration, schedules, students, and student schedules.

Good portfolio stats:

- Stack: Vanilla PHP + MySQL
- Domain scope: student records, attendance statuses, subject schedules
- Security basics: sessions, prepared statements, hashed passwords

Portfolio problem/solution/impact framing:

- Problem: manually tracking student attendance and subject assignments makes it easy to lose consistency across student records.
- Solution: provide a faculty dashboard for maintaining student records, marking attendance status, and managing the subjects attached to each student.
- Impact: gives faculty a centralized record of students, current attendance status, and class schedule details.

Notable challenges:

- Building session-protected CRUD flows without a framework.
- Coordinating normalized tables for faculty accounts, students, courses, schedules, subjects, rooms, teachers, and attendance statuses.
- Updating attendance status dynamically while preserving server-side session checks.
- Handling profile updates, password changes, and profile images in vanilla PHP.

## Short AI Prompt Version

James has already worked on these projects:

1. Palenque Mart: Expo/React Native and Express/MySQL mobile marketplace for customers, sellers, delivery partners, and admins, with product discovery, multi-seller checkout, pre-orders, bargaining, chat, reviews, seller livestreams, application verification, delivery assignment, and realtime WebSocket location tracking. Supabase is used for file storage. Do not claim a separate Next.js admin app, complete product-video playback, or an integrated online payment gateway from the inspected files.
2. Classroom Booking System: React/Vite frontend plus Express/MySQL backend for classroom room booking, reservations, recurring professor schedules, realtime WebSocket updates, occupancy tracking, account recovery, admin views, and PDF occupancy reports.
3. ABE Review Application: Next.js/Supabase review center platform with admin/reviewee roles, invite signup, protected routes, admin question bank, subject areas, subjects, question sets by game type/difficulty, MCQ options, server actions, and RLS. Solo/Battle game pages were placeholders in the inspected files.
4. School Attendance Tracking System: vanilla PHP/MySQL faculty dashboard for registration/login, student CRUD, attendance statuses, subject schedule assignment, profile editing, profile image upload, password changes, sessions, prepared statements, and normalized school data tables.

Use the portfolio pattern from this repo: each project should have a card summary, meta tags, three stats, problem/solution/impact, key features, tech stack, and challenges.
