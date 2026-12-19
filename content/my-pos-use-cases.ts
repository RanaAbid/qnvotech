import type { Faq } from "@/lib/data";

export const myPosUseCasePath = "/products/my-pos/use-cases/";

export const myPosUseCaseSeo = {
  title: "My POS Use Cases — Retail, Warehouse & Wholesale POS | QNVO",
  description:
    "My POS use cases for retail counters, warehouse stock, wholesale quotations and multi-user teams — verified modules only, with access issued by QNVO.",
  h1: "My POS use cases for retail, warehouse and wholesale work",
} as const;

export type MyPosUseCase = {
  id: string;
  kicker: string;
  title: string;
  who: string;
  image: string;
  imageAlt: string;
  steps: { title: string; body: string }[];
  modules: string[];
  limits: string;
};

export const myPosUseCases: MyPosUseCase[] = [
  {
    id: "retail-counter",
    kicker: "Retail counter",
    title: "Shop floor sales with a labelled catalogue",
    who: "Counter teams that sell from a shop floor and need a POS screen, a product catalogue, barcode labels, receipts and a clear path for returns.",
    image: "/images/product-my-pos-counter",
    imageAlt: "Checkout counter with POS screen, scanner and payment terminal — product photography for context, not a customer screenshot",
    steps: [
      {
        title: "Keep the catalogue current",
        body: "Record products, categories, variations, units and brands so the counter sells from the same list the stock team maintains.",
      },
      {
        title: "Label the shelf",
        body: "Print barcodes for labelled stock, then scan or select the item on the POS screen when a sale starts.",
      },
      {
        title: "Complete the sale",
        body: "Staff with POS permission finish checkout on the POS screen. Receipt settings control what prints for the customer.",
      },
      {
        title: "Handle a return",
        body: "When an item comes back, record a sale return instead of rewriting the original sale by hand.",
      },
    ],
    modules: ["POS screen", "Products and categories", "Variations and units", "Brands", "Barcode printing", "Receipt settings", "Sales and sale returns"],
    limits:
      "This use case does not add restaurant tables, kitchen tickets, pharmacy prescriptions or expiry-batch tracking. Those features are not part of the published My POS scope.",
  },
  {
    id: "warehouse-stock",
    kicker: "Warehouse",
    title: "Stock-led work across warehouses and suppliers",
    who: "Operations teams that buy stock, hold it in one or more warehouses, and need purchase records, supplier files, adjustments and stock reports.",
    image: "/images/product-my-pos-inventory",
    imageAlt: "Warehouse aisle with stock checked on a tablet — product photography for context, not a customer screenshot",
    steps: [
      {
        title: "Record the supplier and purchase",
        body: "Keep supplier records and enter purchases so incoming stock has a source, not only a quantity.",
      },
      {
        title: "Place stock in a warehouse",
        body: "Use warehouse records to see where stock sits. A purchase return can reverse goods that go back to the supplier.",
      },
      {
        title: "Adjust when the count changes",
        body: "Stock adjustments bring the system count in line after a check, damage write-off or other authorised correction.",
      },
      {
        title: "Read the stock reports",
        body: "Stock, warehouse, product-quantity and supplier reports show what moved — without this page inventing accuracy scores.",
      },
    ],
    modules: ["Warehouses", "Stock adjustments", "Purchases and purchase returns", "Customers and suppliers", "Stock and warehouse reports", "Supplier reports"],
    limits:
      "My POS is a point-of-sale and stock product, not a custom warehouse-management build. Bin-level robotics, carrier booking and unlisted warehouse automations are out of scope unless a separate agreement says otherwise.",
  },
  {
    id: "wholesale-quotes",
    kicker: "Wholesale",
    title: "Quotation-led selling that can become a sale",
    who: "Teams that send a quotation first, keep customer records, and later convert an accepted quote into a sale — with returns and a profit-loss view when they need it.",
    image: "/images/product-my-pos-handheld",
    imageAlt: "Handheld POS tablet at the counter with scanner and receipt printer — product photography for context, not a customer screenshot",
    steps: [
      {
        title: "Open or find the customer",
        body: "Keep the customer record so the quotation and the later sale stay attached to the same buyer.",
      },
      {
        title: "Prepare the quotation",
        body: "Build a quotation from the catalogue. It stays a quotation until someone chooses to convert it.",
      },
      {
        title: "Convert to a sale",
        body: "When the buyer accepts, convert the quotation into a sale. Sale returns remain available if goods come back.",
      },
      {
        title: "Review profit and loss",
        body: "Use the profit-loss report in the product to review the period. This page does not publish sample margins or results.",
      },
    ],
    modules: ["Quotations", "Customers and suppliers", "Sales and sale returns", "Purchases and purchase returns", "Profit-loss reports"],
    limits:
      "A quotation does not become a sale on its own. Conversion is a user action. This page does not claim automatic credit control, marketplace sync or invented wholesale pricing.",
  },
  {
    id: "multi-user-team",
    kicker: "Team access",
    title: "Several users, each limited to the modules they need",
    who: "Owners and managers who share My POS across counter, stock and office roles, and need expenses plus operational reports without giving every user every screen.",
    image: "/images/product-my-pos-reports",
    imageAlt: "Desk monitors showing sales and stock report dashboards — product photography for context, not a customer screenshot",
    steps: [
      {
        title: "Create the user accounts",
        body: "Add the people who will sign in. Credentials are issued for the organisation — visiting this website does not create them.",
      },
      {
        title: "Assign role permissions",
        body: "Grant module access by role so a cashier, stock clerk or manager sees the screens the role allows.",
      },
      {
        title: "Record operating expenses",
        body: "Users with the expenses permission can log operating costs beside sales and purchase activity.",
      },
      {
        title: "Review operational reports",
        body: "Managers can open sales, purchase, stock, top-selling and related reports that their role permits.",
      },
    ],
    modules: ["Users and roles", "Expenses", "Sales, stock and warehouse reports", "Top-selling and product-quantity reports", "Dashboard"],
    limits:
      "Role-based permissions control module access. This page does not claim certifications, audit opinions or a published uptime SLA. Exact access still depends on the roles you configure.",
  },
];

export const myPosUseCaseFaqs: Faq[] = [
  {
    question: "Who is My POS for?",
    answer:
      "My POS is QNVO Technologies’ point-of-sale product for retail and warehouse-style operations. Typical fits are a shop counter, a stock-led warehouse, quotation-led wholesale selling, and a multi-user team that needs role-based module access.",
  },
  {
    question: "How does access work?",
    answer:
      "The live product is at https://my-pos.qnvotech.com/. Sign-in uses credentials issued by QNVO Technologies. Visiting qnvotech.com or this use-case page does not create an account.",
  },
  {
    question: "Are My POS prices published on this page?",
    answer:
      "No. Fees, hosting and rollout details belong in a written agreement. Email info@qnvotech.com or use the contact form to start an access conversation. A message is not a license quote.",
  },
  {
    question: "Can different users see different modules?",
    answer:
      "Yes. My POS includes users and role-based permissions. Each role can be limited to the modules you assign, such as the POS screen, catalogue, purchases or reports.",
  },
  {
    question: "Does My POS handle returns and quotations?",
    answer:
      "Yes. The product includes purchase returns, sale returns, and quotations that can convert into a sale when you choose. Conversion is a user action, not an automatic close.",
  },
];
