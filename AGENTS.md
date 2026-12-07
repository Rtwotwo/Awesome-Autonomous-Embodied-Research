# Repository maintenance

Maintain the reference AutoDrive repository's layout and design language. Use the structured JSON as the source of truth; regenerate README instead of hand-editing tables. Preserve all unrelated user edits and remote history.

Follow News/update-policy.md for each daily update. Primary source verification is required for catalog promotion. Never claim full-text review, released implementation, comprehensive coverage or reproduced scores without supporting evidence. Keep private PDFs and local filesystem paths out of the public repository.

Run npm run readme, npm run validate and npm test before commits. Push only ordinary fast-forward updates to origin/main; never force-push. Daily update publishing is authorized by the owner. Source failures must retain retry windows and be reported.
