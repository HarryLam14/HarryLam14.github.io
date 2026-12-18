# Harry Lam’s personal site

An Astro site published at [harrylam14.github.io](https://harrylam14.github.io) through GitHub Pages.

## Preview locally

Use Node 24 and npm. Run `npm ci` once after cloning, then `npm run dev` and open the URL printed in the terminal. Run `npm run build` to check the production build and `npm run preview` to serve it locally.

## Publish a post

1. Create a folder in `src/content/blog/` with a lowercase, hyphenated name such as `a-weekend-walk`. The folder name becomes the URL, so keep it stable after publishing.
2. Copy `templates/post.md` to `index.md` in that folder. Set the title, publication date in `YYYY-MM-DD` format, and summary. Write the body in Markdown.
3. Save photos in the same folder. Reference inline photos with `![Alt text](./photo.jpg)`. For a cover, uncomment the `cover` fields and supply the image path and alt text.
4. Preview the post and blog index locally. Once it is ready to publish, commit and push it to `main`, or merge it from a pull request. The Pages workflow builds and publishes the updated site. Private drafts belong outside the public repository.

## Update the résumé

Edit [src/content/resume.md](src/content/resume.md) to update the introduction, experience, education, or certification. The `currentRole` fields update both the homepage preview and the first experience entry. Preview your edits at `/resume/` with `npm run dev`.

## Deployment

Set the repository’s Pages source to **GitHub Actions**. Pull requests into `main` run a build, and pushes to `main` publish a successful build. You can also run **Deploy to GitHub Pages** manually from the Actions tab with `main` selected. Check the workflow result and the public URL after a deployment.
