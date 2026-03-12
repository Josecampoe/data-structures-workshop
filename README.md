# Store Order Management System
### Data Structures Workshop — LISTS in TypeScript

---

## Overview

This project models the **store order management process** shown in the process diagram, applying the **Linked List** data structure to manage collections of requisitions, quotes, orders, and invoices across all actors.

---

## Project Structure

```
store-order-management/
├── src/
│   ├── data-structures/
│   │   ├── ListNode.ts          # Generic linked list node
│   │   └── LinkedList.ts        # Generic singly linked list
│   ├── models/
│   │   └── types.ts             # Interfaces and enums
│   ├── services/
│   │   ├── ShippingOfficeService.ts   # Lane: Shipping Office
│   │   ├── BuyerAgentService.ts       # Lane: Buyer Agent
│   │   ├── SupervisorService.ts       # Lane: Supervisor
│   │   ├── SellerService.ts           # Lane: Seller
│   │   ├── ReceiveAgentService.ts     # Lane: Receive Agent
│   │   └── OrderOrchestrator.ts       # Process coordinator
│   ├── utils/
│   │   ├── IdGenerator.ts       # Sequential ID generator
│   │   └── Logger.ts            # Console display utility
│   └── index.ts                 # Entry point
├── package.json
├── tsconfig.json
└── README.md
```

---

## Process Flow (from diagram)

| Step | Actor | Action | List Used |
|------|-------|--------|-----------|
| 1 | Shipping Office | Prepare requisition | `LinkedList<IRequisition>` |
| 2 | Buyer Agent | Prepare RFQ | `LinkedList<IRequestForQuote>` |
| 3 | Supervisor | Evaluate & approve RFQ | `LinkedList<{rfqId, approved}>` |
| 4 | Seller | Review & prepare quote | `LinkedList<IQuote>` |
| 5 | Buyer Agent | Review actual quote | — |
| 6 | Buyer Agent | Prepare order | — |
| 7 | Seller | Review & fulfill order | `LinkedList<IOrder>` |
| 8 | Receive Agent | Invoice + payment | `LinkedList<IInvoice>` |
| 9 | Receive Agent | Receive products | `LinkedList<IOrder>` |

---

## Setup & Run

```bash
# Install dependencies
npm install

# Run directly with ts-node
npm run dev

# Or build and run
npm run build
npm start
```

---

## Key Concepts Applied

- **Singly Linked List**: each node holds data and a pointer to the next node
- **Generic types (`<T>`)**: one `LinkedList` class works for any data type
- **OOP**: each actor/lane is encapsulated in its own service class
- **Single Responsibility Principle**: each class handles one lane of the diagram
- **Dependency Inversion**: services depend on interfaces, not concrete types
