# Design Guidelines: Meal Planning & Supermarket Comparison App

## Design Approach
**System-Based Approach** inspired by modern productivity tools (Linear, Notion, Asana)
Focus on clarity, efficiency, and data presentation for a utility-first experience.

## Core Design Principles
1. **Information Clarity**: Present complex data (prices, meals, items) in scannable, digestible formats
2. **Workflow Efficiency**: Minimize clicks for common tasks (adding items, selecting meals)
3. **Visual Hierarchy**: Clear distinction between data tables, forms, and summary views

---

## Typography System

**Font Families**: 
- Primary: Inter or 'SF Pro Display' (modern, highly legible)
- Monospace: 'JetBrains Mono' for prices/numbers

**Type Scale**:
- Page Headers: text-3xl font-bold
- Section Headers: text-xl font-semibold
- Card Titles: text-base font-medium
- Body Text: text-sm
- Data Labels: text-xs font-medium uppercase tracking-wide
- Prices: text-base font-mono font-semibold

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 consistently
- Component padding: p-4 to p-6
- Section gaps: gap-6 to gap-8
- Tight spacing for data rows: gap-2
- Page margins: px-6 py-8

**Grid Structure**:
- Container: max-w-7xl mx-auto
- Two-column layouts for forms + preview: grid-cols-1 lg:grid-cols-2
- Data tables: Full-width with horizontal scroll on mobile
- Weekly calendar: 7-column grid (grid-cols-7) on desktop, stack on mobile

---

## Component Library

### Navigation
**Top Bar**: Fixed header with app logo, main navigation tabs (Meals, Supermarkets, Weekly Plan, Shopping List), user actions
- Height: h-16
- Sticky positioning for persistent access

**Tab Navigation**: Horizontal tabs for primary sections with active state indicators

### Data Display

**Item/Price Tables**:
- Striped rows for readability
- Sortable column headers
- Inline editing capability
- Right-aligned prices with monospace font
- Quick action buttons (edit, delete) on row hover

**Supermarket Comparison Cards**:
- Grid layout showing all supermarkets side-by-side
- Large price totals at top of each card
- Itemized breakdown below
- "Select This Supermarket" primary action

**Weekly Calendar Grid**:
- 7-column layout (Mon-Sun)
- Each day as a droppable zone with meal cards
- Compact meal cards showing: meal name, ingredient count, estimated cost
- Empty state: "Add meal" placeholder with dashed border

### Forms

**Create/Edit Modal Overlays**:
- Centered modal with backdrop blur
- Form width: max-w-2xl
- Sections for: Name, Description, Items/Ingredients (multi-select or add)
- Price input fields with currency symbol prefix
- Primary action button at bottom-right

**Item Selection**:
- Searchable dropdown for existing items
- "Add new item" quick action inline
- Quantity input with stepper controls (+/-)

### Cards & Containers

**Meal Cards**:
- Compact design with meal name, ingredient count, cost estimate
- Drag handle indicator for weekly planning
- Hover state shows full ingredient list

**Supermarket Cards**:
- Larger cards for management view
- Display: name, item count, last updated
- Quick add item button

**Summary Cards**:
- Shopping list total, weekly cost breakdown
- Large numbers with supporting context
- Icon indicators (cart, calendar, price tag)

### Buttons & Actions
- Primary: Solid fill, rounded-lg, px-4 py-2
- Secondary: Border outline, same dimensions
- Destructive: Use for delete actions
- Icon buttons: Square (h-8 w-8) for table actions
- FAB (Floating Action Button): Bottom-right for quick "Add" actions on mobile

---

## Page Layouts

### Meals Management
Two-column: List of meals (left) + Selected meal detail/edit (right)
Create button at top-right of list section

### Supermarkets Management
Grid of supermarket cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
Each card shows item count and quick actions
"Add Supermarket" prominent at top

### Weekly Planner
Calendar grid taking full viewport width
Sidebar with available meals (scrollable, searchable)
Drag meals from sidebar to calendar days
Summary panel below showing total weekly cost

### Shopping List
Split view:
- Left: Consolidated items list with quantities, checkboxes
- Right: Supermarket comparison cards with total costs
Sticky header with selected supermarket and total cost

---

## Interactions

**Drag-and-Drop**: Visual feedback with ghost element during drag, drop zones highlighted
**Inline Editing**: Click to edit prices/quantities directly in tables
**Quick Actions**: Hover reveals contextual actions (edit, duplicate, delete)
**Toast Notifications**: Bottom-right for confirmations (item added, meal saved)

**Animations**: Minimal - use only for:
- Modal fade-in/out (150ms)
- Card hover lift (subtle transform: translateY(-2px))
- Success state checkmarks

---

## Accessibility
- Keyboard navigation for all interactive elements
- Focus states with visible outlines
- Proper ARIA labels for drag-drop operations
- Color-independent status indicators (use icons + text)
- Sufficient touch targets (min 44x44px) for mobile

---

## Icons
**Library**: Heroicons (outline style for most, solid for active states)
- Shopping cart, calendar, price tag, plus/minus, edit, trash, drag handle, check, search