# Project 3: Music Explorer (Building on project 2a)

**Author:** Ji Choi  

## 1. Project Plan

### Project Idea

Music Explorer is a browser-based application that allows users to discover music artists, explore albums, and view track information.

The application was originally developed for Project 2a using the Last.fm REST API and native JavaScript.

For Project 3, I decided to improve the same application by introducing external JavaScript libraries, mainly Axios and jQuery.

During development, I also switched from Last.fm to MusicBrainz because Last.fm started requiring a Pro subscription for the API methods used in my application.

**Artist images:** Artist photographs are not currently displayed in the application. After switching from Last.fm to MusicBrainz, the artist information and album details work, but the artist image area still shows a placeholder. I decided to keep this limitation rather than introduce another API just for artist images.

### Main Features

The application allows users to:

* Select an artist from a predefined dropdown list.
* Search for an artist by name.
* View artist information.
* Explore albums associated with the selected artist.
* Select an album to view its track listing.
* View available album artwork.
* Open links to additional music information.
* See loading messages and error notifications.

JavaScript updates the content dynamically without reloading the entire webpage.

### Project 3 Enhancements

For Project 3, I introduced two external JavaScript libraries.

**Axios**

I replaced the original `fetch()` requests with Axios to retrieve music information through the Netlify Function.

This allowed me to practice another way of making asynchronous API requests.

**jQuery**

I used jQuery to handle the featured artist dropdown event and added a fade-in animation when album cards appear.

These changes helped me understand how external libraries can simplify common JavaScript tasks.

I intentionally kept the overall application design and functionality similar to Project 2a so I could focus on learning the libraries.

## 2. Wireframe

The original wireframe was used as the basis for both projects.

The application contains three main sections:

1. Artist Search
2. Artist Information
3. Albums and Songs

The layout was kept largely unchanged for Project 3.


## 3. Web Links

**Project 3 GitHub repository:** https://github.com/JiC-Lau/project3

**Project 3 published application:** https://musicexplorerenhanced.netlify.app/

**Project 3 video presentation:** https://video.laurea.fi/media/Project3_Ji%20Choi/0_jk2gb39z

**Original Project 2a application:** https://cerulean-khapse-5cde21.netlify.app/

**Original Project 2a video:** https://video.laurea.fi/media/Project2a_Ji+Choi/0_fvglirao


## 4. About the Application

Music Explorer retrieves information from the MusicBrainz REST API.

When a user selects or searches for an artist, the application sends a request through a Netlify Function.

The function retrieves information from MusicBrainz and returns JSON data to the browser.

JavaScript processes the response and updates the webpage dynamically.

Album cards are created using DOM manipulation. Users can click an album to retrieve and display its track listing.

The application uses the Cover Art Archive for available album artwork.


## 5. Technologies

**HTML5:** Provides the structure of the webpage.

**CSS3:** Controls the layout, colors and responsive design.

**JavaScript:** Handles application logic, user interactions and dynamic content.

**Axios:** Makes asynchronous HTTP requests to the Netlify Function.

**jQuery:** Handles selected user events and provides fade-in animations.

**JSON:** Provides the format for exchanging and processing API data.

**MusicBrainz API:** Provides artist, album and track information.

**Netlify Functions:** Handles requests to the external music services.

**GitHub:** Stores the project source code.

**Netlify:** Hosts the published application.


## 6. How to Use the Application

1. Open the published Music Explorer website.
2. Select a featured artist or enter an artist's name.
3. Click Search if using the text field.
4. View the artist information and available albums.
5. Click an album card.
6. View the album details and track listing.
7. Select another artist to explore more music.


## 7. Running the Application Locally

1. Clone or download the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the Netlify CLI if needed.
4. Open the terminal in the project folder.
5. Run `netlify dev`.
6. Open the local URL displayed in the terminal.

The application requires an internet connection.

VS Code Live Server alone cannot execute the Netlify Function.


## 8. Screenshots

<img width="851" height="668" alt="image" src="https://github.com/user-attachments/assets/cf365265-78b7-47c0-8faf-f0ea4bec38a0" />


## 9. Known Issues and Limitations

The following limitations remain:

* Some artists or albums do not have artwork available.
* Some music information may be incomplete.
* The application requires an internet connection.
* MusicBrainz has API usage limits, so requests may occasionally be delayed or rejected.
* The application does not play music. It is designed to explore music information.

## 10. Division of Work

This project was completed individually.

## 11. Self-Assessment and Learning Reflection

### What did I succeed in?

I successfully enhanced my existing Music Explorer application using external JavaScript libraries.

The original application used native JavaScript and the Fetch API. For Project 3, I introduced Axios and jQuery while keeping the main application functionality.

I also managed to switch the application from Last.fm to MusicBrainz and publish the updated version through GitHub and Netlify.

### What was challenging?

The biggest challenge was understanding how to combine different technologies and troubleshoot problems when something did not work.

Although I had practiced JavaScript and libraries in earlier workshops, I still find it difficult to remember the syntax and know exactly how to apply it.

I relied heavily on Microsoft Copilot throughout this project, especially for understanding the code, making changes and troubleshooting.

One major challenge was discovering that Last.fm required a Pro subscription for the API requests. I initially thought the problem was related to Netlify or Axios.

After reviewing the error messages, I learned that the issue came from the API service itself. I then switched to MusicBrainz.

I also encountered problems with GitHub when my local and remote README files conflicted. I needed step-by-step guidance to resolve the merge conflict and successfully upload the updated files.

These experiences showed me that building an application involves much more than just writing JavaScript.

### What would I improve if I had more time?

I would like to add more interactive features, such as filtering albums or displaying additional artist information.

I would also improve the visual design and make the application more engaging.

However, for this assignment, I wanted to keep the changes manageable and focus on understanding Axios and jQuery.

### What did I learn?

I learned that JavaScript libraries provide ready-made functions that can simplify development.

In particular:

* Axios provides an alternative to the native Fetch API for making HTTP requests.
* jQuery simplifies DOM selection, event handling and animations.
* JavaScript can process JSON responses and create HTML elements dynamically.
* Different JavaScript libraries can work together in the same application.

I also learned more about API limitations, Netlify Functions and GitHub version control.

One important lesson was that an error does not always mean the JavaScript code is wrong. Sometimes the problem comes from an external API, deployment settings or the development environment.

### What remained unclear?

I still need more practice with asynchronous JavaScript, API requests and debugging.

I would also like to better understand how Netlify Functions communicate with external services.

Although I completed a working application with Copilot's guidance, I recognize that I am not yet confident enough to build everything independently.

My next goal is to become more comfortable reading, modifying and troubleshooting JavaScript code without needing detailed instructions every time.

### AI Assistance

Microsoft Copilot played a significant role in developing this project.

I used Copilot to understand JavaScript concepts, explore external libraries, modify the existing application and troubleshoot technical problems.

I often needed step-by-step explanations and shared error messages or screenshots to understand what was going wrong.

I tested the application after making changes and used the troubleshooting process as an opportunity to learn.

This project helped me realize that I do not need to memorize every JavaScript command, but I do need to understand the logic and how different parts of the application work together.

### Self-Assessed Grade

If I need to be assessed by independent work (Without using AI), then my grade would be low. However, with the support from AI tool, I was able to build a full working web-application. So if it's okey to use AI, then 10. If not okey, then 7...

## 12. Sources and Acknowledgements

* MusicBrainz API: https://musicbrainz.org/doc/MusicBrainz_API
* Axios: https://axios-http.com/
* jQuery: https://jquery.com/
* Netlify documentation: https://docs.netlify.com/
* Laurea JavaScript course materials and workshop exercises
* Microsoft Copilot for development guidance, code explanations and troubleshooting

## 13. License

This project is licensed under the MIT License, provided that the repository includes the corresponding license file.
