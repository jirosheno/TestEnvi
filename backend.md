# Backend contribution plan

## Scope

This sequence records a plausible incremental implementation of the existing FastAPI service, security boundaries, endpoints, and tests. It describes planned commits only and does not claim any Git history exists.

The entries below are a **proposed historical commit plan**, not commits that were created or pushed. Numbering runs consecutively across all three project documents. Each line names an existing project file; generated local databases are excluded from version control.

## Proposed commit sequence

## Current enhancement notes

`GET /api/map/heatmap?source=reports|facilities&category=<exact category>` returns unique existing rows with usable latitude/longitude. Report results are restricted to records already marked `public_location`; resident-private complaint records are not exposed. Facility results use the existing facility kind and coordinates. Invalid source values return HTTP 400. Missing coordinates are omitted. This endpoint adds no tables or fields.

`POST /api/assistant` now accepts optional `language` (`en` by default, or `tr`) for response presentation. `GET /api/assistant/conversations/{id}?language=en|tr` returns stored assistant messages in the requested display language while leaving saved content unchanged; user messages stay as written. Turkish response formatting is applied after the existing `answer_question` rule engine; matching and database calculations are unchanged. Existing clients remain compatible because English is the default.

`GET /api/notifications?language=en|tr` localizes system-generated notification templates and includes an additive `target` (`community` or `complaints`) field so localized text does not affect its destination. User-provided report titles remain unchanged.

074. `Backend/neighborhoodly_api/run.py` — `🚀 chore: create the local api entry point`
075. `Backend/neighborhoodly_api/requirements.txt` — `🔧 chore: declare fastapi and persistence dependencies`
076. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: initialize the neighborhoodly api application`
077. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: configure cookie sessions and local cors origins`
078. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: add database session dependency handling`
079. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define resident registration validation`
080. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: hash passwords with bcrypt`
081. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: register residents with locked public roles`
082. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: authenticate account sessions`
083. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: enforce csrf tokens for state changes`
084. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: expose the current account session`
085. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: support secure account logout`
086. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: validate and store profile updates`
087. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: validate and reencode image uploads`
088. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: list neighborhood profiles and scores`
089. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: filter neighborhood results by district`
090. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: filter neighborhoods by quality dimensions`
091. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: return neighborhood facility and discussion details`
092. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: list facilities by neighborhood and type`
093. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: calculate platform statistics from sqlite records`
094. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: serve public complaint map locations`
095. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: keep resident complaints private by default`
096. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: validate report location and category fields`
097. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: prioritize recurring unresolved reports`
098. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: limit residents to their own complaints`
099. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: authorize complaint status updates by role`
100. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: notify owners when complaint status changes`
101. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: list community posts with discussion filters`
102. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: serialize post authors comments and likes`
103. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: create a single community post`
104. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: serve complete individual post details`
105. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: add nested community replies`
106. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: toggle resident post likes`
107. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: notify post authors about replies`
108. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: restrict post deletion to administrators`
109. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: delete post reactions and comments consistently`
110. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: restrict comment removal to administrators`
111. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: remove comment threads with their replies`
112. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: list private account notifications`
113. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: mark owned notifications as read`
114. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: protect notification ownership checks`
115. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: expose user administration to administrators only`
116. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: deactivate accounts without deleting resident data`
117. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: reactivate previously deactivated accounts`
118. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: prevent administrators from deactivating themselves`
119. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: reject blocked user sessions on protected routes`
120. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: summarize municipal complaint operations`
121. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: separate supervisor and administrator permissions`
122. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: provide scoped rule based neighborhood answers`
123. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: save assistant conversations per account`
124. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: enforce conversation ownership on reads and deletes`
125. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: render neighborhood score charts as svg`
126. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: serve the published community rules document`
127. `Backend/neighborhoodly_api/app/main.py` — `🔧 chore: initialize sqlite tables and required upload directories`
128. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: upgrade existing sqlite columns without resetting records`
129. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed fifteen unique ankara neighborhood records idempotently`
130. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: extend populated databases with missing neighborhoods`
131. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: preserve existing neighborhood relationships during seed updates`
132. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed fictional facilities and community content`
133. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: avoid returning password hashes from account endpoints`
134. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: validate upload type size and image content`
135. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: return clear errors for missing post and neighborhood ids`
136. `Backend/neighborhoodly_api/app/main.py` — `🔧 chore: configure an optional local api port`
137. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify public api data chart and rules endpoints`
138. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify cors and neighborhood query behavior`
139. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify role locked registration and csrf checks`
140. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify resident complaint privacy and ownership`
141. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify community replies likes and filters`
142. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify administrator deletion and user blocking`
143. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify blocked accounts lose authenticated access`
144. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify private assistant conversations and uploads`
