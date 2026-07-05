# Software Requirements Specification (SRS)

## 1. Product Overview
The Lost & Found and ID Replacement System is a web-based application for students and administrators of a campus institution. It enables users to report lost or found items, submit claims, request replacement student IDs, and track statuses through a role-based workflow.

## 2. Objectives
- Allow guests to browse public lost-and-found items.
- Enable students to report items, submit claims, and request ID replacement.
- Allow administrators to review submissions, approve or reject requests, and monitor activity.

## 3. User Roles
- Guest: browse public feed and register.
- Student: report items, submit claims, request ID replacement, track status.
- Administrator: manage all records and approvals.

## 4. Functional Requirements
### Authentication
- Register student account.
- Login as student or administrator.
- Logout securely.
- Enforce role-based access.

### Lost and Found Module
- Report lost item.
- Report found item.
- View public feed.
- Search and filter items.
- Update and delete own records.

### Claiming Module
- Submit claim for a found item.
- Admin review and approve or reject claim.
- Send notification on claim outcome.

### ID Replacement Module
- Submit replacement request with supporting documents.
- Track request progress from pending to ready for claim.
- Admin manages approval and processing workflow.

### Admin Dashboard
- Manage students, items, claims, ID requests, notifications, and activity logs.
- View dashboard statistics and reports.

## 5. Non-Functional Requirements
- Secure authentication with password hashing.
- Input validation and SQL injection protection.
- Responsive UI.
- Accessible and easy-to-use workflows.
- Scalable backend architecture.
