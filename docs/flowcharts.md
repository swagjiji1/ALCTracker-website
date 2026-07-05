# Flowcharts

## Login Flow
```mermaid
flowchart TD
    A[Open Login Page] --> B{Has Account?}
    B -- Yes --> C[Enter Credentials]
    B -- No --> D[Register Account]
    C --> E{Valid Credentials?}
    E -- Yes --> F[Redirect to Dashboard]
    E -- No --> G[Show Error]
    D --> C
```

## Claim Workflow
```mermaid
flowchart TD
    A[Student Views Found Item] --> B[Submit Claim]
    B --> C[Admin Reviews Claim]
    C --> D{Decision}
    D -- Approve --> E[Claim Approved]
    D -- Reject --> F[Claim Rejected]
    E --> G[Notification Sent]
    F --> G
```
