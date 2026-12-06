# week11--Ship-Your-Main-Story
Explore Chengde
Week 11 — December 5, 2026
Main user story: As an international visitor unfamiliar with Chengde Mountain Resort, I want to choose a route based on my available time and inspect its stops in English, so that I can plan a visit without feeling lost.

**Repository:** [Explore Chengde source](https://github.com/peihannnn/week11--Ship-Your-Main-Story)

List and decisions
- [x] Make the 2-hour route show six ordered stops and the 3-hour route show nine, without duplicate cards when switching back and forth.
- [x] Keep the route search, no-results message, card details, and English/Chinese copy usable within the main story.
- [x] Clear a previous search when the visitor changes route duration. Testing found that searching for Wenjin Pavilion on the 3-hour route, then selecting 2 hours, otherwise made the new route appear empty.
- [x] Show each stop's route number once in both languages. Testing found labels such as 第1 01 in Chinese; the revised labels use 第01站 and retain the stop's original route position after filtering.
- [x] Give the “Suggested stops” label a dark color against the light route page; it was difficult to read at both tested widths.
- [x] Make route cards fill their grid cells consistently. The revised cards use equal-height rows on desktop, keep long titles inside the card, and align the “Tap to read more” prompt across each row.
- Cut: GPS positioning, turn-by-turn directions, and guaranteed walking times. This prototype presents suggested stops; those features require reliable location and route data beyond this class build.
Test process and checklist
I tested the local page in Chrome as a first-time visitor. This is my own walkthrough with AI assistance, not an observed test with an independent classmate or visitor. The initial walkthrough found the issues above; I changed the state handler, stop-number rendering, label contrast, and responsive card layout in response. I then reloaded the page and repeated the affected route flows. A separate user test and its observations still need to be recorded if required by Activity 11.
- [x] Welcome → Plan Your Visit → Route Preview works in English.
- [x] Default 2-hour route displays six distinct stops; selecting 3 hours displays nine.
- [x] A stop card expands to show its longer historical note.
- [x] Search for Lake filters the 2-hour cards; an unmatched query shows the no-results message; clearing it restores the cards.
- [x] Chinese interface and search for 文津阁 work; switching back to English keeps the matching stop visible.
- [x] After the fix, search for 文津阁 on 3 hours, return to planning, select 2 hours, and confirm search is cleared and six stops appear.
- [x] After the fix, confirm Chinese labels read 第01站 through 第09站, and a filtered 文津阁 result keeps its original 第09站 number.
- [x] After the fix, inspect the “Suggested stops” label on the desktop route view; it now appears in high-contrast dark blue.
- [x] After the fix, confirm desktop route cards have consistent heights and aligned prompts, and that a card still expands to reveal its complete historical note.
- [x] Repeat the post-fix visual check at a 375px mobile viewport.
- [x] Initial visual check at 375px and 1440px showed intentional layouts and loaded visible stop photos.
- [x] Initial Chrome Console showed zero messages after the main walkthrough.
- [x] Retest the updated route interactions in Chrome after restarting the local server.
- [x] Repeat the post-fix Chrome Console check.
- [x] Publish the page on GitHub Pages, then repeat the main story from its public URL in a signed-out browser.
Reflection
What changed since the Week 4 mockup: The current route preview uses actual stop cards, search, expandable descriptions, and a no-results state instead of the mockup's three-step conceptual timeline. The 2-hour and 3-hour choices now lead to different ordered lists. These changes make the visitor's route decision concrete.

Hardest problem: Keeping duration, search, language, and rendered cards consistent. The first pass preserved a search across route changes, which hid every stop in the shorter route. I reset search only when the selected duration changes, and keep the source route index for numbering while filtering.

What I would build next: Test the route with an independent first-time visitor, verify the route order and estimated times on site, then consider a real map and accessibility information.

AI use: AI assisted with code, browser walkthroughs, identifying the three issues, and drafting this log. I chose the visitor story and scope, reviewed the changes, and am responsible for confirming the final behavior before submission.
Week 10 — November 17, 2026
Event Plan
- User story: As a first-time visitor who is lost, I want to search for a stop by name or description so that I can find the place I need.
- The event: The input event on the route search box fits because visitors can type or erase words as they look for a place.
- State: searchText remembers the current search. It starts as an empty string and is new for Week 10.
- My function: matchesSearch(stop) answers whether a stop's name or description contains the search text. It takes one stop and returns true or false.
What changed: Planned a live search for the route stop cards.
Why redraw on every event: The input event updates searchText, then render() redraws the cards from the latest state. This keeps the list and its no-results message in sync with what the visitor typed.
What was hard, and what I tried:
What happened when I tried to break it:
What I learned or changed my mind about:
Question for Joey:
Next week's goal:
AI use: AI helped draft this plan and the first version of the search code. I will review the code, try the search myself, and write down what I observe.

Explore Chengde is a bilingual guide prototype for visitors to Chengde Mountain Resort. It is built with semantic HTML, CSS, and vanilla JavaScript.
Features
- English and Chinese language switching
- Welcome, visit-planning, and route-preview screens
- Two suggested route lengths: 2 hours and 3 hours (2 hours is selected by default)
- Stop-by-stop route cards with English names, short descriptions, and photos
- Route selection is stored in the selectedDuration variable and the page is drawn by render()
- Responsive mobile and desktop layouts
Route plan
The 2-hour route includes Lizheng Gate, Danbo Jingcheng Hall, Yanbo Zhishuang Hall, Wanhe Songfeng Hall, Yanxun Pavilion, and Yanyu Tower. The 3-hour route adds Jinshan Island, Rehe Spring, and Wenjin Pavilion.

These are prototype estimates to help visitors preview a shorter visit. The official resort route information recommends more time for a full visit, and walking time, queues, and time at each stop can change the actual duration. Check the official route guide before visiting.
Photo sources
The stop-card photos come from the scenic area's official galleries. The images are remotely hosted by the official site; an internet connection is needed to display them. Select a card to expand its additional description in the page without opening an external site.
- Lizheng Gate
- Danbo Jingcheng Hall
- Yanbo Zhishuang Hall
- Wanhe Songfeng Hall
- Yanxun Pavilion
- Yanyu Tower
- Jinshan Island
- Rehe Spring
- Wenjin Pavilion
Project structure
index.html   Page structure and accessible content
style.css    Layout, typography, responsive design, and visual styling
script.js    Route data, language switching, navigation, and page rendering
images/      Existing project photography
references/  Original design reference
Run locally
Open index.html in a browser, or serve the folder with a simple local web server. The photo cards need an internet connection.
