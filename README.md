# OMDB Search

This is an example React application that uses the OMDB API to search for
movies by title.

## Technology Used

- Typescript
- create-react-app
- React
- React-Router
- Redux
- Tailwindcss
- Axios

## Running the application

This is a standard `create-react-app` project so you may install the
dependencies and then use `npm run start` to start the development server.
Tests are configured and can be run with `npm run test`.


## Concepts Practiced

- **Building a robust API client:** The goal was to develop an API client
  wrapper around the OMDB API. I didn't want to expose Axios requests in
  components so I built a specific module for the client. I also didn't want to
  instantiate multiple instances of the client so I used a Singleton pattern so
  there is only one instance of the object that can be used in the lifetime of
  the session. The client object exposes a `search` and `get` method for the
  respecive API calls we are allowed to make.
- **Domain driven design:** I structured the repository to be based on the
  specific domains this application caters to: search and display. This means
  that all of the code related to search is contained in one module with
  another module for display. There is a shared module to keep things DRY. The
  structure for directory and file names remains the same across the modules
  for discoverability and consistency.
- **Lerveraging Cache:** While Redux is not a scalable cache solution, it works
  well to manage a key-value store for API results and search state. It allows
  us to cache selected movies based on their `imdbId` and search state based on
  the search parameters used. This enables us to save requests since the OMDB
  API only allows 1000 requests a day. It also helps load specific views such
  as pagination since previous pages are cached so no additional API requests
  need to be made to go back.
- **Extracting logic from components:** I tried to keep the components
  themselves rather simple. The goal was to extract complex logic into separate
  hooks which we could import and call as needed. This allows the component to
  remain mostly a view layer with minimal logic involved. The logic is isolated
  making it easier to manage.


## Design Decisions

- The biggest design decision for me had to do with whether we debounce search
  and show results while typing or if we use a submit button to show results.
  Because the OMDB API only allows 1000 requests a day, I was afraid that
  search while a user types could quickly escalate the count. In a real world
  scenario, this type of API limit would be best suited with the mentality
  "only make a request when the user is ready to see their results".
- This application is merely a wrapper around the OMDB API with no added
  functionalty for watchlists, star ratings, etc. I decided to keep it based
  only on this specific API and the calls available so we didn't introduce
  other layers such as a database.
