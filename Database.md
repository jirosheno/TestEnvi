# Database contribution plan

## Scope

This sequence documents an incremental schema, seed, data integrity, and test plan. `Database/neighborhoodly.db` is generated local data and is intentionally never listed as a file to commit; the code, design notes, rules source, and tests are tracked instead.

The entries below are a **proposed historical commit plan**, not commits that were created or pushed. Numbering runs consecutively across all three project documents. Each line names an existing project file; generated local databases are excluded from version control.

## Proposed commit sequence

## Current enhancement notes

No database schema change or migration was required. The existing `facilities` and `complaints` tables already store coordinates and category/kind values. The map heat endpoint reads geocoded facilities and only explicitly public complaint locations; null coordinates are ignored. Facility and seed values remain illustrative records. The user's selected interface language is stored in browser localStorage, not in SQLite.

145. `Database/database-design.md` — `🚀 chore: document sqlite storage and table relationships`
146. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define the resident account table`
147. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: add role status and profile fields to residents`
148. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define neighborhood score records`
149. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: store district names and neighborhood coordinates`
150. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define complaint ownership and location fields`
151. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: store complaint review state and priority`
152. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define community post ownership and category`
153. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: store optional post image references`
154. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define threaded comment records`
155. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define post like records`
156. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define private notification records`
157. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: record acceptance of community rules`
158. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define facility records and coordinates`
159. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define private assistant conversations`
160. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: define assistant message history`
161. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: calculate weighted scores from six dimensions`
162. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: connect posts and comments through foreign keys`
163. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: connect accounts to authored community content`
164. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: connect neighborhoods to facilities and complaints`
165. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: keep sqlite datetime values consistently in utc`
166. `Backend/neighborhoodly_api/app/main.py` — `🔧 chore: create database tables from sqlalchemy metadata`
167. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: add missing profile and upload columns idempotently`
168. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed kavaklıdere neighborhood and score dimensions`
169. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed bahçelievler neighborhood and score dimensions`
170. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed aşağı eğlence neighborhood and score dimensions`
171. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed kentkoop neighborhood and score dimensions`
172. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed eryaman neighborhood and score dimensions`
173. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed yıldızevler neighborhood and score dimensions`
174. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed etlik and ayvalı neighborhood records`
175. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed demetevler and şentepe neighborhood records`
176. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed bağlıca neighborhood record`
177. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed abidinpaşa and hüseyingazi neighborhood records`
178. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed hacı bayram and anafartalar neighborhood records`
179. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: prevent duplicate neighborhood seed rows`
180. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: extend existing databases without clearing user content`
181. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed illustrative park and library listings`
182. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed illustrative health and transit listings`
183. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed protected demonstration resident accounts`
184. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed private issue reports and public map locations`
185. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed community discussion and reply examples`
186. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: seed read state and notification records`
187. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: store only hashed passwords in user records`
188. `Backend/neighborhoodly_api/app/main.py` — `🔒 security: preserve resident records when blocking access`
189. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: remove likes before deleting their parent post`
190. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: delete nested replies before removing parent comments`
191. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: calculate report priority from unresolved issue counts`
192. `Backend/neighborhoodly_api/app/main.py` — `✨ feat: keep report coordinates private unless shared`
193. `Backend/neighborhoodly_api/app/main.py` — `🔧 chore: allow a separate sqlite path for automated tests`
194. `Backend/neighborhoodly_api/app/main.py` — `🔧 chore: allow isolated upload storage for test runs`
195. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify database seed creates fifteen unique areas`
196. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify repeat seed operations create no duplicates`
197. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify neighborhood score weights remain consistent`
198. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify facilities reference existing neighborhood rows`
199. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify complaint ownership and public coordinate rules`
200. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify post comments and likes retain their parent ids`
201. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify administrator deletes clean up dependent records`
202. `Backend/neighborhoodly_api/tests/test_api.py` — `✅ test: verify account blocking preserves resident records`
203. `Database/generate-rules-pdf.py` — `✨ feat: generate the community rules pdf from project text`
204. `Rules/community-rules.pdf` — `📝 docs: publish the current community rules document`
205. `Documentation/database-guide.md` — `📝 docs: explain the sqlite schema and local database path`
206. `Documentation/data-sources.md` — `📝 docs: describe illustrative records and coordinate limits`
207. `Documentation/testing-guide.md` — `📝 docs: document isolated database test setup`
208. `Database/database-design.md` — `📝 docs: record foreign keys and data retention notes`
209. `.gitignore` — `🔧 chore: exclude generated sqlite data and local uploads`
210. `Backend/neighborhoodly_api/app/main.py` — `🐛 fix: keep seed inserts compatible with existing user references`
