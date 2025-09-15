Project Overview

For this project, I developed a premium car dealership website named AutoElite Motors. The website is designed to showcase vehicles, provide detailed information, and enhance user experience with interactive features.

Features Implemented

Homepage & Hero Section – Includes a hero banner with typewriter effect text highlighting the brand and call-to-action buttons to explore inventory or book a test drive.

Featured Vehicles – Displays a selection of popular cars with images, name, brand, price, and interactive buttons to add vehicles to a wishlist or compare list.

Vehicle Listings – A dedicated vehicles page with filtering and sorting options (by price, brand, type, and search keyword) to make browsing easier.

Wishlist & Compare – Users can save cars to a wishlist or compare up to three vehicles side by side for better decision-making.

Quick View – Option to view detailed information of each vehicle, including specifications, engine details, fuel type, and features.

Theme Toggle – Dark/light mode option for better visibility and personal preference.

Stats Section – Dynamic counters showcasing vehicles sold, customer satisfaction, years of experience, and awards won.

Responsive Design – The website is fully responsive and works on desktops, tablets, and mobile devices.

Notifications – Toast notifications inform users when they add or remove vehicles from wishlist or comparison.

Summary

The website successfully combines functionality and aesthetics, allowing users to explore vehicles, filter choices, and save or compare their preferred cars. All features are implemented with smooth interactions, clear visuals, and responsive design, aiming to provide a professional car shopping experience.






Challenges and Solutions

While developing the AutoElite Motors website, I faced several challenges:

Dynamic Vehicle Data Handling – Initially, managing vehicle data for pages like Vehicles, Wishlist, and Compare was tricky because I needed to keep it consistent across pages.

Solution: I stored the data in JavaScript objects and used localStorage to manage wishlist and comparison lists, ensuring persistence across pages.

Responsive Design Issues – Some sections, especially the hero banner and featured vehicles, did not display properly on smaller screens.

Solution: I used Bootstrap’s grid system and media queries to make the layout responsive, so the site works well on desktop, tablet, and mobile devices.

Theme Toggle (Dark/Light Mode) – Implementing a smooth theme switch was challenging because it needed to persist user preferences and change colors dynamically.

Solution: I added a theme toggle button with localStorage to remember user choice and applied smooth transitions for a better user experience.

Filtering and Sorting Vehicles – Applying multiple filters (price, brand, type, search) together while keeping the UI updated was complex.

Solution: I created a filter object in JavaScript and wrote functions to dynamically filter the vehicle list, updating the display in real-time.

Adding Notifications (Toasts) – I wanted users to get clear feedback when adding/removing items from wishlist or comparison, but integrating Bootstrap toast notifications dynamically was initially confusing.

Solution: I created a reusable showToast() function that generates toast messages dynamically, improving user interaction and feedback.

Reflection

Overall, these challenges helped me improve my problem-solving and JavaScript skills. I learned how to manage dynamic data, improve responsiveness, and enhance user interactions, which made the website functional, visually appealing, and user-friendly.