export const permissionDescriptions: Record<string, string[]> = {
  "activity.read": [
    "List all activities"
  ],
  "activity.create": [
    "Create an activity"
  ],
  "activity.statistics": [
    "Retrieve activity statistics"
  ],
  "activity.delete": [
    "Delete an activity"
  ],
  "adminAuth.unlinkAll": [
    "Unlink all OAuth accounts"
  ],
  "adminConfig.read": [
    "Get the admin configuration",
    "Get the system configuration defaults",
    "Get the admin configuration fields",
    "Get storage template options"
  ],
  "adminConfig.update": [
    "Update the system configuration",
    "Preview a storage template"
  ],
  "backup.delete": [
    "Delete database backup"
  ],
  "maintenance": [
    "List database backups",
    "Get integrity report by type",
    "Delete integrity report item",
    "Download flagged file",
    "Export integrity report by type as CSV",
    "Get integrity report summary",
    "Set maintenance mode",
    "Detect existing install"
  ],
  "backup.upload": [
    "Upload database backup"
  ],
  "backup.download": [
    "Download database backup"
  ],
  "notification.create": [
    "Create a notification",
    "Render email template",
    "Preview email template",
    "Test Apprise connection",
    "Send test email"
  ],
  "adminUser.read": [
    "Search users",
    "Retrieve a user",
    "Retrieve calendar heatmap activity",
    "Retrieve user preferences",
    "Retrieve user statistics"
  ],
  "adminUser.create": [
    "Create a user"
  ],
  "adminUser.delete": [
    "Delete a user",
    "Restore a deleted user"
  ],
  "adminUser.update": [
    "Update a user",
    "Update user preferences"
  ],
  "adminSession.read": [
    "Retrieve user sessions"
  ],
  "album.read": [
    "List all albums",
    "Retrieve an album",
    "Retrieve album map markers"
  ],
  "album.create": [
    "Create an album"
  ],
  "albumAsset.create": [
    "Add assets to albums",
    "Add assets to an album"
  ],
  "album.statistics": [
    "Retrieve album statistics"
  ],
  "album.delete": [
    "Delete an album"
  ],
  "album.update": [
    "Update an album"
  ],
  "albumAsset.delete": [
    "Remove assets from an album"
  ],
  "albumUser.delete": [
    "Remove user from album"
  ],
  "albumUser.update": [
    "Update user role"
  ],
  "albumUser.create": [
    "Share album with users"
  ],
  "apiKey.read": [
    "List all API keys",
    "Retrieve an API key"
  ],
  "apiKey.create": [
    "Create an API key"
  ],
  "apiKey.delete": [
    "Delete an API key"
  ],
  "apiKey.update": [
    "Update an API key"
  ],
  "apiKey.rotate": [
    "Rotate an API key"
  ],
  "assetFile.read": [
    "Search asset files",
    "Retrieve an asset file"
  ],
  "assetFile.delete": [
    "Delete an asset file"
  ],
  "assetFile.download": [
    "Download an asset file"
  ],
  "asset.delete": [
    "Delete assets",
    "Empty trash",
    "Restore trash",
    "Restore assets"
  ],
  "asset.update": [
    "Update assets",
    "Delete asset metadata",
    "Upsert asset metadata",
    "Update an asset",
    "Update asset metadata",
    "Delete asset metadata by key"
  ],
  "asset.upload": [
    "Upload asset",
    "Check bulk upload",
    "Start an upload",
    "Cancel an upload",
    "Get upload status",
    "Resume an upload",
    "Upload a sidecar"
  ],
  "asset.copy": [
    "Copy asset"
  ],
  "job.create": [
    "Run an asset job",
    "Create a manual job",
    "Run jobs"
  ],
  "asset.statistics": [
    "Get asset statistics",
    "Search asset statistics"
  ],
  "asset.read": [
    "Retrieve an asset",
    "Get asset metadata",
    "Retrieve asset metadata by key",
    "Retrieve asset OCR data",
    "Retrieve assets by city",
    "Retrieve explore data",
    "Search large assets",
    "Search assets by metadata",
    "Search places",
    "Search random assets",
    "Smart asset search",
    "Retrieve search suggestions",
    "Get time bucket",
    "Get time buckets"
  ],
  "asset.edit.delete": [
    "Remove edits from an existing asset"
  ],
  "asset.edit.get": [
    "Retrieve edits for an existing asset"
  ],
  "asset.edit.create": [
    "Apply edits to an existing asset"
  ],
  "asset.download": [
    "Download original asset",
    "Download asset archive",
    "Retrieve download information"
  ],
  "asset.view": [
    "View asset thumbnail",
    "Play asset video",
    "Get HLS main playlist",
    "End HLS streaming session",
    "Get HLS media playlist",
    "Get HLS segment or init file"
  ],
  "auth.changePassword": [
    "Change password"
  ],
  "session.create": [
    "Create app login code",
    "Create a session"
  ],
  "pinCode.delete": [
    "Reset pin code"
  ],
  "pinCode.create": [
    "Setup pin code"
  ],
  "pinCode.update": [
    "Change pin code"
  ],
  "clusterGroupRequest.read": [
    "Retrieve cluster group requests",
    "Retrieve the requests sent by a cluster group"
  ],
  "clusterGroupRequest.delete": [
    "Decline a cluster group request"
  ],
  "clusterGroupRequest.create": [
    "Accept a cluster group request",
    "Create a cluster group request"
  ],
  "clusterGroup.leave": [
    "Leave a cluster group"
  ],
  "clusterGroup.admin": [
    "Regenerate people of users in cluster group"
  ],
  "clusterGroup.read": [
    "Retrieve the users of a cluster group"
  ],
  "userConfig.read": [
    "Get the configuration with user visibility",
    "Get the default configuration with user visibility"
  ],
  "duplicate.delete": [
    "Delete duplicates",
    "Resolve duplicate groups",
    "Dismiss a duplicate group"
  ],
  "duplicate.read": [
    "Retrieve duplicates"
  ],
  "face.read": [
    "Retrieve faces for asset"
  ],
  "face.create": [
    "Create a face"
  ],
  "face.delete": [
    "Delete a face"
  ],
  "face.update": [
    "Re-assign a face to another person"
  ],
  "job.read": [
    "Retrieve queue counts and status"
  ],
  "library.read": [
    "Retrieve libraries",
    "Retrieve a library"
  ],
  "library.create": [
    "Create a library"
  ],
  "library.delete": [
    "Delete a library"
  ],
  "library.update": [
    "Update a library",
    "Scan a library"
  ],
  "library.statistics": [
    "Retrieve library statistics"
  ],
  "map.read": [
    "Retrieve map markers"
  ],
  "map.search": [
    "Reverse geocode coordinates"
  ],
  "memory.read": [
    "Retrieve memories",
    "Retrieve a memory"
  ],
  "memory.create": [
    "Create a memory"
  ],
  "memory.statistics": [
    "Retrieve memories statistics"
  ],
  "memory.delete": [
    "Delete a memory"
  ],
  "memory.update": [
    "Update a memory"
  ],
  "memoryAsset.delete": [
    "Remove assets from a memory"
  ],
  "memoryAsset.create": [
    "Add assets to a memory"
  ],
  "notification.delete": [
    "Delete notifications",
    "Delete a notification"
  ],
  "notification.read": [
    "Retrieve notifications",
    "Retrieve Apprise tags",
    "Get a notification"
  ],
  "notification.update": [
    "Update notifications",
    "Update a notification"
  ],
  "partner.read": [
    "Retrieve partners"
  ],
  "partner.create": [
    "Create a partner"
  ],
  "partner.delete": [
    "Remove a partner"
  ],
  "partner.update": [
    "Update a partner"
  ],
  "passkey.read": [
    "Search passkeys",
    "Retrieve a passkey"
  ],
  "passkey.delete": [
    "Delete a passkey"
  ],
  "passkey.update": [
    "Update a passkey"
  ],
  "person.delete": [
    "Delete people",
    "Delete person"
  ],
  "person.read": [
    "Get all people",
    "Get people access",
    "Get a person",
    "Get person thumbnail",
    "Search people"
  ],
  "person.create": [
    "Create a person"
  ],
  "person.update": [
    "Update people",
    "Remove users from people",
    "Upsert user access",
    "Update person"
  ],
  "person.merge": [
    "Merge people",
    "Merge people"
  ],
  "person.reassign": [
    "Reassign faces"
  ],
  "person.statistics": [
    "Get person statistics"
  ],
  "plugin.read": [
    "List all plugins",
    "Retrieve plugin methods",
    "Retrieve workflow templates",
    "Retrieve a plugin"
  ],
  "queue.read": [
    "List all queues",
    "Retrieve a queue"
  ],
  "queue.update": [
    "Update a queue"
  ],
  "queueJob.delete": [
    "Empty a queue"
  ],
  "queueJob.read": [
    "Retrieve queue jobs"
  ],
  "server.about": [
    "Get server information"
  ],
  "server.apkLinks": [
    "Get APK links"
  ],
  "serverLicense.delete": [
    "Delete server product key"
  ],
  "serverLicense.read": [
    "Get product key"
  ],
  "serverLicense.update": [
    "Set server product key"
  ],
  "server.statistics": [
    "Get statistics"
  ],
  "server.storage": [
    "Get storage"
  ],
  "server.versionCheck": [
    "Get version check status"
  ],
  "session.delete": [
    "Delete all sessions",
    "Delete a session"
  ],
  "session.read": [
    "Retrieve sessions"
  ],
  "session.update": [
    "Update a session"
  ],
  "session.lock": [
    "Lock a session"
  ],
  "sharedLink.read": [
    "Retrieve all shared links",
    "Retrieve a shared link"
  ],
  "sharedLink.create": [
    "Create a shared link"
  ],
  "sharedLink.delete": [
    "Delete a shared link"
  ],
  "sharedLink.update": [
    "Update a shared link",
    "Remove assets from a shared link",
    "Add assets to a shared link"
  ],
  "stack.delete": [
    "Delete stacks",
    "Delete a stack"
  ],
  "stack.read": [
    "Retrieve stacks",
    "Retrieve a stack"
  ],
  "stack.create": [
    "Create a stack"
  ],
  "stack.update": [
    "Update a stack",
    "Remove an asset from a stack"
  ],
  "syncCheckpoint.delete": [
    "Delete acknowledgements"
  ],
  "syncCheckpoint.read": [
    "Retrieve acknowledgements"
  ],
  "syncCheckpoint.update": [
    "Acknowledge changes"
  ],
  "sync.stream": [
    "Stream sync changes"
  ],
  "systemConfig.read": [
    "Get system configuration",
    "Get system configuration defaults",
    "Get storage template options"
  ],
  "systemConfig.update": [
    "Update system configuration"
  ],
  "systemMetadata.read": [
    "Retrieve admin onboarding",
    "Retrieve reverse geocoding state",
    "Retrieve version check state"
  ],
  "systemMetadata.update": [
    "Update admin onboarding"
  ],
  "tag.read": [
    "Retrieve tags",
    "Retrieve tags for assets",
    "Retrieve a tag"
  ],
  "tag.create": [
    "Create a tag",
    "Upsert tags"
  ],
  "tag.asset": [
    "Untag assets",
    "Tag assets",
    "Untag assets",
    "Tag assets"
  ],
  "tag.delete": [
    "Delete a tag"
  ],
  "tag.update": [
    "Update a tag"
  ],
  "user.read": [
    "Get all users",
    "Get current user",
    "Retrieve calendar heatmap activity",
    "Retrieve a user"
  ],
  "user.update": [
    "Update current user"
  ],
  "userLicense.delete": [
    "Delete user product key"
  ],
  "userLicense.read": [
    "Retrieve user product key"
  ],
  "userLicense.update": [
    "Set user product key"
  ],
  "userOnboarding.delete": [
    "Delete user onboarding"
  ],
  "userOnboarding.read": [
    "Retrieve user onboarding"
  ],
  "userOnboarding.update": [
    "Update user onboarding"
  ],
  "userPreference.read": [
    "Get my preferences"
  ],
  "userPreference.update": [
    "Update my preferences"
  ],
  "userProfileImage.delete": [
    "Delete user profile image"
  ],
  "userProfileImage.update": [
    "Create user profile image"
  ],
  "userProfileImage.read": [
    "Retrieve user profile image"
  ],
  "folder.read": [
    "Retrieve assets by original path",
    "Retrieve unique paths"
  ],
  "workflow.read": [
    "List all workflows",
    "Retrieve a workflow",
    "Retrieve a workflow"
  ],
  "workflow.create": [
    "Create a workflow"
  ],
  "workflow.delete": [
    "Delete a workflow"
  ],
  "workflow.update": [
    "Update a workflow"
  ],
  "workflow.logs": [
    "Retrieve workflow logs"
  ]
};
