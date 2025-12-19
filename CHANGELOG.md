# Changelog

## [Unreleased]

### Added
- **`zeus project new` command** - Upload projects directly to GitHub
  - Interactive prompts for project name, version, and source directory
  - Automatic git operations (add, commit, push to main branch)
  - Pull latest changes before upload to prevent conflicts
  - Validation of clean working directory
  - Success confirmation with GitHub URLs
  - Support for both new projects and new versions of existing projects
  
- **GitHub integration for all read operations**
  - `zeus list` now fetches latest packages from GitHub main branch
  - `zeus project list` fetches latest projects from GitHub main branch  
  - `zeus install` downloads from GitHub main branch
  - `zeus project install` downloads from GitHub main branch
  - Automatic sync ensures users always see the latest available versions

### Added Utilities
- **GitManager** (`src/utils/git-manager.ts`) - Handles all git operations
  - `pullLatest()` - Fetch and pull latest changes
  - `addFiles()` - Stage files for commit
  - `commit()` - Commit changes with message
  - `push()` - Push to GitHub main branch
  - `checkForConflicts()` - Detect merge conflicts
  - `ensureCleanWorkingDirectory()` - Validate working directory state
  - `getCurrentBranch()` - Get current git branch
  - `getGitHubRepoUrl()` - Get repository URL

- **GitHubFetcher** (`src/utils/github-fetcher.ts`) - GitHub integration
  - `fetchLatestProjects()` - Fetch latest from GitHub
  - `ensureLatestProjects()` - Quick fetch without blocking
  - `isGitRepository()` - Check if running in git repo
  - `getProjectUrl()` - Generate GitHub project URLs
  - `getRawContentUrl()` - Generate raw content URLs

### Enhanced
- **Version Parser** - Now supports simple version numbers
  - Handles versions like "v1", "v2", "v3" (common for projects)
  - Normalizes simple versions to semantic versions (1 → 1.0.0)
  - Maintains backward compatibility with full semantic versions
  - Updated `normalizeVersion()` method for conversion
  - All comparison methods now use normalized versions

### Documentation
- Updated README.md with `zeus project new` command usage
- Added comprehensive example of project upload workflow
- Added key features section for GitHub sync
- Updated all command examples to reflect GitHub integration

## Usage

### Upload a New Project
```bash
# Interactive mode
zeus project new

# With options
zeus project new --name my-app --version v1 --source /path/to/project
```

### All List and Install Commands Now Use GitHub
```bash
zeus list                    # Fetches from GitHub
zeus project list            # Fetches from GitHub
zeus install package-name    # Downloads from GitHub
zeus project install name    # Downloads from GitHub
```

## Technical Details

### Git Workflow
1. Check current branch (requires main for uploads)
2. Verify clean working directory
3. Pull latest changes from GitHub
4. Check for conflicts
5. Copy project files to `projects/[name]/[name]-vX.X.X/`
6. Stage files with `git add`
7. Commit with descriptive message
8. Push to main branch
9. Display GitHub URLs

### Requirements
- Git configured with push access to repository
- Clean working directory (no uncommitted changes)
- Main branch checkout (for uploads)
- Internet connection for GitHub operations

### Error Handling
- Clear error messages for all failure scenarios
- Troubleshooting suggestions for common issues
- Validation before operations to prevent partial states
- Rollback-safe operations (files copied before git operations)
