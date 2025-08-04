# SuperGlue components

Thoughtbot's idea to use SuperGlue is to give the ability to integrate React Components with Rails, as one would with Hotwire. Please check their documentation here: https://thoughtbot.github.io/superglue

This project is structured with everything React inside `app/frontend/components` and tests in `app/frontend/spec`, and we don't need to register new components in `page_to_page_mapping.ts` because we are using Vite, and it supports globbing. The only folders we need to worry about in this project are the ones previously listed. All the other folders are configurations needed by SuperGlue.
