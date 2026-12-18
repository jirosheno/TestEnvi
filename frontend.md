# Frontend contribution plan

## Scope

This file-by-file sequence describes a plausible progression from an empty repository to the existing shared HTML, CSS, and vanilla JavaScript client. Frontend page files are entry points into one application shell, and all asynchronous API requests use the backend session and CSRF contract.

The entries below are a **proposed historical commit plan**, not commits that were created or pushed. Numbering runs consecutively across all three project documents. Each line names an existing project file; generated local databases are excluded from version control.

## Proposed commit sequence

## Current enhancement notes

- `Frontend/js/app.js` provides the persistent one-click EN/TR toggle. Interface strings, generated notifications and assistant responses respect the selected language; user-authored post and comment text remains unchanged.
- The existing map category selector uses real public report or facility records from `/api/map/heatmap` to update one red Leaflet heat layer. Rows without coordinates are omitted, private complaints are not exposed, and an empty category shows no fabricated heat.
- The original button colors, assistant launcher/chat, and first-visit intro are retained. No frontend package dependency or build step is required.


001. `Frontend/index.html` — `🚀 chore: create the shared application shell`
002. `Frontend/css/style.css` — `🎨 style: define the dark and light design tokens`
003. `Frontend/js/app.js` — `✨ feat: initialize client state and safe api requests`
004. `Frontend/index.html` — `✨ feat: add primary section navigation`
005. `Frontend/index.html` — `✨ feat: add account and notification dialogs`
006. `Frontend/js/app.js` — `✨ feat: bind shell controls after the dom is ready`
007. `Frontend/pages/home.html` — `✨ feat: add the home page entry point`
008. `Frontend/pages/explore.html` — `✨ feat: add the neighborhood exploration entry point`
009. `Frontend/pages/facilities.html` — `✨ feat: add the facilities entry point`
010. `Frontend/pages/community.html` — `✨ feat: add the community entry point`
011. `Frontend/pages/complaints.html` — `✨ feat: add the private reporting entry point`
012. `Frontend/pages/insights.html` — `✨ feat: add the insights entry point`
013. `Frontend/pages/about.html` — `✨ feat: add the about page entry point`
014. `Frontend/css/style.css` — `🎨 style: style responsive navigation and page sections`
015. `Frontend/js/app.js` — `✨ feat: render neighborhood score cards`
016. `Frontend/js/app.js` — `✨ feat: filter neighborhoods by name and district`
017. `Frontend/js/app.js` — `✨ feat: filter cards by score and quality dimension`
018. `Frontend/js/app.js` — `✨ feat: show neighborhood details from api data`
019. `Frontend/index.html` — `✨ feat: add the interactive neighborhood map`
020. `Frontend/js/app.js` — `✨ feat: initialize leaflet map markers and popups`
021. `Frontend/js/app.js` — `✨ feat: connect the map to openstreetmap tiles`
022. `Frontend/js/app.js` — `✨ feat: add map report category filtering`
023. `Frontend/js/app.js` — `✨ feat: add red report heat layer controls`
024. `Frontend/css/style.css` — `🎨 style: keep map controls below the sticky navigation`
025. `Frontend/js/app.js` — `🐛 fix: invalidate map dimensions after initialization`
026. `Frontend/index.html` — `✨ feat: add the neighborhood statistics summary`
027. `Frontend/js/app.js` — `✨ feat: load current platform statistics`
028. `Frontend/js/app.js` — `✨ feat: render the quality comparison chart`
029. `Frontend/index.html` — `✨ feat: add neighborhood and district filters`
030. `Frontend/js/app.js` — `✨ feat: populate every neighborhood selector from api data`
031. `Frontend/index.html` — `✨ feat: add facility discovery filters`
032. `Frontend/js/app.js` — `✨ feat: render filtered facility listings`
033. `Frontend/css/style.css` — `🎨 style: separate facility tags from card headings`
034. `Frontend/index.html` — `✨ feat: add community post creation form`
035. `Frontend/js/app.js` — `✨ feat: submit new community discussions`
036. `Frontend/js/app.js` — `✨ feat: upload optional post images`
037. `Frontend/js/app.js` — `✨ feat: render compact community post cards`
038. `Frontend/css/style.css` — `🎨 style: fit compact posts into a responsive grid`
039. `Frontend/js/app.js` — `✨ feat: open a post detail route from its card`
040. `Frontend/js/app.js` — `✨ feat: load individual post content from the api`
041. `Frontend/js/app.js` — `✨ feat: preserve likes and replies on post detail pages`
042. `Frontend/js/app.js` — `✨ feat: support community search and topic filters`
043. `Frontend/index.html` — `✨ feat: add private complaint reporting controls`
044. `Frontend/js/app.js` — `✨ feat: select complaint coordinates from the map`
045. `Frontend/js/app.js` — `✨ feat: submit private reports with session credentials`
046. `Frontend/js/app.js` — `✨ feat: render resident complaint statuses`
047. `Frontend/index.html` — `✨ feat: add account registration and sign in forms`
048. `Frontend/js/app.js` — `✨ feat: persist account sessions through secure api calls`
049. `Frontend/js/app.js` — `✨ feat: load csrf tokens before state changing requests`
050. `Frontend/js/app.js` — `✨ feat: save profile preferences and avatar images`
051. `Frontend/index.html` — `✨ feat: add the resident profile and preferences section`
052. `Frontend/js/app.js` — `✨ feat: load account activity and saved conversations`
053. `Frontend/index.html` — `✨ feat: add the rule based neighborhood assistant`
054. `Frontend/js/app.js` — `✨ feat: send assistant questions and render responses`
055. `Frontend/js/app.js` — `✨ feat: save and reopen assistant conversations`
056. `Frontend/index.html` — `✨ feat: add role aware municipality dashboard content`
057. `Frontend/js/app.js` — `🔒 security: show administrator controls only to authorized roles`
058. `Frontend/js/app.js` — `✨ feat: confirm account deactivation before blocking`
059. `Frontend/js/app.js` — `✨ feat: confirm post removal and report moderation results`
060. `Frontend/index.html` — `✨ feat: add notification and unread state controls`
061. `Frontend/js/app.js` — `✨ feat: mark individual and all notifications as read`
062. `Frontend/js/app.js` — `🎨 style: highlight the selected navigation destination`
063. `Frontend/js/app.js` — `✨ feat: add persistent light and dark theme selection`
064. `Frontend/js/app.js` — `✨ feat: add the automatic ankara photo carousel`
065. `Frontend/css/style.css` — `🎨 style: fade carousel slides within the existing hero layout`
066. `Frontend/index.html` — `✨ feat: credit the ankara carousel photographs`
067. `Frontend/css/style.css` — `🎨 style: strengthen orange accents with accessible contrast`
068. `Frontend/index.html` — `✨ feat: add complete mission features and contact sections`
069. `Frontend/css/style.css` — `🎨 style: lay out responsive about page feature cards`
070. `Frontend/js/app.js` — `✨ feat: render consistent lucide icons after dynamic updates`
071. `Frontend/js/app.js` — `🐛 fix: build shared controls before binding event handlers`
072. `Frontend/index.html` — `🐛 fix: keep hash navigation in the current browser tab`
073. `Frontend/js/app.js` — `🐛 fix: derive api and upload urls from local host configuration`
