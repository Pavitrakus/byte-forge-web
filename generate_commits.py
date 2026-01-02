import os
import random
import datetime
import subprocess

start_date = datetime.datetime(2026, 4, 16, 10, 0, 0)
end_date = datetime.datetime(2026, 4, 23, 17, 0, 0)

total_commits = 500

messages = [
    "Refactor UI components",
    "Update styling for better responsiveness",
    "Fix layout bugs on mobile",
    "Optimize build performance",
    "Update text copy",
    "Tweak animations",
    "Add new assets",
    "Fix typo in hero section",
    "Adjust marquee speed",
    "Implement TiltCard",
    "Add more spacing",
    "Refine color palette",
    "Update fonts",
    "Improve SEO meta tags",
    "Clean up unused imports",
    "Add hover effects",
    "Fix z-index issues",
    "Optimize images",
    "Update README",
    "Configure Tailwind",
    "Add new HackerHouses section",
    "Update Twitter card design",
    "Fix React warnings",
    "Adjust capsule expansion width",
    "Update typography weight",
    "Fix playfair font rendering",
    "Adjust padding in Footer",
    "Update Navbar links"
]

times = []
for _ in range(total_commits):
    delta = (end_date - start_date).total_seconds()
    random_seconds = random.randint(100, int(delta))
    commit_time = start_date + datetime.timedelta(seconds=random_seconds)
    times.append(commit_time)

times.sort()

for i, t in enumerate(times):
    date_str = t.strftime("%Y-%m-%dT%H:%M:%S+05:30")
    msg = random.choice(messages)
    cmd = f'git commit --allow-empty -m "{msg}" --date="{date_str}"'
    # Use PowerShell explicitly
    subprocess.run(["powershell", "-Command", cmd], check=True)

print("Generated 500 commits successfully.")
