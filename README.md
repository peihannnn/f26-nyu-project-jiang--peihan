## Week 11

### Week 11 — December 6, 2026

**Main user story:** As an international visitor unfamiliar with Chengde Mountain Resort, I want to choose a route based on my available time, explore its suggested attractions, and learn about their cultural significance in English, so that I can plan my visit without feeling lost.

**Live page:** [Explore Chengde]([https://peihannnn.github.io/f26-nyu-project-jiang--peihan/])

**Punch list results**

Must-ship items finished:

- [x] Complete the main user journey across all three screens.
- [x] Provide two-hour and three-hour route options with corresponding route illustrations.
- [x] Display six ordered attractions for the two-hour route and nine for the three-hour route.
- [x] Implement live search and a no-results message.
- [x] Preserve original attraction numbers when filtering search results.
- [x] Reset the search when visitors change routes.
- [x] Support English and Chinese while preserving route selection.
- [x] Provide interactive attraction details through a dialog.
- [x] Improve responsive layouts for mobile and desktop.
- [x] Remove the blue gradient that obscured the landscape photograph.
- [x] Deploy the website through GitHub Pages.
- [x] Check the live website Console for errors.

Items I cut, and why:

- GPS positioning and turn-by-turn navigation because they require reliable geographic data and additional technical infrastructure.
- Guaranteed walking times because the current route durations are estimates rather than verified walking times.
- Individual photographs for every attraction because I prioritized completing and testing the main user story.

**What my user test showed:**

I invited my friend John to test my website and provide feedback on the main user journey. His feedback helped me identify two important usability problems.

First, he suggested adding a search bar because visitors should be able to find a specific attraction without manually looking through the entire list.

Second, he wanted to understand what the actual itinerary would look like after selecting a route. Choosing a two-hour or three-hour visit was useful, but the website needed to provide more concrete information about which attractions visitors would see and in what order.

Based on John's feedback, I implemented a live search function, created route illustrations, and developed two distinct itineraries with ordered attraction lists and interactive cultural descriptions.

After implementing these features, I conducted several rounds of iterative testing, including functional testing, regression testing, edge-case testing, and responsive testing.

| Problem identified | Solution |
|---|---|
| A previous search query affected a newly selected route. | Reset the search state when entering a new route. |
| Filtered attractions could lose their original route numbers. | Preserve their positions in the original attraction array. |
| An unmatched search could leave an empty list without explanation. | Add a clear no-results message. |
| Changing the language needed to preserve the selected route. | Manage language and route selection as separate state properties. |
| Some desktop content was affected by spacing and decorative elements. | Adjust the CSS layout, positioning, and layering. |
| The blue gradient obscured the landscape photograph. | Remove the gradient while preserving the original image shape. |

I fixed these issues and retested the core interactions. The two-hour and three-hour routes displayed the correct number of attractions, search filtering preserved the original attraction numbers, changing routes reset the search, and language switching preserved the selected route.

I also checked the mobile layout at 375px locally and the desktop layout at 1440px on the live website. No red Console errors were observed during the tested user journey.

John's feedback helped me move beyond visual design and focus on making the website genuinely useful for visitors.

**What changed since my Week 4 mockup, and why (if anything):**

My Week 4 mockup focused primarily on visual design and a conceptual visitor journey. Although the original design communicated the atmosphere and cultural identity of Chengde, it did not provide enough practical information for visitors to plan their routes.

The final website is more interactive and functional. Instead of displaying a fixed conceptual timeline, JavaScript dynamically generates different attraction lists according to the selected route.

I also added route illustrations, bilingual content, live search, interactive cultural descriptions, and empty-state handling.

These changes were informed by user feedback and iterative testing. I retained the original editorial visual direction while improving usability, readability, and responsive layouts.

**The hardest problem this semester, and how I solved it:**

The hardest technical problem was understanding the relationship between JavaScript, application state, user events, and dynamic rendering.

Initially, I struggled to understand how different user interactions could change the content of a website without creating separate HTML pages for every possible situation.

I learned to organize route information using objects and arrays, store user selections in a state object, respond to user actions through event listeners, and use functions to render the appropriate content.

I also learned how loops and conditional statements determine which attractions should appear and how JavaScript manipulates the DOM to update the interface.

Another challenge was debugging. I used Chrome DevTools to inspect HTML elements, identify incorrect image paths, investigate CSS layout issues, and test the website at different screen sizes.

Through repeated testing and targeted fixes, I developed a better understanding of how HTML, CSS, and JavaScript work together to create an interactive application.

**What I'd build next if I had more time:**

I would add individual attraction photographs, verify the historical descriptions, and investigate more accurate geographic and walking-time information.

I would also improve accessibility, including keyboard navigation and text contrast, and conduct additional usability tests with international visitors.

In the longer term, I would explore how the website could provide more personalized route recommendations based on visitors' interests and available time.

**AI use:**

I used ChatGPT as a coding assistant to help me understand programming concepts, debug JavaScript, review HTML structure, adjust CSS layouts, and learn Git and GitHub workflows.

AI also suggested code fixes, explained technical concepts, and helped organize this Project Log.

However, I collected feedback from John, determined which features should be prioritized, made design decisions, manually implemented changes, and tested the results myself.

When AI-generated suggestions did not meet my expectations, I reviewed, revised, or rejected them. For example, I removed unnecessary visual elements and adjusted the desktop layout based on my own observations.

Through this process, I developed a better understanding of frontend development, debugging, iterative testing, version control, and deployment. I learned that AI can support development, but design decisions and testing still require my own judgment.
