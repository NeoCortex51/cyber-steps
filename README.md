# Cyber Steps

A beginner's field guide to staying safe online: six short, hands-on lessons with no timers,
no scores, and no jargon to memorize.

Open `index.html` in any browser. No installation or internet connection needed.

## Lessons

1. **Passwords and passphrases**, with a strength checker that runs only on your device
2. **Phishing**, with a pretend email to inspect
3. **Malware and safer downloads**
4. **Safer browsing and Wi-Fi**
5. **Social engineering**
6. **Two-factor authentication and backups**

Each lesson ends with a quiz that explains wrong answers and allows unlimited retries.
Finishing all six unlocks a printable certificate.

## Built for careful learners

- Larger text and a high-contrast mode
- Read-aloud for lessons when the browser has a voice
- No timers, no lost points, and hints after every wrong answer
- Keyboard-friendly controls with labelled inputs
- Progress saved in the browser only

## Files

- `index.html`: page structure and the plain-language glossary
- `styles.css`: the look, comfort settings, and the certificate print layout
- `app.js`: lessons, activities, quizzes, and saved progress
- `favicon.svg`: the shield icon

## Publish it

### 1. Put the site on GitHub

```sh
cd "Default Project"
git init -b main
git add .
git commit -m "Cyber Steps: a beginner's guide to staying safe online"
```

Create an empty repository named `cyber-steps` at <https://github.com/new>
(no README, no license), then connect and push:

```sh
git remote add origin https://github.com/YOUR-USERNAME/cyber-steps.git
git push -u origin main
```

### 2. Turn on GitHub Pages

In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
then choose branch `main` and folder `/ (root)`. Every push to `main` republishes the site.
Your address will be <https://YOUR-USERNAME.github.io/cyber-steps/>.

If you name the repository `YOUR-USERNAME.github.io`, the site lives at
<https://YOUR-USERNAME.github.io/> instead.

## Privacy

Everything runs in your browser. No data is sent anywhere. The password checker never stores
or transmits what you type, and progress lives only in your browser's local storage.
"Clear progress" at the bottom of the page removes it.

## License

MIT (see `LICENSE`). Replace it if you prefer a different license.
