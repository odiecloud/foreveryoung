# 🧪 TESTING & VERIFICATION CHECKLIST

## Phase 1: Setup & Deployment

- [ ] Run `npx convex push` to deploy schema changes
- [ ] Verify no TypeScript errors in `convex/` folder
- [ ] Verify no build errors in `frontend/` folder
- [ ] Start dev server: `npm run dev`
- [ ] Browser opens to http://localhost:5173

---

## Phase 2: Booking System (User Side)

### BookingForm.jsx Tests

**Auto-Fill Features:**
- [ ] Log in as a user
- [ ] Navigate to any tour and click "Book Tour"
- [ ] Verify Name field shows: `{firstName} {lastName}`
- [ ] Verify Email field shows user's email
- [ ] Both fields are read-only (can't edit)

**Booking Fields:**
- [ ] Number of Participants field exists
- [ ] Participants has min/max validation from tour
- [ ] Travel Date picker allows date selection
- [ ] Special Requests textarea is present and optional

**Tour Details Display:**
- [ ] Duration displays (e.g., "7 days")
- [ ] Difficulty Level shows (Easy/Moderate/etc)
- [ ] Inclusions section displays if filled
- [ ] Exclusions section displays if filled
- [ ] Itinerary shows day-by-day breakdown

**Form Submission:**
- [ ] Fill all required fields
- [ ] Click "Submit Booking Request"
- [ ] Toast shows "Booking submitted!"
- [ ] Redirects to dashboard
- [ ] Booking appears with status = "PENDING"

---

## Phase 3: Tour Management (Admin Side)

### TourManagement.jsx Tests

**Create New Tour:**
- [ ] Log in as admin
- [ ] Go to Admin → Tour Management
- [ ] Click "Create Tour"
- [ ] Fill Title, Slug, Destination, Category, Price, Duration
- [ ] Fill Min/Max Participants
- [ ] **NEW FIELD** - Set Difficulty Level
- [ ] **NEW FIELD** - Fill Inclusions (e.g., "Meals, transport, guide")
- [ ] **NEW FIELD** - Fill Exclusions (e.g., "Insurance, tips")
- [ ] **NEW FIELD** - Fill Itinerary (e.g., "Day 1: Arrival\nDay 2: Tour")
- [ ] **NEW FIELD** - Fill Available Dates
- [ ] Upload featured image
- [ ] Click "Create Tour"
- [ ] Toast shows "Tour created successfully! 🎉"
- [ ] Tour appears in table

**Edit Existing Tour:**
- [ ] Click Edit button on a tour
- [ ] Verify all fields auto-fill with previous values
- [ ] Verify Difficulty Level, Inclusions, Exclusions, Itinerary auto-fill
- [ ] Change one field (e.g., price)
- [ ] Click "Update Tour"
- [ ] Toast shows "Tour updated successfully! ✨"
- [ ] Tour table updates immediately

**Tour Status:**
- [ ] Can change status: Active/Draft/Inactive
- [ ] Status displays correctly in table

---

## Phase 4: Booking Tracking (User Dashboard)

### UserDashboard.jsx Tests

**View Bookings:**
- [ ] Log in as user
- [ ] Go to Dashboard
- [ ] See "My Bookings" section
- [ ] User welcome card displays name and booking count

**Booking Cards Show:**
- [ ] Destination/Tour name displayed
- [ ] Travel date formatted correctly
- [ ] Number of participants shown
- [ ] Total amount shown in blue

**Booking Status:**
- [ ] **PENDING** bookings show yellow badge, 33% progress bar
- [ ] **CONFIRMED** bookings show green badge, 66% progress bar
- [ ] **COMPLETED** bookings show blue badge, 100% progress bar
- [ ] **CANCELLED** bookings show red badge, 0% progress bar

**Filter Bookings:**
- [ ] Click "Pending" tab - shows only pending bookings
- [ ] Click "Confirmed" tab - shows only confirmed bookings
- [ ] Click "Completed" tab - shows only completed bookings
- [ ] Click "All" tab - shows all bookings

**View Details:**
- [ ] Click "View Details" on a booking
- [ ] Modal shows:
  - Booking reference number
  - Full customer info
  - Travel dates & participants
  - Total amount
  - Special requests if any
- [ ] Close modal works

**Edit Pending Bookings (if applicable):**
- [ ] For pending bookings, can edit participants, date, special requests
- [ ] Changes persist after closing modal

---

## Phase 5: Booking Management (Admin Dashboard)

### BookingManagement.jsx Tests

**View All Bookings:**
- [ ] Log in as admin
- [ ] Go to Admin → Booking Management
- [ ] See table with all bookings
- [ ] Booking Reference ID visible
- [ ] Customer Name & Email shown
- [ ] Travel Date displayed
- [ ] Participant count shown
- [ ] Total amount displayed
- [ ] Current status shown with color badge

**Filter Bookings:**
- [ ] Click "All" - shows all bookings with count
- [ ] Click "Pending" - filters to pending only
- [ ] Click "Confirmed" - filters to confirmed only
- [ ] Click "Completed" - filters to completed only
- [ ] Click "Cancelled" - filters to cancelled only
- [ ] Counts update correctly in buttons

**View Booking Details:**
- [ ] Click on a booking row or "View Details" button
- [ ] Modal opens with:
  - Booking reference (not just ID)
  - Customer name, email, phone
  - Booking date & travel date
  - Number of participants
  - Total amount in large blue text
  - Special requests in highlighted box
  - Current status badge
  - Status selector buttons

**Change Booking Status:**
- [ ] For PENDING booking:
  - [ ] Click "Confirmed" - status changes, toast shows
  - [ ] Click "Cancelled" - status changes, toast shows
- [ ] For CONFIRMED booking:
  - [ ] Click "Completed" - status changes, toast shows
  - [ ] Click "Cancelled" - status changes, toast shows
- [ ] Current status button should be highlighted

**Status Updates:**
- [ ] After admin changes status to "Confirmed"
- [ ] User dashboard immediately shows "CONFIRMED" with green badge
- [ ] (May need to refresh to see immediately)

---

## Phase 6: Blog Management (Admin Side)

### BlogManagement.jsx Tests

**Create Blog Post:**
- [ ] Log in as admin
- [ ] Go to Admin → Blog Management
- [ ] Click "Create Blog Post"
- [ ] Fill Title (required)
- [ ] Fill Slug (auto-generates from title if left blank)
- [ ] Fill Author Name (required)
- [ ] Fill Author Email (optional)
- [ ] Fill Content (required) - multi-line text
- [ ] Fill Excerpt (optional) - short summary
- [ ] **NEW** - Upload Featured Image
  - [ ] Image compresses automatically
  - [ ] Toast shows compression size (e.g., "Image optimised to 145KB")
- [ ] Select Status: Draft/Pending/Published
- [ ] Check "Mark as Featured" (optional)
- [ ] Click "Create Post"
- [ ] Toast shows "Blog created successfully! 🎉"
- [ ] Blog appears in table below

**Blog Table Display:**
- [ ] Title shown
- [ ] Author name shown
- [ ] Status badge shown with color
- [ ] Featured checkbox shown
- [ ] View count shows (0 for new)
- [ ] Publish date shown if published
- [ ] Edit and Delete buttons available

**Edit Blog Post:**
- [ ] Click Edit button on a blog
- [ ] **Verify all fields auto-fill:**
  - [ ] Title auto-filled
  - [ ] Slug auto-filled
  - [ ] Author name auto-filled
  - [ ] Content auto-filled
  - [ ] Excerpt auto-filled
  - [ ] Featured image preview shown
  - [ ] Status auto-filled
  - [ ] Featured checkbox auto-filled
- [ ] Change one field (e.g., title)
- [ ] Click "Update Post"
- [ ] Toast shows "Blog updated successfully! ✨"
- [ ] Table updates with new info

**Mark as Featured:**
- [ ] Check the Featured checkbox for a blog
- [ ] Toast shows "Blog marked as featured!"
- [ ] Checkbox reflects the change

**Filter Blogs:**
- [ ] Click "Draft" - shows only draft blogs
- [ ] Click "Pending" - shows only pending blogs
- [ ] Click "Published" - shows only published blogs
- [ ] Click "All" - shows all blogs
- [ ] Counts update in buttons

**Delete Blog:**
- [ ] Click Delete button
- [ ] Confirm dialog appears
- [ ] Click Yes to confirm
- [ ] Toast shows "Blog deleted successfully!"
- [ ] Blog disappears from table

---

## Phase 7: Blog Page (Public Display)

### Blog.jsx Tests

**View Published Blogs:**
- [ ] Log out (or stay logged in as regular user)
- [ ] Go to Blog page
- [ ] See published blog posts in grid (3 columns)
- [ ] Each blog card shows:
  - [ ] Featured image thumbnail
  - [ ] Blog title
  - [ ] Author name
  - [ ] Publish date formatted correctly
  - [ ] View count (📖)
  - [ ] Like count (❤️)
  - [ ] "Read Full Article" button
  - [ ] Featured badge (if marked as featured)

**Search Functionality:**
- [ ] Type blog title in search box
- [ ] Click Search
- [ ] Results filter to matching blogs
- [ ] Can search by excerpt text too
- [ ] Search is case-insensitive

**Pagination:**
- [ ] If more than 9 blogs, pagination buttons appear
- [ ] Shows: Previous | [Page numbers] | Next
- [ ] Click page number navigates to that page
- [ ] Only 9 blogs shown per page
- [ ] Previous/Next buttons disabled at start/end

**Click to View Blog:**
- [ ] Click "Read Full Article" button
- [ ] Modal opens with:
  - [ ] Featured image at top
  - [ ] Blog title large and bold
  - [ ] Author info: "By [Author Name]"
  - [ ] Metadata: publish date, view count, likes
  - [ ] Excerpt in highlighted blue box with quotes
  - [ ] Full blog content below
  - [ ] View count incremented (check in admin)
  - [ ] Close button at top and bottom

**Close Blog Modal:**
- [ ] Click X button at top
- [ ] Modal closes
- [ ] Returned to blog grid

---

## Phase 8: Cross-Feature Integration

**Complete User Journey - Part 1 (Book Tour):**
- [ ] User logs in
- [ ] Navigates to Tours page
- [ ] Clicks "Book Now" on a tour
- [ ] BookingForm shows with:
  - [ ] Auto-filled name/email
  - [ ] Tour inclusions, exclusions, itinerary visible
- [ ] Fills booking details
- [ ] Submits booking
- [ ] Redirected to dashboard
- [ ] Booking shows as PENDING

**Complete Booking Journey - Part 2 (Admin Approval):**
- [ ] Switch to admin account
- [ ] Go to Booking Management
- [ ] See the new booking in PENDING section
- [ ] Click View Details
- [ ] Verify all customer info displays
- [ ] Click "Confirmed" button
- [ ] Toast confirms status change
- [ ] Close modal

**Complete Booking Journey - Part 3 (User Sees Update):**
- [ ] Switch back to user account
- [ ] Refresh dashboard (or auto-refresh)
- [ ] Booking shows CONFIRMED with green badge
- [ ] Progress bar shows 66%
- [ ] View Details shows confirmed status

**Blog User Journey:**
- [ ] User goes to Blog page
- [ ] Sees published blog posts
- [ ] Searches for a blog
- [ ] Clicks to read full article
- [ ] Reads full content in modal
- [ ] Closes and returns to grid
- [ ] Checks admin → view count increased

---

## Phase 9: Edge Cases & Error Handling

**Booking Form Edge Cases:**
- [ ] Participants > Max Participants → validation error
- [ ] Participants < Min Participants → validation error
- [ ] No travel date selected → validation error
- [ ] Try to submit empty form → shows warnings

**Tour Management Edge Cases:**
- [ ] Slug with spaces auto-converts to hyphens
- [ ] Image > 5MB → error message
- [ ] Empty required fields → warning toast
- [ ] Delete tour → confirmation dialog required

**Blog Management Edge Cases:**
- [ ] Title only (no content) → error
- [ ] Image upload cancellation → stays previous image
- [ ] Very long blog content → displays with scrolling
- [ ] Special characters in title → slug handles them
- [ ] Mark as featured then uncheck → updates correctly

---

## Phase 10: Mobile & Responsive

- [ ] View booking form on mobile → responsive
- [ ] Blog grid stacks to 1 column on mobile
- [ ] Admin tables scroll horizontally on mobile
- [ ] Modals display properly on mobile (full height)
- [ ] Touch interactions work (buttons, checkboxes)
- [ ] Text readable on small screens

---

## ✅ Final Verification

### Database:
- [ ] `convex push` completed without errors
- [ ] New tour fields in schema
- [ ] New blog fields in schema

### Frontend:
- [ ] No console errors
- [ ] No TypeScript compilation errors
- [ ] All new components load
- [ ] Images display correctly
- [ ] Toast notifications appear

### Features:
- [ ] All 8 main features working
- [ ] Booking workflow complete
- [ ] Blog workflow complete
- [ ] Admin controls functional
- [ ] User experience smooth

---

## 🎯 SIGN-OFF

**Tested By:** _______________
**Date:** _______________
**Status:** ✅ All Tests Passed / ❌ Issues Found

**Issues Encountered (if any):**
```
- 
- 
- 
```

**Notes:**
```


```

---

**Generated:** April 6, 2026
**Implementation Version:** 1.0 - COMPLETE
