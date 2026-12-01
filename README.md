# Scriptlets

This is my collection of scriptlets, that I use to tweak
websites styles and behaviour.

## Installation in Brave Browser

In `Settings -> Shields -> Content Filtering`,
use the field **Create Custom Filters** to define
what runs where. The file [custom-filters.txt](custom-filters.txt)
has the list of rules to put in there.

## Other ways of using them

These scriptlets can be also used as [Greasemonkey](https://www.greasespot.net/)/[Tampermonkey](https://www.tampermonkey.net/)
userscripts, or as bookmark by making them a one-liner and
adding `javascript:` at the begin.

## Scriptlets

| Scriptlet | What it does | Arguments |
|-----------|--------------|-----------|
| [user-confluence-preventsidebar.js](user-confluence-preventsidebar.js) | Stops the Confluence sidebar from opening when the mouse passes over the "Expand sidebar" button. | - |
| [user-gmail-shortcuts-hints.js](user-gmail-shortcuts-hints.js) | Shows the keyboard shortcut under each Gmail toolbar button (Archive `e`, Reply `r`, Snooze `b`, ...). | - |
| [user-googlemeet-keepiton.js](user-googlemeet-keepiton.js) | Clicks "Stay in the call" for you when Google Meet asks if you are still there. | - |
| [user-inject-style.js](user-inject-style.js) | Adds a block of CSS to the page. | 1: The CSS rules, injected in a `<style>` tag |
| [user-theme-color.js](user-theme-color.js) | Sets the page's `theme-color`, which colours the PWA title bar, and keeps it set if the site changes it. | 1: hex colour; 2 (optional): path to apply it to (custom filter rules in brave only handle domains, path is up to the script) |
| [user-wheelofnames.js](user-wheelofnames.js) | Hides the info and controls panel on wheelofnames.com | - |
