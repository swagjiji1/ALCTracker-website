# ERD Overview

## Core Entities
- Users
- Lost_Items
- Found_Items
- Claims
- ID_Requests
- Notifications
- Activity_Logs

## Relationships
- A user can create many lost items.
- A user can create many found items.
- A user can submit many claims.
- A user can submit many ID replacement requests.
- A user can receive many notifications.
- Admin actions are stored in activity logs.

```mermaid
erDiagram
    USERS ||--o{ LOST_ITEMS : creates
    USERS ||--o{ FOUND_ITEMS : creates
    USERS ||--o{ CLAIMS : submits
    USERS ||--o{ ID_REQUESTS : submits
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ ACTIVITY_LOGS : performs

    USERS {
        int id PK
        string full_name
        string email
        string password_hash
        string role
        string student_id
        boolean is_active
    }

    LOST_ITEMS {
        int id PK
        int user_id FK
        string item_name
        string description
        string category
        date date_lost
        string location
        string image_path
        string status
    }

    FOUND_ITEMS {
        int id PK
        int user_id FK
        string item_name
        string description
        string category
        date date_found
        string location
        string image_path
        string status
    }

    CLAIMS {
        int id PK
        int found_item_id FK
        int user_id FK
        string claim_reason
        string status
    }

    ID_REQUESTS {
        int id PK
        int user_id FK
        string reason
        string affidavit_path
        string receipt_path
        string status
    }

    NOTIFICATIONS {
        int id PK
        int user_id FK
        string message
        boolean is_read
    }

    ACTIVITY_LOGS {
        int id PK
        int user_id FK
        string action
        string details
        datetime created_at
    }
```
