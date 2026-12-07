# Week 11 — Ship Your Main Story

**Project:** Explore Chengde  
**Course:** Introduction to Coding  
**Date:** December 6, 2026

## Project Links

- [Live Website](https://peihannnn.github.io/week11--Ship-Your-Main-Story/)
- [Source Repository](https://github.com/peihannnn/week11--Ship-Your-Main-Story)

## Main User Story

As an international visitor unfamiliar with Chengde Mountain Resort, I want to choose a route based on my available time, explore its suggested stops in English, and learn about their cultural significance, so that I can plan my visit without feeling lost.

## Acceptance Criteria

- [x] Visitors can navigate from the welcome page to the route planning page.
- [x] Visitors can choose between a two-hour and a three-hour route.
- [x] The two-hour route displays six ordered stops.
- [x] The three-hour route displays nine ordered stops.
- [x] Visitors can switch between English and Chinese without losing their selected route.
- [x] Visitors can search for stops within their selected route.
- [x] Visitors can open an attraction detail dialog.
- [x] The website is deployed through GitHub Pages.

## List and Decisions

### Must Ship

- [x] Complete the three-screen main user journey.
- [x] Replace the original 60-minute and 90-minute options with two-hour and three-hour routes.
- [x] Display a different route illustration for each option.
- [x] Dynamically render six or nine stops based on the selected route.
- [x] Implement bilingual content and preserve the selected route when switching languages.
- [x] Implement live search with an empty-state message.
- [x] Preserve each stop's original route number when filtering results.
- [x] Reset the search when entering a newly selected route.
- [x] Allow visitors to click a stop and view its cultural introduction.
- [x] Improve mobile and desktop layouts.
- [x] Deploy the website and synchronize the latest code with my local project.

### Nice to Have

- Individual photographs for all nine attractions.
- More detailed and verified historical descriptions.
- Additional accessibility testing.
- Further visual refinement of the route preview.

### Cut for Now

GPS positioning, turn-by-turn navigation, real-time visitor information, and guaranteed walking times. These features require more reliable geographic and operational data than is available within the current class project.

## Technical Implementation

The project uses plain HTML, CSS, and JavaScript without an external frontend framework.

### HTML

HTML defines the structure of the three screens, including route selection buttons, the search input, the ordered stop list, the route summary, and the native detail dialog.

### CSS

CSS controls the visual design and responsive layouts. I used Grid, Flexbox, media queries, spacing, positioning, and z-index to improve the interface at different screen sizes.

### JavaScript

JavaScript manages the application's interactive behavior.

- Objects store route information and bilingual content.
- Arrays store ordered attraction data.
- Nested objects store bilingual attraction descriptions.
- The spread operator allows the longer route to reuse the six essential stops.
- State records the selected language, page, route, and search query.
- Event listeners respond to navigation, route selection, search input, and attraction clicks.
- The render function updates the interface based on the current state.
- Array filtering implements live search.
- DOM manipulation dynamically creates and updates the attraction list.
- Native dialog methods open and close attraction details.

## Test Process and Checklist

I tested the website in Chrome using a first-time international visitor's main user story. This was my own walkthrough with AI assistance, not an independent usability test with another visitor.

I tested the mobile layout at 375 × 812 pixels and also inspected the desktop layout.

| Test case | Expected result | Status |
|---|---|---|
| Welcome page | Background image loads correctly | Pass |
| Begin Journey | Opens the route planning page | Pass |
| Route illustrations | Both route images load correctly | Pass |
| Two-hour route | Displays six ordered stops | Pass |
| Three-hour route | Displays nine ordered stops | Pass |
| Language switching | Preserves the selected route | Pass |
| Live search | Filters the selected route's stops | Pass |
| Attraction details | Opens a dialog with the selected stop's name and description | Pass |
| Mobile layout | Main route content remains readable | Pass |
| Desktop layout | Route list and summary remain accessible | Visually checked |
| Empty search results | Displays a no-results message | Further verification needed |
| Search reset | Restores the full list when entering a new route | Further verification needed |
| Original stop numbering | Preserves route positions after filtering | Further verification needed |
| Dialog keyboard behavior | Supports keyboard navigation and dismissal | Further verification needed |

## Bugs Found and Fixed

### 1. Incorrect Image Paths

The homepage image initially failed to load because the image was uploaded to the repository root instead of the images directory.

The route illustrations also failed because the filenames in the code did not match the uploaded filenames.

I corrected the directory structure and
