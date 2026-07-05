# Use Case Diagram

```mermaid
flowchart TD
    G[Guest] --> UC1[View Public Feed]
    G --> UC2[Register Account]

    S[Student] --> UC3[Login]
    S --> UC4[Report Lost Item]
    S --> UC5[Report Found Item]
    S --> UC6[Submit Claim]
    S --> UC7[Request ID Replacement]
    S --> UC8[Track Status]

    A[Administrator] --> UC9[Manage Users]
    A --> UC10[Review Lost and Found Items]
    A --> UC11[Review Claims]
    A --> UC12[Review ID Requests]
    A --> UC13[Send Notifications]
    A --> UC14[Generate Reports]
```

## Use Case Summary
- Guests can view the public feed and create an account.
- Students can log in, report items, claim found items, and track progress.
- Administrators can oversee the platform and approve workflows.
