# Deploying Titanic Explorer to Render

Follow these exact steps to host your interactive React dashboard on Render.

## 1. Create a New Static Site
1.  Go to [dashboard.render.com](https://dashboard.render.com).
2.  Click **New +** and select **Static Site**.
3.  Connect your GitHub/GitLab repository.

## 2. Configure Build Settings
In the Render configuration panel, enter these values:

- **Build Command:** `npm run render-build`
- **Publish Directory:** `dist`

## 3. Environment (Advanced)
Render Static Sites run on a Node environment by default. Since we need to run a Python script during the build:
1.  Render's build environment naturally includes **Python 3** and **pip**.
2.  Our `render-build` command handles the `pip install` and `python analysis` steps automatically before it builds the React site.

## 4. That's It!
Click **Create Static Site**.

Once the build finishes (about 2-3 minutes), your highly interactive, physics-driven Titanic Dashboard will be live at a public URL!
